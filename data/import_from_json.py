"""
Import questions from questions.json into SQLite database.
Maps Chinese type labels to internal type codes.
"""

import json
import os
import sys

# Add parent backend directory to path
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "backend"))

from database import get_db, init_db

JSON_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "questions.json")


TYPE_MAP = {
    "单选": "single",
    "判断": "truefalse",
    "填空": "fillblank",
}


def import_questions():
    """Import all questions from JSON into the database."""
    if not os.path.exists(JSON_PATH):
        print(f"ERROR: questions.json not found at {JSON_PATH}")
        sys.exit(1)

    with open(JSON_PATH, "r", encoding="utf-8") as f:
        raw_questions = json.load(f)

    print(f"Found {len(raw_questions)} questions in JSON file.")

    # Initialize DB tables
    init_db()
    conn = get_db()
    cursor = conn.cursor()

    # Clear existing data
    cursor.execute("DELETE FROM session_answers")
    cursor.execute("DELETE FROM wrong_book")
    cursor.execute("DELETE FROM sessions")
    cursor.execute("DELETE FROM questions")

    imported = 0
    skipped = 0
    stats = {"single": 0, "truefalse": 0, "fillblank": 0}

    for q in raw_questions:
        raw_type = q.get("type", "").strip()
        internal_type = TYPE_MAP.get(raw_type)

        if internal_type is None:
            print(f"  SKIP: Unknown type '{raw_type}' for question: {q.get('question', '')[:50]}")
            skipped += 1
            continue

        question_text = q.get("question", "").strip()
        if not question_text:
            print(f"  SKIP: Empty question text")
            skipped += 1
            continue

        correct_answer = q.get("answer", "").strip()
        explanation = q.get("explanation", "").strip()
        options = q.get("options", [])

        # Filter out empty options
        options = [o for o in options if o and str(o).strip()]

        # Format options for single choice: ["A. text", "B. text", ...]
        if internal_type == "single" and options:
            labels = ["A", "B", "C", "D", "E", "F", "G", "H"]
            options = [f"{labels[i]}. {options[i]}" for i in range(len(options))]

        # True/False options
        if internal_type == "truefalse":
            options = ["对", "错"]

        options_json = json.dumps(options, ensure_ascii=False) if options else None

        try:
            cursor.execute(
                """INSERT INTO questions (type, question_text, options, correct_answer, explanation)
                   VALUES (?, ?, ?, ?, ?)""",
                (internal_type, question_text, options_json, correct_answer, explanation),
            )
            stats[internal_type] += 1
            imported += 1
        except Exception as e:
            print(f"  ERROR inserting: {e}")
            skipped += 1

    conn.commit()
    conn.close()

    print(f"\n{'='*50}")
    print(f"Import complete!")
    print(f"  Imported: {imported}")
    print(f"  Skipped:  {skipped}")
    print(f"  Single choice:  {stats['single']}")
    print(f"  True/False:     {stats['truefalse']}")
    print(f"  Fill-blank:     {stats['fillblank']}")
    print(f"  Total:          {sum(stats.values())}")
    print(f"{'='*50}")


if __name__ == "__main__":
    import_questions()
