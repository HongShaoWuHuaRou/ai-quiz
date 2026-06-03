"""
Import questions from questions.json into PostgreSQL (Supabase).

Usage:
    DATABASE_URL=postgresql://... python import_data.py [path/to/questions.json]

Run this once after setting up Supabase tables (via init_db or SQL Editor).
"""

import json
import os
import sys

import psycopg2
import psycopg2.extras

DATABASE_URL = os.getenv(
    "DATABASE_URL",
    "postgresql://postgres:password@localhost:5432/quiz",
)

# Map Chinese type names to English
TYPE_MAP = {
    "单选": "single",
    "对错": "truefalse",
    "判断": "truefalse",
    "填空": "fillblank",
}


def main():
    json_path = sys.argv[1] if len(sys.argv) > 1 else os.path.join(
        os.path.dirname(os.path.abspath(__file__)), "..", "..", "questions.json"
    )

    if not os.path.exists(json_path):
        print(f"ERROR: File not found: {json_path}")
        sys.exit(1)

    with open(json_path, "r", encoding="utf-8") as f:
        raw = json.load(f)

    print(f"Found {len(raw)} questions in {json_path}")

    # Build insert rows
    rows = []
    skipped = 0
    for item in raw:
        qtype = TYPE_MAP.get(item.get("type", ""))
        if not qtype:
            print(f"  SKIP unknown type '{item.get('type')}': {item.get('question', '')[:50]}")
            skipped += 1
            continue

        options = item.get("options")
        rows.append((
            qtype,
            item["question"],
            json.dumps(options, ensure_ascii=False) if options else None,
            item.get("answer", ""),
            item.get("explanation", ""),
        ))

    if not rows:
        print("Nothing to import.")
        return

    conn = psycopg2.connect(DATABASE_URL)
    try:
        cursor = conn.cursor()

        # Clear existing questions to avoid duplicates on re-import
        cursor.execute("DELETE FROM session_answers")
        cursor.execute("DELETE FROM wrong_book")
        cursor.execute("DELETE FROM sessions")
        cursor.execute("DELETE FROM questions")
        cursor.execute("ALTER SEQUENCE questions_id_seq RESTART WITH 1")

        # Bulk insert
        psycopg2.extras.execute_values(
            cursor,
            """INSERT INTO questions (type, question_text, options, correct_answer, explanation)
               VALUES %s""",
            rows,
            template="(%s, %s, %s, %s, %s)",
        )

        conn.commit()
        cursor.execute("SELECT COUNT(*) FROM questions")
        count = cursor.fetchone()[0]
        print(f"Imported {count} questions successfully. (skipped {skipped})")
    finally:
        conn.close()


if __name__ == "__main__":
    main()
