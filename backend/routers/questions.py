"""
Question bank API endpoints.
"""

import json
import math
import random

from fastapi import APIRouter, HTTPException, Query

from database import get_db, put_db
from models import QuestionOut, QuestionOutNoAnswer, QuestionListOut

router = APIRouter(tags=["Questions"])


def row_to_question(row) -> QuestionOut:
    """Convert a database row to a QuestionOut model."""
    return QuestionOut(
        id=row["id"],
        type=row["type"],
        question_text=row["question_text"],
        options=json.loads(row["options"]) if row["options"] else None,
        correct_answer=row["correct_answer"],
        explanation=row["explanation"],
    )


def row_to_question_no_answer(row) -> QuestionOutNoAnswer:
    """Convert a database row to QuestionOutNoAnswer (no correct answer)."""
    return QuestionOutNoAnswer(
        id=row["id"],
        type=row["type"],
        question_text=row["question_text"],
        options=json.loads(row["options"]) if row["options"] else None,
    )


@router.get("/questions", response_model=QuestionListOut)
def list_questions(
    page: int = Query(1, ge=1),
    per_page: int = Query(20, ge=1, le=100),
    type: str = Query(None, description="Filter by type: single, truefalse, fillblank"),
    search: str = Query(None, description="Search in question text"),
):
    """List questions with pagination and filters."""
    conn = get_db()
    cursor = conn.cursor()

    where_clauses = []
    params = []

    if type and type in ("single", "truefalse", "fillblank"):
        where_clauses.append("type = %s")
        params.append(type)

    if search:
        where_clauses.append("question_text LIKE %s")
        params.append(f"%{search}%")

    where_sql = f"WHERE {' AND '.join(where_clauses)}" if where_clauses else ""

    # Count total
    cursor.execute(f"SELECT COUNT(*) FROM questions {where_sql}", params)
    total = cursor.fetchone()["count"]

    # Fetch page
    offset = (page - 1) * per_page
    cursor.execute(
        f"SELECT * FROM questions {where_sql} ORDER BY id LIMIT %s OFFSET %s",
        params + [per_page, offset],
    )
    rows = cursor.fetchall()
    put_db(conn)

    items = [row_to_question(r) for r in rows]
    pages = max(1, math.ceil(total / per_page))

    return QuestionListOut(
        items=items,
        total=total,
        page=page,
        per_page=per_page,
        pages=pages,
    )


@router.get("/questions/random", response_model=dict)
def get_random_questions(
    count: int = Query(10, ge=1, le=160),
    exclude_ids: str = Query("", description="Comma-separated question IDs to exclude"),
    type: str = Query(None, description="Filter by type"),
):
    """Get random questions without answers for practice/exam."""
    conn = get_db()
    cursor = conn.cursor()

    where_clauses = []
    params = []

    if type and type in ("single", "truefalse", "fillblank"):
        where_clauses.append("type = %s")
        params.append(type)

    if exclude_ids:
        try:
            ids = [int(x.strip()) for x in exclude_ids.split(",") if x.strip()]
            if ids:
                placeholders = ",".join(["%s"] * len(ids))
                where_clauses.append(f"id NOT IN ({placeholders})")
                params.extend(ids)
        except ValueError:
            pass

    where_sql = f"WHERE {' AND '.join(where_clauses)}" if where_clauses else ""

    cursor.execute(f"SELECT id, type, question_text, options FROM questions {where_sql}", params)
    all_rows = cursor.fetchall()
    put_db(conn)

    if not all_rows:
        return {"questions": [], "available_count": 0}

    # Random sample
    sample = random.sample(all_rows, min(count, len(all_rows)))
    questions = [row_to_question_no_answer(r) for r in sample]

    return {
        "questions": questions,
        "available_count": len(all_rows),
    }


@router.get("/questions/{question_id}", response_model=QuestionOut)
def get_question(question_id: int):
    """Get a single question by ID."""
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM questions WHERE id = %s", (question_id,))
    row = cursor.fetchone()
    put_db(conn)

    if not row:
        raise HTTPException(status_code=404, detail="Question not found")

    return row_to_question(row)
