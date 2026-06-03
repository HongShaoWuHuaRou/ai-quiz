/**
 * API adapter — auto-detects backend vs standalone mode.
 *
 * - If VITE_API_BASE_URL is set (production build on Vercel), use real backend.
 * - Otherwise use standalone localStorage mode (local dev, offline demo).
 */

import axios from 'axios'
import standaloneApi from './standalone.js'

const API_BASE = import.meta.env.VITE_API_BASE_URL

let backendApi = null

if (API_BASE) {
  const api = axios.create({
    baseURL: API_BASE,
    timeout: 15000,
    headers: { 'Content-Type': 'application/json' },
  })
  api.interceptors.response.use(
    r => r,
    e => {
      console.error('API Error:', e.response?.data?.detail || e.message)
      return Promise.reject(e)
    },
  )

  backendApi = {
    getQuestions(params) { return api.get('/api/questions', { params }) },
    getQuestion(id) { return api.get(`/api/questions/${id}`) },
    getRandomQuestions(params) { return api.get('/api/questions/random', { params }) },
    createSession(data) { return api.post('/api/sessions', data) },
    submitAnswer(id, data) { return api.post(`/api/sessions/${id}/submit`, data) },
    finishSession(id, data) { return api.post(`/api/sessions/${id}/finish`, data || {}) },
    getSession(id) { return api.get(`/api/sessions/${id}`) },
    getSessions(params) { return api.get('/api/sessions', { params }) },
    getWrongBook(params) { return api.get('/api/wrong-book', { params }) },
    removeFromWrongBook(qid) { return api.delete(`/api/wrong-book/${qid}`) },
    practiceWrongBook(count) { return api.post('/api/wrong-book/practice', null, { params: { count } }) },
    getOverview() { return api.get('/api/stats/overview') },
    getByType() { return api.get('/api/stats/by-type') },
    getDaily(params) { return api.get('/api/stats/daily', { params }) },
    healthCheck() { return api.get('/api/health') },
  }
}

// When API_BASE is set → use real backend; otherwise → standalone localStorage
export default backendApi || standaloneApi
