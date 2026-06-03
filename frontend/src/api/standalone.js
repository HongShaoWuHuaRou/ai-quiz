/**
 * Standalone API adapter — replaces the backend with localStorage + embedded data.
 * Same interface as src/api/index.js, so views don't need to change.
 */

import { questions } from '../data/questions.js'

// ─── localStorage helpers ────────────────────────────────

function lsGet(key, fallback = null) {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback }
  catch { return fallback }
}
function lsSet(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)) }
  catch { /* quota exceeded — ignore */ }
}
function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
}

// ─── Questions ────────────────────────────────────────────

function getQuestions(params = {}) {
  const { page = 1, per_page = 20, type, search } = params
  let filtered = [...questions]

  if (type && ['single', 'truefalse', 'fillblank'].includes(type)) {
    filtered = filtered.filter(q => q.type === type)
  }
  if (search) {
    const qs = search.toLowerCase()
    filtered = filtered.filter(q => q.question_text.toLowerCase().includes(qs))
  }

  const total = filtered.length
  const pages = Math.max(1, Math.ceil(total / per_page))
  const start = (page - 1) * per_page
  const items = filtered.slice(start, start + per_page)

  return { data: { items, total, page, per_page, pages } }
}

function getQuestion(id) {
  const q = questions.find(q => q.id === id)
  if (!q) return Promise.reject({ response: { data: { detail: 'Question not found' }, status: 404 } })
  return { data: q }
}

function getRandomQuestions(params = {}) {
  const { count = 10, type, exclude_ids = '' } = params
  let pool = [...questions]

  if (type && ['single', 'truefalse', 'fillblank'].includes(type)) {
    pool = pool.filter(q => q.type === type)
  }
  if (exclude_ids) {
    const ids = new Set(exclude_ids.split(',').map(Number).filter(Boolean))
    pool = pool.filter(q => !ids.has(q.id))
  }

  // Fisher-Yates shuffle
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]]
  }

  const selected = pool.slice(0, Math.min(count, pool.length))
  // Return without correct_answer
  const result = selected.map(q => ({
    id: q.id, type: q.type, question_text: q.question_text, options: q.options
  }))

  return { data: { questions: result, available_count: pool.length } }
}

// ─── Sessions ─────────────────────────────────────────────

function createSession(body) {
  const { mode, config = {}, question_ids } = body
  const count = config.question_count || 10

  let selectedQuestions
  if (question_ids && question_ids.length > 0) {
    selectedQuestions = question_ids.map(id => questions.find(q => q.id === id)).filter(Boolean)
  } else if (config.source === 'wrong_book') {
    const wb = lsGet('wrong_book', [])
    const wbIds = wb.map(e => e.question_id)
    let pool = wbIds.map(id => questions.find(q => q.id === id)).filter(Boolean)
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]]
    }
    selectedQuestions = pool.slice(0, Math.min(count, pool.length))
  } else {
    const { data } = getRandomQuestions({ count, type: config.question_type || undefined })
    const ids = data.questions.map(q => q.id)
    selectedQuestions = ids.map(id => questions.find(q => q.id === id)).filter(Boolean)
  }

  const session = {
    id: uid(),
    mode,
    status: 'in_progress',
    total_questions: selectedQuestions.length,
    answered_count: 0,
    correct_count: 0,
    score: null,
    duration_seconds: 0,
    time_limit: config.time_limit || null,
    started_at: new Date().toISOString(),
    completed_at: null,
    answers: {},
  }

  // Save session
  const sessions = lsGet('sessions', [])
  sessions.unshift(session)
  lsSet('sessions', sessions)

  // Save question order for this session
  lsSet(`session_q_${session.id}`, selectedQuestions.map(q => q.id))

  const qOut = selectedQuestions.map(q => ({
    id: q.id, type: q.type, question_text: q.question_text, options: q.options
  }))

  return {
    data: {
      id: session.id,
      mode: session.mode,
      status: session.status,
      total_questions: session.total_questions,
      time_limit: session.time_limit,
      questions: qOut,
      started_at: session.started_at,
    }
  }
}

function _getSession(id) {
  const sessions = lsGet('sessions', [])
  return sessions.find(s => s.id === id)
}

function _saveSession(session) {
  const sessions = lsGet('sessions', [])
  const idx = sessions.findIndex(s => s.id === session.id)
  if (idx >= 0) sessions[idx] = session
  else sessions.unshift(session)
  lsSet('sessions', sessions)
}

function submitAnswer(sessionId, body) {
  const session = _getSession(sessionId)
  if (!session) return Promise.reject({ response: { data: { detail: 'Session not found' }, status: 404 } })

  const q = questions.find(q => q.id === body.question_id)
  if (!q) return Promise.reject({ response: { data: { detail: 'Question not found' }, status: 404 } })

  // Check answer
  let isCorrect = false
  const ua = (body.user_answer || '').trim().toLowerCase().replace(/\s/g, '')
  const ca = (q.correct_answer || '').trim().toLowerCase().replace(/\s/g, '')

  if (q.type === 'single') {
    isCorrect = ua === ca
  } else if (q.type === 'truefalse') {
    isCorrect = (ua === ca) || (ua === 'a' && ca === '对') || (ua === 'b' && ca === '错') ||
                (['true', 'yes', '是'].includes(ua) && ca === '对') ||
                (['false', 'no', '否'].includes(ua) && ca === '错')
  } else if (q.type === 'fillblank') {
    // Simple matching for standalone
    const aliasMap = {
      '距离平方和': ['sse', '误差平方和', '聚类平方和'],
      '离散': ['离散程度', '分散'],
      '目标': ['目标检测', '物体检测'],
      '簇': ['簇数', '簇数量', '类别', '类别数'],
      '归一化': ['标准化', '规范化'],
      '平均精度均值': ['map', '平均精度', '均值平均精度'],
      '样本总数': ['总样本数', '总数量'],
      '卷积': ['convolution', 'cnn'],
      '检索增强生成': ['rag'],
      '向量化': ['embedding', '向量嵌入', '矢量化'],
      '实参': ['实际参数', 'arguments', 'args'],
      '形参': ['形式参数', 'parameter', 'params'],
      '数量': ['数目', '个数', 'number'],
      'topk': ['top-k', 'top k'],
    }
    isCorrect = (ua === ca)
    if (!isCorrect && aliasMap[ca]) {
      isCorrect = aliasMap[ca].some(a => ua === a.toLowerCase().replace(/\s/g, ''))
    }
    if (!isCorrect) {
      for (const [canon, aliases] of Object.entries(aliasMap)) {
        if (aliases.some(a => a.toLowerCase().replace(/\s/g, '') === ca)) {
          isCorrect = (ua === canon.toLowerCase().replace(/\s/g, '')) ||
                      aliases.some(a => ua === a.toLowerCase().replace(/\s/g, ''))
        }
      }
    }
  }

  // Update session
  session.answers[body.question_id] = {
    question_id: body.question_id,
    user_answer: body.user_answer,
    correct_answer: q.correct_answer,
    is_correct: isCorrect,
    explanation: q.explanation,
  }

  session.answered_count = Object.keys(session.answers).length
  session.correct_count = Object.values(session.answers).filter(a => a.is_correct).length

  // Auto-finish
  if (session.answered_count >= session.total_questions) {
    session.status = 'completed'
    session.completed_at = new Date().toISOString()
    if (session.mode === 'exam') {
      session.score = Math.round((session.correct_count / session.total_questions) * 1000) / 10
    }
    // Clean up session storage
    sessionStorage.removeItem(`practice_${session.id}`)
    sessionStorage.removeItem(`exam_${session.id}`)
  }

  // Wrong book
  if (!isCorrect) {
    const wb = lsGet('wrong_book', [])
    const existing = wb.find(e => e.question_id === body.question_id)
    if (existing) {
      existing.wrong_count++
      existing.last_wrong_at = new Date().toISOString()
    } else {
      wb.push({
        id: uid(),
        question_id: body.question_id,
        wrong_count: 1,
        last_wrong_at: new Date().toISOString(),
        created_at: new Date().toISOString(),
      })
    }
    lsSet('wrong_book', wb)
  }

  _saveSession(session)

  return {
    data: {
      question_id: body.question_id,
      user_answer: body.user_answer,
      correct_answer: q.correct_answer,
      is_correct: isCorrect,
      explanation: q.explanation,
      session_status: session.status,
      answered_count: session.answered_count,
      correct_count: session.correct_count,
    }
  }
}

function finishSession(sessionId, body = {}) {
  const session = _getSession(sessionId)
  if (!session) return Promise.reject({ response: { data: { detail: 'Session not found' }, status: 404 } })

  session.status = 'completed'
  session.completed_at = new Date().toISOString()
  session.duration_seconds = body.duration_seconds || 0
  if (session.mode === 'exam') {
    session.score = Math.round((session.correct_count / Math.max(session.total_questions, 1)) * 1000) / 10
  }

  _saveSession(session)

  return { data: { ...session } }
}

function getSession(sessionId) {
  const session = _getSession(sessionId)
  if (!session) return Promise.reject({ response: { data: { detail: 'Session not found' }, status: 404 } })

  const answerList = Object.values(session.answers || {}).map(a => {
    const q = questions.find(qq => qq.id === a.question_id)
    return {
      question_id: a.question_id,
      question_text: q?.question_text || '',
      type: q?.type || '',
      options: q?.options || null,
      user_answer: a.user_answer,
      correct_answer: a.correct_answer,
      is_correct: a.is_correct,
      explanation: a.explanation,
    }
  })

  return { data: { ...session, answers: answerList } }
}

function getSessions(params = {}) {
  const { per_page = 10 } = params
  let sessions = lsGet('sessions', [])
  return {
    data: {
      items: sessions.slice(0, per_page),
      total: sessions.length,
      page: 1,
      per_page,
      pages: Math.max(1, Math.ceil(sessions.length / per_page)),
    }
  }
}

// ─── Wrong Book ────────────────────────────────────────────

function getWrongBook(params = {}) {
  const { page = 1, per_page = 20 } = params
  const wb = lsGet('wrong_book', [])
  const total = wb.length
  const pages = Math.max(1, Math.ceil(total / per_page))
  const start = (page - 1) * per_page
  const paged = wb.slice(start, start + per_page)

  const items = paged.map(e => {
    const q = questions.find(qq => qq.id === e.question_id)
    return {
      ...e,
      question: q || null,
    }
  }).filter(e => e.question)

  return { data: { items, total, page, per_page, pages } }
}

function removeFromWrongBook(questionId) {
  const wb = lsGet('wrong_book', [])
  lsSet('wrong_book', wb.filter(e => e.question_id !== questionId))
  return { data: { message: 'Removed', question_id: questionId } }
}

function practiceWrongBook(count = 10) {
  const wb = lsGet('wrong_book', [])
  const ids = wb.map(e => e.question_id)
  return { data: { available_count: ids.length, question_ids: ids.slice(0, count) } }
}

// ─── Stats ─────────────────────────────────────────────────

function getOverview() {
  const sessions = lsGet('sessions', [])
  const completedSessions = sessions.filter(s => s.status === 'completed')
  const examSessions = completedSessions.filter(s => s.mode === 'exam')
  const practiceSessions = completedSessions.filter(s => s.mode === 'practice')

  let totalAnswered = 0, totalCorrect = 0
  completedSessions.forEach(s => {
    totalAnswered += s.answered_count || 0
    totalCorrect += s.correct_count || 0
  })

  const avgScore = examSessions.length > 0
    ? Math.round((examSessions.reduce((sum, s) => sum + (s.score || 0), 0) / examSessions.length) * 10) / 10
    : 0

  const wb = lsGet('wrong_book', [])

  return { data: {
    total_questions_answered: totalAnswered,
    total_correct: totalCorrect,
    overall_accuracy: totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 1000) / 10 : 0,
    total_sessions: sessions.length,
    practice_sessions: practiceSessions.length,
    exam_sessions: examSessions.length,
    average_exam_score: avgScore,
    wrong_book_count: wb.length,
  }}
}

function getByType() {
  const sessions = lsGet('sessions', [])
  const stats = { single: { answered: 0, correct: 0 }, truefalse: { answered: 0, correct: 0 }, fillblank: { answered: 0, correct: 0 } }

  sessions.forEach(s => {
    Object.values(s.answers || {}).forEach(a => {
      const q = questions.find(qq => qq.id === a.question_id)
      if (!q) return
      if (stats[q.type]) {
        stats[q.type].answered++
        if (a.is_correct) stats[q.type].correct++
      }
    })
  })

  for (const key of Object.keys(stats)) {
    const s = stats[key]
    s.accuracy = s.answered > 0 ? Math.round((s.correct / s.answered) * 1000) / 10 : 0
  }

  return { data: stats }
}

function getDaily(params = {}) {
  const days = params.days || 30
  const today = new Date()
  const daily = []

  // Count answers by date
  const dateMap = {}
  const sessions = lsGet('sessions', [])
  sessions.forEach(s => {
    const date = (s.started_at || '').slice(0, 10)
    if (!date) return
    if (!dateMap[date]) dateMap[date] = { answered: 0, correct: 0, sessions: 0 }
    dateMap[date].answered += s.answered_count || 0
    dateMap[date].correct += s.correct_count || 0
    dateMap[date].sessions++
  })

  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(today)
    d.setDate(d.getDate() - i)
    const ds = d.toISOString().slice(0, 10)
    const entry = dateMap[ds] || { answered: 0, correct: 0, sessions: 0 }
    daily.push({ date: ds, ...entry })
  }

  const activeDays = daily.filter(d => d.answered > 0).length

  return { data: { daily, total_days: days, active_days: activeDays } }
}

// ─── Export (same interface as axios-based api) ──────────────

function wrap(fn) {
  return (...args) => {
    try {
      const result = fn(...args)
      if (result && typeof result.then === 'function') return result
      return Promise.resolve(result)
    } catch (e) {
      return Promise.reject(e)
    }
  }
}

export default {
  getQuestions: wrap(getQuestions),
  getQuestion: wrap(getQuestion),
  getRandomQuestions: wrap(getRandomQuestions),
  createSession: wrap(createSession),
  submitAnswer: wrap(submitAnswer),
  finishSession: wrap(finishSession),
  getSession: wrap(getSession),
  getSessions: wrap(getSessions),
  getWrongBook: wrap(getWrongBook),
  removeFromWrongBook: wrap(removeFromWrongBook),
  practiceWrongBook: wrap(practiceWrongBook),
  getOverview: wrap(getOverview),
  getByType: wrap(getByType),
  getDaily: wrap(getDaily),
  healthCheck: wrap(() => ({ data: { status: 'ok' } })),
}
