"""
Wrong book (错题本) management endpoints.
"""

import json
import math
import random

from fastapi import APIRouter, HTTPException, Query

from database import get_db, put_db
from models import WrongBookEntry, WrongBookListOut

router = APIRouter(tags=["Wrong Book"])


@router.get("/wrong-book", response_model=WrongBookListOut)
def list_wrong_book(
    page: int = Query(1, ge=1),
    per_page: int = Query(20, ge=1, le=100),
):
    """List all questions in the wrong book."""
    conn = get_db()
    cursor = conn.cursor()

    cursor.execute("SELECT COUNT(*) FROM wrong_book")
    total = cursor.fetchone()["count"]

    offset = (page - 1) * per_page
    cursor.execute(
        """SELECT wb.*, q.type, q.question_text, q.options, q.correct_answer, q.explanation
           FROM wrong_book wb
           JOIN questions q ON q.id = wb.question_id
           ORDER BY wb.last_wrong_at DESC
           LIMIT %s OFFSET %s""",
        (per_page, offset),
    )
    rows = cursor.fetchall()
    put_db(conn)

    items = []
    for r in rows:
        items.append(WrongBookEntry(
            id=r["id"],
            question_id=r["question_id"],
            wrong_count=r["wrong_count"],
            last_wrong_at=str(r["last_wrong_at"]) if r["last_wrong_at"] else "",
            question={
                "id": r["question_id"],
                "type": r["type"],
                "question_text": r["question_text"],
                "options": json.loads(r["options"]) if r["options"] else None,
                "correct_answer": r["correct_answer"],
                "explanation": r["explanation"],
            },
        ))

    pages = max(1, math.ceil(total / per_page))

    return WrongBookListOut(
        items=items,
        total=total,
        page=page,
        per_page=per_page,
        pages=pages,
    )


@router.delete("/wrong-book/{question_id}")
def remove_from_wrong_book(question_id: int):
    """Remove a question from the wrong book (user has mastered it)."""
    conn = get_db()
    cursor = conn.cursor()

    cursor.execute("DELETE FROM wrong_book WHERE question_id = %s", (question_id,))
    if cursor.rowcount == 0:
        put_db(conn)
        raise HTTPException(status_code=404, detail="Question not found in wrong book")

    conn.commit()
    put_db(conn)

    return {"message": "Removed from wrong book", "question_id": question_id}


@router.post("/wrong-book/practice")
def practice_wrong_book(count: int = Query(10, ge=1, le=50)):
    """Quick-start a practice session using wrong book questions."""
    conn = get_db()
    cursor = conn.cursor()

    cursor.execute("SELECT COUNT(*) FROM wrong_book")
    total = cursor.fetchone()["count"]

    if total == 0:
        put_db(conn)
        raise HTTPException(status_code=400, detail="No questions in wrong book")

    cursor.execute("SELECT question_id FROM wrong_book")
    all_ids = [r["question_id"] for r in cursor.fetchall()]

    selected = random.sample(all_ids, min(count, len(all_ids)))
    put_db(conn)

    return {
        "message": "Use POST /api/sessions with source=wrong_book to create a practice session",
        "available_count": total,
        "question_ids": selected,
    }
