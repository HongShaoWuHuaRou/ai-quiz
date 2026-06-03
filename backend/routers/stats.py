"""
Statistics and progress tracking endpoints.
"""

from fastapi import APIRouter, Query

from database import get_db, put_db
from models import StatsOverview, StatsByType, TypeStats, StatsDaily, DailyStat

router = APIRouter(tags=["Statistics"])


@router.get("/stats/overview", response_model=StatsOverview)
def get_overview():
    """Get overall statistics."""
    conn = get_db()
    cursor = conn.cursor()

    # Total answers and correct
    cursor.execute(
        "SELECT COUNT(*) as total, SUM(CASE WHEN is_correct THEN 1 ELSE 0 END) as correct FROM session_answers"
    )
    row = cursor.fetchone()
    total_answered = row["total"] or 0
    total_correct = row["correct"] or 0
    accuracy = round((total_correct / total_answered) * 100, 1) if total_answered > 0 else 0.0

    # Sessions
    cursor.execute("SELECT COUNT(*) FROM sessions")
    total_sessions = cursor.fetchone()["count"]

    cursor.execute("SELECT COUNT(*) FROM sessions WHERE mode = 'practice'")
    practice_sessions = cursor.fetchone()["count"]

    cursor.execute("SELECT COUNT(*) FROM sessions WHERE mode = 'exam'")
    exam_sessions = cursor.fetchone()["count"]

    # Average exam score
    cursor.execute("SELECT AVG(score) FROM sessions WHERE mode = 'exam' AND score IS NOT NULL")
    avg_score = cursor.fetchone()["avg"]
    average_exam_score = round(float(avg_score), 1) if avg_score else 0.0

    # Wrong book count
    cursor.execute("SELECT COUNT(*) FROM wrong_book")
    wrong_book_count = cursor.fetchone()["count"]

    # Coverage: how many unique questions have been answered
    cursor.execute("SELECT COUNT(*) FROM questions")
    total_questions = cursor.fetchone()["count"]

    cursor.execute("SELECT COUNT(DISTINCT question_id) FROM session_answers")
    questions_covered = cursor.fetchone()["count"]

    coverage_pct = round((questions_covered / total_questions) * 100, 1) if total_questions > 0 else 0.0

    put_db(conn)

    return StatsOverview(
        total_questions_answered=total_answered,
        total_correct=total_correct,
        overall_accuracy=accuracy,
        total_sessions=total_sessions,
        practice_sessions=practice_sessions,
        exam_sessions=exam_sessions,
        average_exam_score=average_exam_score,
        wrong_book_count=wrong_book_count,
        total_questions=total_questions,
        questions_covered=questions_covered,
        coverage_pct=coverage_pct,
    )


@router.get("/stats/by-type", response_model=StatsByType)
def get_stats_by_type():
    """Get accuracy statistics broken down by question type."""
    conn = get_db()
    cursor = conn.cursor()

    result = StatsByType()

    for qtype, key in [("single", "single"), ("truefalse", "truefalse"), ("fillblank", "fillblank")]:
        cursor.execute(
            """SELECT COUNT(*) as total,
                      SUM(CASE WHEN sa.is_correct THEN 1 ELSE 0 END) as correct
               FROM session_answers sa
               JOIN questions q ON q.id = sa.question_id
               WHERE q.type = %s""",
            (qtype,),
        )
        row = cursor.fetchone()
        total = row["total"] or 0
        correct = row["correct"] or 0
        accuracy = round((correct / total) * 100, 1) if total > 0 else 0.0

        setattr(result, key, TypeStats(answered=total, correct=correct, accuracy=accuracy))

    put_db(conn)
    return result


@router.get("/stats/daily", response_model=StatsDaily)
def get_daily_stats(days: int = Query(30, ge=1, le=365)):
    """Get daily activity statistics for the past N days."""
    conn = get_db()
    cursor = conn.cursor()

    cursor.execute(
        """SELECT DATE(answered_at) as date,
                  COUNT(*) as answered,
                  SUM(CASE WHEN is_correct THEN 1 ELSE 0 END) as correct
           FROM session_answers
           WHERE answered_at >= CURRENT_DATE - %s::INTEGER
           GROUP BY DATE(answered_at)
           ORDER BY date""",
        (days,),
    )
    answer_rows = {str(r["date"]): r for r in cursor.fetchall()}

    cursor.execute(
        """SELECT DATE(started_at) as date, COUNT(*) as sessions
           FROM sessions
           WHERE started_at >= CURRENT_DATE - %s::INTEGER
           GROUP BY DATE(started_at)
           ORDER BY date""",
        (days,),
    )
    session_rows = {str(r["date"]): r for r in cursor.fetchall()}

    put_db(conn)

    # Build daily list
    from datetime import datetime, timedelta
    today = datetime.now().date()
    daily = []
    active_days = 0

    for i in range(days):
        d = today - timedelta(days=days - 1 - i)
        date_str = d.isoformat()
        a_row = answer_rows.get(date_str)
        s_row = session_rows.get(date_str)

        answered = a_row["answered"] if a_row else 0
        correct = a_row["correct"] if a_row else 0
        sessions = s_row["sessions"] if s_row else 0

        if answered > 0:
            active_days += 1

        daily.append(DailyStat(date=date_str, answered=answered, correct=correct, sessions=sessions))

    return StatsDaily(daily=daily, total_days=days, active_days=active_days)
