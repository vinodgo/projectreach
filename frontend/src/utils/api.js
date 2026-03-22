import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  timeout: 30000,
})

export const trackVisit = (page) => {
  api.post('/track/visit', { page }).catch(() => {})
}

export const trackTool = (tool_name) => {
  api.post('/track/tool', { tool_name }).catch(() => {})
}

export const submitAdvice = (content) =>
  api.post('/advice/submit', { content })

export const getApprovedAdvice = () =>
  api.get('/advice/approved')

export const getPendingAdvice = (adminSecret) =>
  api.get('/advice/pending', { headers: { 'x-admin-secret': adminSecret } })

export const approveAdvice = (id, adminSecret) =>
  api.post(`/advice/${id}/approve`, {}, { headers: { 'x-admin-secret': adminSecret } })

export const deleteAdvice = (id, adminSecret) =>
  api.delete(`/advice/${id}`, { headers: { 'x-admin-secret': adminSecret } })

export const getStats = (adminSecret) =>
  api.get('/admin/stats', { headers: { 'x-admin-secret': adminSecret } })

export const overthinkingAI = (problem) =>
  api.post('/ai/overthinking', { problem })

export const reframeThought = (negative_thought) =>
  api.post('/ai/reframe', { negative_thought })

export const breakDownGoal = (goal, timeframe) =>
  api.post('/ai/goals', { goal, timeframe })
