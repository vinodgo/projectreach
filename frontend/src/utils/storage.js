// All journal/reflection data is stored locally in the user's browser only.
// Nothing is sent to the server. Completely private.

const KEYS = {
  REFLECTIONS: 'mindspace_reflections',
  GRATITUDES: 'mindspace_gratitudes',
  GOALS: 'mindspace_goals',
}

// ── Reflections ──────────────────────────────────────────────────────────────

export const getReflections = () => {
  try {
    return JSON.parse(localStorage.getItem(KEYS.REFLECTIONS) || '[]')
  } catch {
    return []
  }
}

export const saveReflection = (prompt, response) => {
  const entries = getReflections()
  entries.unshift({ id: Date.now(), prompt, response, date: new Date().toISOString() })
  localStorage.setItem(KEYS.REFLECTIONS, JSON.stringify(entries.slice(0, 50)))
}

export const deleteReflection = (id) => {
  const entries = getReflections().filter((e) => e.id !== id)
  localStorage.setItem(KEYS.REFLECTIONS, JSON.stringify(entries))
}

// ── Gratitudes ───────────────────────────────────────────────────────────────

export const getGratitudes = () => {
  try {
    return JSON.parse(localStorage.getItem(KEYS.GRATITUDES) || '[]')
  } catch {
    return []
  }
}

export const saveGratitude = (text) => {
  const entries = getGratitudes()
  entries.unshift({ id: Date.now(), text, date: new Date().toISOString() })
  localStorage.setItem(KEYS.GRATITUDES, JSON.stringify(entries.slice(0, 100)))
}

export const deleteGratitude = (id) => {
  const entries = getGratitudes().filter((e) => e.id !== id)
  localStorage.setItem(KEYS.GRATITUDES, JSON.stringify(entries))
}

// ── Goals ────────────────────────────────────────────────────────────────────

export const getGoals = () => {
  try {
    return JSON.parse(localStorage.getItem(KEYS.GOALS) || '[]')
  } catch {
    return []
  }
}

export const saveGoal = (goal, breakdown, timeframe) => {
  const goals = getGoals()
  goals.unshift({ id: Date.now(), goal, breakdown, timeframe, date: new Date().toISOString() })
  localStorage.setItem(KEYS.GOALS, JSON.stringify(goals.slice(0, 20)))
}

export const deleteGoal = (id) => {
  const goals = getGoals().filter((g) => g.id !== id)
  localStorage.setItem(KEYS.GOALS, JSON.stringify(goals))
}
