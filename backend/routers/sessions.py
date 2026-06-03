"""
Practice and Exam session lifecycle management.
"""

import json
import math
import random

from fastapi import APIRouter, HTTPException, Query

from database import get_db, put_db
from answer_checker import check_answer
from models import (
    SessionCreateRequest, SessionCreateOut, SessionOut,
    AnswerSubmitRequest, AnswerSubmitOut, SessionFinishRequest,
    SessionDetailOut, SessionListOut,
)

router = APIRouter(tags=["Sessions"])


def _row_to_session_out(row) -> SessionOut:
    return SessionOut(
        id=row["id"],
        mode=row["mode"],
        status=row["status"],
        total_questions=row["total_questions"],
        answered_count=row["answered_count"],
        correct_count=row["correct_count"],
        score=row["score"],
        duration_seconds=row["duration_seconds"],
        time_limit=row["time_limit"],
        started_at=str(row["started_at"]) if row["started_at"] else "",
        completed_at=str(row["completed_at"]) if row["completed_at"] else None,
    )


def _auto_finish_session(conn, session_id: int):
    """Check if all questions answered; if so, auto-finish the session."""
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM sessions WHERE id = %s", (session_id,))
    session = cursor.fetchone()

    if not session or session["status"] != "in_progress":
        return

    if session["answered_count"] >= session["total_questions"]:
        score = None
        if session["mode"] == "exam":
            score = round((session["correct_count"] / session["total_questions"]) * 100, 1)

        cursor.execute(
            """UPDATE sessions
               SET status = 'completed', score = %s, completed_at = NOW()
               WHERE id = %s""",
            (score, session_id),
        )
        conn.commit()


@router.post("/sessions", response_model=SessionCreateOut)
def create_session(req: SessionCreateRequest):
    """Create a new practice or exam session."""
    if req.mode not in ("practice", "exam"):
        raise HTTPException(status_code=400, detail="mode must be 'practice' or 'exam'")

    if req.mode == "exam" and not req.config.time_limit:
        req.config.time_limit = 1800  # default 30 min

    conn = get_db()
    cursor = conn.cursor()

    # Determine questions
    question_ids = req.question_ids

    if not question_ids:
        where_clauses = []
        params = []

        if req.config.source == "wrong_book":
            cursor.execute("SELECT question_id FROM wrong_book")
            wb_ids = [r["question_id"] for r in cursor.fetchall()]
            if not wb_ids:
                put_db(conn)
                raise HTTPException(status_code=400, detail="No questions in wrong book")
            question_ids = wb_ids
        elif req.config.question_type and req.config.question_type in ("single", "truefalse", "fillblank"):
            where_clauses.append("type = %s")
            params.append(req.config.question_type)

        if question_ids:
            placeholders = ",".join(["%s"] * len(question_ids))
            where_clauses.append(f"id IN ({placeholders})")
            params.extend(question_ids)

        where_sql = f"WHERE {' AND '.join(where_clauses)}" if where_clauses else ""
        cursor.execute(f"SELECT id, type, question_text, options FROM questions {where_sql}", params)
        all_rows = cursor.fetchall()

        if not all_rows:
            put_db(conn)
            raise HTTPException(status_code=400, detail="No questions available")

        # Source priority: "unanswered" → prefer unseen questions; "sequential" → go in order
        if req.config.source == "unanswered":
            cursor.execute("SELECT DISTINCT question_id FROM session_answers")
            answered_ids = {r["question_id"] for r in cursor.fetchall()}

            unanswered = [r for r in all_rows if r["id"] not in answered_ids]
            answered = [r for r in all_rows if r["id"] in answered_ids]

            random.shuffle(unanswered)
            random.shuffle(answered)
            count = min(req.config.question_count, len(all_rows))
            sample = unanswered[:count]
            if len(sample) < count:
                sample.extend(answered[:count - len(sample)])
        elif req.config.source == "sequential":
            all_rows_sorted = sorted(all_rows, key=lambda r: r["id"])
            sample = all_rows_sorted[:req.config.question_count]
        else:
            sample = random.sample(all_rows, min(req.config.question_count, len(all_rows)))
    else:
        placeholders = ",".join(["%s"] * len(question_ids))
        cursor.execute(
            f"SELECT id, type, question_text, options FROM questions WHERE id IN ({placeholders})",
            question_ids,
        )
        sample = cursor.fetchall()

    if not sample:
        put_db(conn)
        raise HTTPException(status_code=400, detail="No questions found")

    # Create session (PostgreSQL: use RETURNING id instead of lastrowid)
    cursor.execute(
        """INSERT INTO sessions (mode, total_questions, time_limit)
           VALUES (%s, %s, %s)
           RETURNING id""",
        (req.mode, len(sample), req.config.time_limit),
    )
    session_id = cursor.fetchone()["id"]
    conn.commit()

    # Build response questions
    questions = []
    for r in sample:
        questions.append({
            "id": r["id"],
            "type": r["type"],
            "question_text": r["question_text"],
            "options": json.loads(r["options"]) if r["options"] else None,
        })

    # Get session for started_at
    cursor.execute("SELECT * FROM sessions WHERE id = %s", (session_id,))
    session = cursor.fetchone()
    put_db(conn)

    return SessionCreateOut(
        id=session_id,
        mode=session["mode"],
        status=session["status"],
        total_questions=session["total_questions"],
        time_limit=session["time_limit"],
        questions=questions,
        started_at=str(session["started_at"]) if session["started_at"] else "",
    )


@router.post("/sessions/{session_id}/submit", response_model=AnswerSubmitOut)
def submit_answer(session_id: int, req: AnswerSubmitRequest):
    """Submit an answer for a question within a session."""
    conn = get_db()
    cursor = conn.cursor()

    # Get session
    cursor.execute("SELECT * FROM sessions WHERE id = %s", (session_id,))
    session = cursor.fetchone()
    if not session:
        put_db(conn)
        raise HTTPException(status_code=404, detail="Session not found")
    if session["status"] != "in_progress":
        put_db(conn)
        raise HTTPException(status_code=400, detail="Session is not in progress")

    # Get question
    cursor.execute("SELECT * FROM questions WHERE id = %s", (req.question_id,))
    question = cursor.fetchone()
    if not question:
        put_db(conn)
        raise HTTPException(status_code=404, detail="Question not found")

    # Check answer
    is_correct = check_answer(question["type"], req.user_answer, question["correct_answer"])

    # Upsert answer (PostgreSQL ON CONFLICT syntax is the same as SQLite)
    cursor.execute(
        """INSERT INTO session_answers (session_id, question_id, user_answer, is_correct)
           VALUES (%s, %s, %s, %s)
           ON CONFLICT(session_id, question_id) DO UPDATE SET
               user_answer = EXCLUDED.user_answer,
               is_correct = EXCLUDED.is_correct,
               answered_at = NOW()""",
        (session_id, req.question_id, req.user_answer, is_correct),
    )

    # Update session counts
    cursor.execute(
        """UPDATE sessions
           SET answered_count = (SELECT COUNT(*) FROM session_answers WHERE session_id = %s),
               correct_count = (SELECT COUNT(*) FROM session_answers WHERE session_id = %s AND is_correct = TRUE)
           WHERE id = %s""",
        (session_id, session_id, session_id),
    )

    # Auto-add to wrong book if incorrect
    if not is_correct:
        cursor.execute(
            """INSERT INTO wrong_book (question_id, wrong_count, last_wrong_at)
               VALUES (%s, 1, NOW())
               ON CONFLICT(question_id) DO UPDATE SET
                   wrong_count = wrong_book.wrong_count + 1,
                   last_wrong_at = NOW()""",
            (req.question_id,),
        )

    conn.commit()

    # Check auto-finish
    _auto_finish_session(conn, session_id)

    # Re-read session for updated counts
    cursor.execute("SELECT * FROM sessions WHERE id = %s", (session_id,))
    session = cursor.fetchone()
    put_db(conn)

    return AnswerSubmitOut(
        question_id=req.question_id,
        user_answer=req.user_answer,
        correct_answer=question["correct_answer"],
        is_correct=is_correct,
        explanation=question["explanation"],
        session_status=session["status"],
        answered_count=session["answered_count"],
        correct_count=session["correct_count"],
    )


@router.post("/sessions/{session_id}/finish", response_model=SessionOut)
def finish_session(session_id: int, req: SessionFinishRequest = None):
    """Finish a session (manual or auto)."""
    if req is None:
        req = SessionFinishRequest()

    conn = get_db()
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM sessions WHERE id = %s", (session_id,))
    session = cursor.fetchone()
    if not session:
        put_db(conn)
        raise HTTPException(status_code=404, detail="Session not found")
    if session["status"] != "in_progress":
        put_db(conn)
        raise HTTPException(status_code=400, detail="Session is already finished")

    score = None
    if session["mode"] == "exam":
        total = session["total_questions"] if session["total_questions"] > 0 else 1
        score = round((session["correct_count"] / total) * 100, 1)

    cursor.execute(
        """UPDATE sessions
           SET status = 'completed', score = %s, duration_seconds = %s,
               completed_at = NOW()
           WHERE id = %s""",
        (score, req.duration_seconds, session_id),
    )
    conn.commit()

    cursor.execute("SELECT * FROM sessions WHERE id = %s", (session_id,))
    session = cursor.fetchone()
    put_db(conn)

    return _row_to_session_out(session)


@router.get("/sessions/{session_id}", response_model=SessionDetailOut)
def get_session(session_id: int):
    """Get session details with all answers."""
    conn = get_db()
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM sessions WHERE id = %s", (session_id,))
    session = cursor.fetchone()
    if not session:
        put_db(conn)
        raise HTTPException(status_code=404, detail="Session not found")

    # Get answers with question info
    cursor.execute(
        """SELECT sa.*, q.question_text, q.correct_answer, q.explanation, q.type, q.options
           FROM session_answers sa
           JOIN questions q ON q.id = sa.question_id
           WHERE sa.session_id = %s
           ORDER BY sa.id""",
        (session_id,),
    )
    answers = []
    for r in cursor.fetchall():
        answers.append({
            "question_id": r["question_id"],
            "question_text": r["question_text"],
            "type": r["type"],
            "options": json.loads(r["options"]) if r["options"] else None,
            "user_answer": r["user_answer"],
            "correct_answer": r["correct_answer"],
            "is_correct": bool(r["is_correct"]),
            "explanation": r["explanation"],
        })

    put_db(conn)

    result = _row_to_session_out(session).model_dump()
    result["answers"] = answers
    return result


@router.get("/sessions", response_model=SessionListOut)
def list_sessions(
    page: int = Query(1, ge=1),
    per_page: int = Query(10, ge=1, le=50),
    mode: str = Query(None, description="Filter by mode: practice, exam"),
):
    """List past sessions."""
    conn = get_db()
    cursor = conn.cursor()

    where_clauses = []
    params = []

    if mode and mode in ("practice", "exam"):
        where_clauses.append("mode = %s")
        params.append(mode)

    where_sql = f"WHERE {' AND '.join(where_clauses)}" if where_clauses else ""

    cursor.execute(f"SELECT COUNT(*) FROM sessions {where_sql}", params)
    total = cursor.fetchone()["count"]

    offset = (page - 1) * per_page
    cursor.execute(
        f"SELECT * FROM sessions {where_sql} ORDER BY id DESC LIMIT %s OFFSET %s",
        params + [per_page, offset],
    )
    rows = cursor.fetchall()
    put_db(conn)

    items = [_row_to_session_out(r) for r in rows]
    pages = max(1, math.ceil(total / per_page))

    return SessionListOut(
        items=items,
        total=total,
        page=page,
        per_page=per_page,
        pages=pages,
    )
