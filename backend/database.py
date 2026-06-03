"""
PostgreSQL database connection pool (Supabase).
Replaces the old sqlite3 module — same get_db() interface so routers stay compatible.
"""

import os
import psycopg2
import psycopg2.extras
from psycopg2.pool import SimpleConnectionPool

DATABASE_URL = os.getenv(
    "DATABASE_URL",
    "postgresql://postgres:password@localhost:5432/quiz",
)

# Global connection pool (lazy init on first use)
_pool: SimpleConnectionPool | None = None


def _get_pool() -> SimpleConnectionPool:
    """Return the global connection pool, creating it on first call."""
    global _pool
    if _pool is None:
        _pool = SimpleConnectionPool(
            minconn=1,
            maxconn=4,  # keep it small for free-tier Render
            dsn=DATABASE_URL,
        )
    return _pool


def get_db() -> psycopg2.extensions.connection:
    """Get a database connection from the pool.

    Returns a connection with RealDictCursor — rows behave like dicts,
    same as sqlite3.Row, so router code needs minimal changes.
    """
    pool = _get_pool()
    conn = pool.getconn()
    conn.cursor_factory = psycopg2.extras.RealDictCursor
    return conn


def put_db(conn: psycopg2.extensions.connection):
    """Return a connection to the pool (call this instead of conn.close())."""
    pool = _get_pool()
    pool.putconn(conn)


# ─── Table creation ──────────────────────────────────────────────
# Run this ONCE in Supabase SQL Editor, or call init_db() at startup.

CREATE_TABLES_SQL = """
CREATE TABLE IF NOT EXISTS questions (
    id              SERIAL PRIMARY KEY,
    type            TEXT NOT NULL CHECK(type IN ('single','truefalse','fillblank')),
    question_text   TEXT NOT NULL,
    options         TEXT,              -- JSON array, NULL for fillblank
    correct_answer  TEXT NOT NULL,
    explanation     TEXT NOT NULL DEFAULT '',
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS sessions (
    id               SERIAL PRIMARY KEY,
    mode             TEXT NOT NULL CHECK(mode IN ('practice','exam')),
    status           TEXT NOT NULL DEFAULT 'in_progress'
                              CHECK(status IN ('in_progress','completed','abandoned')),
    total_questions  INTEGER NOT NULL DEFAULT 0,
    answered_count   INTEGER NOT NULL DEFAULT 0,
    correct_count    INTEGER NOT NULL DEFAULT 0,
    score            REAL,
    duration_seconds INTEGER,
    time_limit       INTEGER,
    started_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    completed_at     TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS session_answers (
    id          SERIAL PRIMARY KEY,
    session_id  INTEGER NOT NULL REFERENCES sessions(id) ON DELETE CASCADE,
    question_id INTEGER NOT NULL REFERENCES questions(id),
    user_answer TEXT,
    is_correct  BOOLEAN NOT NULL DEFAULT FALSE,
    answered_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(session_id, question_id)
);

CREATE TABLE IF NOT EXISTS wrong_book (
    id            SERIAL PRIMARY KEY,
    question_id   INTEGER NOT NULL REFERENCES questions(id),
    wrong_count   INTEGER NOT NULL DEFAULT 1,
    last_wrong_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(question_id)
);

CREATE INDEX IF NOT EXISTS idx_session_answers_session
    ON session_answers(session_id);
CREATE INDEX IF NOT EXISTS idx_session_answers_question
    ON session_answers(question_id);
CREATE INDEX IF NOT EXISTS idx_sessions_status ON sessions(status);
CREATE INDEX IF NOT EXISTS idx_wrong_book_question ON wrong_book(question_id);
"""


def init_db():
    """Create all tables if they do not exist (idempotent)."""
    conn = get_db()
    try:
        cursor = conn.cursor()
        cursor.execute(CREATE_TABLES_SQL)
        conn.commit()
    finally:
        put_db(conn)


if __name__ == "__main__":
    init_db()
    print("Tables created successfully.")
