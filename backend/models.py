"""
Pydantic models for request/response validation.
"""

from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime


# ─── Question Models ───────────────────────────────────────────

class QuestionOut(BaseModel):
    """Full question object (includes answer — used for review)."""
    id: int
    type: str
    question_text: str
    options: Optional[List[str]] = None
    correct_answer: str = ""
    explanation: str = ""


class QuestionOutNoAnswer(BaseModel):
    """Question without correct answer (used during active quiz)."""
    id: int
    type: str
    question_text: str
    options: Optional[List[str]] = None


class QuestionListOut(BaseModel):
    items: List[QuestionOut]
    total: int
    page: int
    per_page: int
    pages: int


# ─── Session Models ────────────────────────────────────────────

class SessionConfig(BaseModel):
    question_count: int = 10
    question_type: Optional[str] = None  # "single" | "truefalse" | "fillblank" | None=all
    time_limit: Optional[int] = None     # seconds, required for exam
    source: str = "all"                  # "all" | "wrong_book"


class SessionCreateRequest(BaseModel):
    mode: str = "practice"              # "practice" | "exam"
    config: SessionConfig = SessionConfig()
    question_ids: Optional[List[int]] = None


class SessionOut(BaseModel):
    id: int
    mode: str
    status: str
    total_questions: int
    answered_count: int
    correct_count: int
    score: Optional[float] = None
    duration_seconds: Optional[int] = None
    time_limit: Optional[int] = None
    started_at: str
    completed_at: Optional[str] = None


class SessionCreateOut(BaseModel):
    id: int
    mode: str
    status: str
    total_questions: int
    time_limit: Optional[int] = None
    questions: List[QuestionOutNoAnswer]
    started_at: str


class AnswerSubmitRequest(BaseModel):
    question_id: int
    user_answer: str


class AnswerSubmitOut(BaseModel):
    question_id: int
    user_answer: str
    correct_answer: str
    is_correct: bool
    explanation: str
    session_status: str
    answered_count: int
    correct_count: int


class SessionFinishRequest(BaseModel):
    duration_seconds: int = 0


class SessionDetailOut(SessionOut):
    answers: List[dict] = []


class SessionListOut(BaseModel):
    items: List[SessionOut]
    total: int
    page: int
    per_page: int
    pages: int


# ─── Wrong Book Models ─────────────────────────────────────────

class WrongBookEntry(BaseModel):
    id: int
    question_id: int
    wrong_count: int
    last_wrong_at: str
    question: QuestionOut


class WrongBookListOut(BaseModel):
    items: List[WrongBookEntry]
    total: int
    page: int
    per_page: int
    pages: int


# ─── Stats Models ──────────────────────────────────────────────

class StatsOverview(BaseModel):
    total_questions_answered: int = 0
    total_correct: int = 0
    overall_accuracy: float = 0.0
    total_sessions: int = 0
    practice_sessions: int = 0
    exam_sessions: int = 0
    average_exam_score: float = 0.0
    wrong_book_count: int = 0
    total_questions: int = 0
    questions_covered: int = 0
    coverage_pct: float = 0.0


class TypeStats(BaseModel):
    answered: int = 0
    correct: int = 0
    accuracy: float = 0.0


class StatsByType(BaseModel):
    single: TypeStats = TypeStats()
    truefalse: TypeStats = TypeStats()
    fillblank: TypeStats = TypeStats()


class DailyStat(BaseModel):
    date: str
    answered: int = 0
    correct: int = 0
    sessions: int = 0


class StatsDaily(BaseModel):
    daily: List[DailyStat]
    total_days: int
    active_days: int
