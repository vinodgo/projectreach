import { useState, useEffect, useRef } from 'react'
import { Wind, Brain, Target, Lightbulb, Trash2, ChevronDown, ChevronUp, Lock } from 'lucide-react'
import PageWrapper from '../components/PageWrapper'
import AIResponse from '../components/AIResponse'
import { overthinkingAI, reframeThought, breakDownGoal } from '../utils/api'
import { getGoals, saveGoal, deleteGoal } from '../utils/storage'
import { trackTool } from '../utils/api'

// ── Breathing Tool ────────────────────────────────────────────────────────────

const breathingPatterns = {
  calm: {
    label: 'Calm Down',
    description: 'Activates your parasympathetic nervous system to reduce anxiety',
    inhale: 4, hold1: 4, exhale: 6, hold2: 2,
    color: '#3b82f6',
    bg: '#eff6ff',
    emoji: '🌊',
  },
  energize: {
    label: 'Energize',
    description: 'Increases alertness and focus before something important',
    inhale: 6, hold1: 0, exhale: 2, hold2: 0,
    color: '#f59e0b',
    bg: '#fffbeb',
    emoji: '⚡',
  },
  sleep: {
    label: '4-7-8 Sleep',
    description: 'The famous sleep-inducing technique by Dr. Andrew Weil',
    inhale: 4, hold1: 7, exhale: 8, hold2: 0,
    color: '#8b5cf6',
    bg: '#f5f3ff',
    emoji: '🌙',
  },
  box: {
    label: 'Box Breathing',
    description: 'Used by Navy SEALs to stay calm under pressure',
    inhale: 4, hold1: 4, exhale: 4, hold2: 4,
    color: '#10b981',
    bg: '#ecfdf5',
    emoji: '📦',
  },
}

function BreathingTool() {
  const [pattern, setPattern] = useState('calm')
  const [running, setRunning] = useState(false)
  const [phase, setPhase] = useState('inhale')
  const [count, setCount] = useState(0)
  const [scale, setScale] = useState(1)
  const intervalRef = useRef(null)
  const p = breathingPatterns[pattern]

  const phases = [
    { key: 'inhale', label: 'Inhale', duration: p.inhale, targetScale: 1.4 },
    ...(p.hold1 > 0 ? [{ key: 'hold1', label: 'Hold', duration: p.hold1, targetScale: 1.4 }] : []),
    { key: 'exhale', label: 'Exhale', duration: p.exhale, targetScale: 1 },
    ...(p.hold2 > 0 ? [{ key: 'hold2', label: 'Hold', duration: p.hold2, targetScale: 1 }] : []),
  ]

  const phaseIdx = useRef(0)
  const secondRef = useRef(0)

  useEffect(() => {
    if (!running) {
      clearInterval(intervalRef.current)
      setPhase('inhale')
      setCount(phases[0].duration)
      setScale(1)
      phaseIdx.current = 0
      secondRef.current = 0
      return
    }

    trackTool('breathing')
    const currentPhase = phases[phaseIdx.current]
    setPhase(currentPhase.key)
    setCount(currentPhase.duration)
    setScale(currentPhase.targetScale)

    intervalRef.current = setInterval(() => {
      secondRef.current += 1
      const cp = phases[phaseIdx.current]
      const remaining = cp.duration - secondRef.current
      setCount(remaining)

      if (remaining <= 0) {
        phaseIdx.current = (phaseIdx.current + 1) % phases.length
        secondRef.current = 0
        const nextPhase = phases[phaseIdx.current]
        setPhase(nextPhase.key)
        setCount(nextPhase.duration)
        setScale(nextPhase.targetScale)
      }
    }, 1000)

    return () => clearInterval(intervalRef.current)
  }, [running, pattern])

  const phaseLabels = { inhale: 'Inhale...', hold1: 'Hold...', exhale: 'Exhale...', hold2: 'Hold...' }

  return (
    <div className="p-6 rounded-3xl" style={{ background: p.bg }}>
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold mb-1" style={{ color: '#1a1a2e' }}>
          {p.emoji} {p.label}
        </h3>
        <p className="text-sm" style={{ color: '#6b7280' }}>{p.description}</p>
      </div>

      {/* Pattern selector */}
      <div className="flex flex-wrap gap-2 justify-center mb-8">
        {Object.entries(breathingPatterns).map(([key, bp]) => (
          <button
            key={key}
            onClick={() => { setPattern(key); setRunning(false) }}
            className="px-4 py-2 rounded-full text-sm font-medium transition-all"
            style={{
              background: pattern === key ? bp.color : 'white',
              color: pattern === key ? 'white' : '#555',
              border: `2px solid ${bp.color}`,
              cursor: 'pointer',
              fontFamily: 'inherit',
            }}
          >
            {bp.emoji} {bp.label}
          </button>
        ))}
      </div>

      {/* Breathing circle */}
      <div className="flex flex-col items-center mb-8">
        <div
          className="w-44 h-44 rounded-full flex flex-col items-center justify-center shadow-lg mb-4"
          style={{
            background: `radial-gradient(circle, ${p.color}40, ${p.color}20)`,
            border: `3px solid ${p.color}60`,
            transform: running ? `scale(${scale})` : 'scale(1)',
            transition: 'transform 1s ease-in-out',
          }}
        >
          {running ? (
            <>
              <p className="text-2xl font-bold" style={{ color: p.color }}>{count}</p>
              <p className="text-sm font-medium" style={{ color: p.color }}>{phaseLabels[phase]}</p>
            </>
          ) : (
            <p className="text-4xl">{p.emoji}</p>
          )}
        </div>

        <button
          onClick={() => setRunning(!running)}
          className="btn-primary"
          style={{ background: `linear-gradient(135deg, ${p.color}, ${p.color}cc)` }}
        >
          {running ? 'Stop' : 'Start Breathing'}
        </button>
      </div>

      <p className="text-center text-xs" style={{ color: '#9ca3af' }}>
        Pattern: {p.inhale}s inhale{p.hold1 ? ` → ${p.hold1}s hold` : ''} → {p.exhale}s exhale{p.hold2 ? ` → ${p.hold2}s hold` : ''}
      </p>
    </div>
  )
}

// ── Overthinking Tool ─────────────────────────────────────────────────────────

function OverthinkingTool() {
  const [phase, setPhase] = useState('write') // write | timer | result
  const [problem, setProblem] = useState('')
  const [timeLeft, setTimeLeft] = useState(120)
  const [aiResponse, setAiResponse] = useState('')
  const [loading, setLoading] = useState(false)
  const timerRef = useRef(null)

  const startTimer = () => {
    if (!problem.trim()) return
    setPhase('timer')
    setTimeLeft(120)
    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timerRef.current)
          handleGetHelp()
          return 0
        }
        return t - 1
      })
    }, 1000)
  }

  const handleGetHelp = async () => {
    setPhase('result')
    setLoading(true)
    try {
      const res = await overthinkingAI(problem)
      setAiResponse(res.data.response)
    } catch {
      setAiResponse("Sorry, I couldn't connect to the AI right now. But here's something to remember: you've gotten through every difficult moment so far — this one too. Try writing down three things you can control right now.")
    }
    setLoading(false)
  }

  const reset = () => {
    clearInterval(timerRef.current)
    setPhase('write')
    setProblem('')
    setAiResponse('')
    setTimeLeft(120)
  }

  const mins = Math.floor(timeLeft / 60)
  const secs = String(timeLeft % 60).padStart(2, '0')

  return (
    <div className="p-6 rounded-3xl" style={{ background: '#ecfdf5' }}>
      <div className="flex items-center gap-2 p-3 rounded-xl mb-4 text-sm"
           style={{ background: '#d1fae5', color: '#065f46' }}>
        <Lock size={14} />
        <span>Your input is <strong>not stored</strong> — it's only used to generate a response, then discarded.</span>
      </div>

      {phase === 'write' && (
        <div className="fade-in">
          <h3 className="text-xl font-bold mb-2" style={{ color: '#1a1a2e' }}>What are you overthinking?</h3>
          <p className="text-sm mb-4" style={{ color: '#6b7280' }}>
            Get it all out. You'll have <strong>2 minutes</strong> to write, then we'll shift from the problem to solutions.
          </p>
          <textarea
            className="textarea-journal"
            placeholder="Write everything that's on your mind — no filter needed..."
            value={problem}
            onChange={(e) => setProblem(e.target.value)}
            rows={5}
          />
          <div className="mt-4 text-center">
            <button
              className="btn-primary"
              onClick={startTimer}
              disabled={!problem.trim()}
              style={{ background: 'linear-gradient(135deg, #6ee7b7, #059669)' }}
            >
              Start 2-Minute Write →
            </button>
          </div>
        </div>
      )}

      {phase === 'timer' && (
        <div className="fade-in text-center">
          <p className="text-sm mb-4" style={{ color: '#6b7280' }}>Keep writing! You have time left to get everything out.</p>
          <div className="text-6xl font-bold mb-4" style={{ color: '#059669' }}>
            {mins}:{secs}
          </div>
          <div className="w-full h-2 rounded-full mb-6" style={{ background: '#a7f3d0' }}>
            <div
              className="h-2 rounded-full transition-all"
              style={{ width: `${(timeLeft / 120) * 100}%`, background: '#059669' }}
            />
          </div>
          <textarea
            className="textarea-journal"
            value={problem}
            onChange={(e) => setProblem(e.target.value)}
            rows={5}
            placeholder="Keep writing..."
          />
          <button
            className="btn-primary mt-4"
            onClick={handleGetHelp}
            style={{ background: 'linear-gradient(135deg, #6ee7b7, #059669)' }}
          >
            I'm ready for solutions →
          </button>
        </div>
      )}

      {phase === 'result' && (
        <div className="fade-in">
          <div className="p-4 rounded-2xl mb-4" style={{ background: 'rgba(255,255,255,0.7)' }}>
            <p className="text-xs font-semibold mb-1" style={{ color: '#059669' }}>YOU WROTE:</p>
            <p className="text-sm" style={{ color: '#374151' }}>{problem}</p>
          </div>
          {loading ? (
            <div className="text-center py-8">
              <div className="inline-block w-8 h-8 border-4 border-t-transparent rounded-full animate-spin mb-3"
                   style={{ borderColor: '#059669', borderTopColor: 'transparent' }} />
              <p className="text-sm" style={{ color: '#059669' }}>Generating solutions and affirmations...</p>
            </div>
          ) : (
            <AIResponse text={aiResponse} />
          )}
          <div className="mt-6 text-center">
            <button onClick={reset} className="btn-secondary" style={{ borderColor: '#059669', color: '#059669' }}>
              Try Again
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

// ── Goal Setting Tool ─────────────────────────────────────────────────────────

function GoalTool() {
  const [goal, setGoal] = useState('')
  const [timeframe, setTimeframe] = useState('')
  const [aiResponse, setAiResponse] = useState('')
  const [loading, setLoading] = useState(false)
  const [savedGoals, setSavedGoals] = useState(getGoals)
  const [expandedId, setExpandedId] = useState(null)

  const handleSubmit = async () => {
    if (!goal.trim()) return
    setLoading(true)
    setAiResponse('')
    try {
      const res = await breakDownGoal(goal, timeframe)
      setAiResponse(res.data.response)
      saveGoal(goal, res.data.response, timeframe)
      setSavedGoals(getGoals())
    } catch {
      setAiResponse("Couldn't connect to AI right now. Here's a tip: break your goal into 5 weekly milestones, starting with something you can do today in 10 minutes.")
    }
    setLoading(false)
  }

  return (
    <div className="p-6 rounded-3xl" style={{ background: '#fffbeb' }}>
      <div className="flex items-center gap-2 p-3 rounded-xl mb-4 text-sm"
           style={{ background: '#fef3c7', color: '#92400e' }}>
        <Lock size={14} />
        <span>Your goals are <strong>saved privately</strong> on your device only.</span>
      </div>

      <h3 className="text-xl font-bold mb-2" style={{ color: '#1a1a2e' }}>What's your goal?</h3>
      <p className="text-sm mb-4" style={{ color: '#6b7280' }}>
        Tell me something you want to achieve and we'll break it into real, weekly milestones.
      </p>

      <input
        className="input-field mb-3"
        placeholder="e.g., Improve my GPA, learn to drive, start working out regularly..."
        value={goal}
        onChange={(e) => setGoal(e.target.value)}
      />
      <input
        className="input-field mb-4"
        placeholder="Timeframe (optional) — e.g., 'this semester', 'in 3 months'"
        value={timeframe}
        onChange={(e) => setTimeframe(e.target.value)}
      />
      <button
        className="btn-primary w-full justify-center"
        onClick={handleSubmit}
        disabled={!goal.trim() || loading}
        style={{ background: 'linear-gradient(135deg, #fbbf24, #d97706)' }}
      >
        {loading ? 'Breaking it down...' : 'Break Down My Goal ✨'}
      </button>

      {loading && (
        <div className="text-center py-6">
          <div className="inline-block w-6 h-6 border-4 border-t-transparent rounded-full animate-spin"
               style={{ borderColor: '#d97706', borderTopColor: 'transparent' }} />
        </div>
      )}

      {aiResponse && <AIResponse text={aiResponse} />}

      {/* Saved goals */}
      {savedGoals.length > 0 && (
        <div className="mt-8">
          <h4 className="font-bold mb-4" style={{ color: '#1a1a2e' }}>Your Saved Goals ({savedGoals.length})</h4>
          <div className="space-y-3">
            {savedGoals.map((g) => (
              <div key={g.id} className="p-4 rounded-2xl bg-white shadow-sm border border-yellow-100">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <p className="font-semibold text-sm mb-1" style={{ color: '#92400e' }}>{g.goal}</p>
                    {g.timeframe && (
                      <p className="text-xs mb-1" style={{ color: '#9ca3af' }}>⏱ {g.timeframe}</p>
                    )}
                    <p className="text-xs" style={{ color: '#9ca3af' }}>
                      {new Date(g.date).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setExpandedId(expandedId === g.id ? null : g.id)}
                      className="p-2 rounded-full"
                      style={{ background: '#fef3c7', border: 'none', cursor: 'pointer', color: '#d97706' }}
                    >
                      {expandedId === g.id ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                    </button>
                    <button
                      onClick={() => { deleteGoal(g.id); setSavedGoals(getGoals()) }}
                      className="p-2 rounded-full"
                      style={{ background: '#fef2f2', border: 'none', cursor: 'pointer', color: '#f87171' }}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
                {expandedId === g.id && (
                  <div className="mt-3 pt-3 border-t border-yellow-100 fade-in">
                    <AIResponse text={g.breakdown} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

// ── CBT Reframing Tool ────────────────────────────────────────────────────────

function CBTTool() {
  const [thought, setThought] = useState('')
  const [aiResponse, setAiResponse] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async () => {
    if (!thought.trim()) return
    setLoading(true)
    setAiResponse('')
    try {
      const res = await reframeThought(thought)
      setAiResponse(res.data.response)
    } catch {
      setAiResponse("I couldn't connect right now. But here's a CBT question to try yourself: 'What evidence do I have that this thought is 100% true? What would I tell a friend thinking this same thing?'")
    }
    setLoading(false)
  }

  const examples = [
    "I'm so stupid — I failed that test",
    "Nobody actually likes me, they just pretend to",
    "I'll never be good enough no matter what I do",
    "Everyone is doing better than me",
  ]

  return (
    <div className="p-6 rounded-3xl" style={{ background: '#f5f3ff' }}>
      <div className="flex items-center gap-2 p-3 rounded-xl mb-4 text-sm"
           style={{ background: '#ede9fe', color: '#4c1d95' }}>
        <Lock size={14} />
        <span>Your thoughts are <strong>never stored</strong>. They're only used to generate a response.</span>
      </div>

      <h3 className="text-xl font-bold mb-2" style={{ color: '#1a1a2e' }}>What's the negative thought?</h3>
      <p className="text-sm mb-2" style={{ color: '#6b7280' }}>
        Based on <strong>Cognitive Behavioral Therapy (CBT)</strong> — a proven technique used by therapists worldwide.
        Type any negative thought and we'll help you see it more clearly.
      </p>

      {/* Examples */}
      <div className="flex flex-wrap gap-2 mb-4">
        {examples.map((ex) => (
          <button
            key={ex}
            onClick={() => setThought(ex)}
            className="px-3 py-1 text-xs rounded-full border transition-all"
            style={{ borderColor: '#c4b5fd', color: '#7c3aed', background: 'white', cursor: 'pointer', fontFamily: 'inherit' }}
          >
            {ex}
          </button>
        ))}
      </div>

      <textarea
        className="textarea-journal"
        placeholder="Type any negative thought here..."
        value={thought}
        onChange={(e) => setThought(e.target.value)}
        rows={3}
        style={{ borderColor: '#c4b5fd' }}
      />
      <div className="mt-4 text-center">
        <button
          className="btn-primary"
          onClick={handleSubmit}
          disabled={!thought.trim() || loading}
          style={{ background: 'linear-gradient(135deg, #a78bfa, #7c3aed)' }}
        >
          {loading ? 'Reframing...' : 'Reframe This Thought 🧠'}
        </button>
      </div>

      {loading && (
        <div className="text-center py-6">
          <div className="inline-block w-6 h-6 border-4 border-t-transparent rounded-full animate-spin"
               style={{ borderColor: '#7c3aed', borderTopColor: 'transparent' }} />
          <p className="text-sm mt-2" style={{ color: '#7c3aed' }}>Applying CBT framework...</p>
        </div>
      )}

      {aiResponse && <AIResponse text={aiResponse} />}

      {/* CBT info */}
      <div className="mt-6 p-4 rounded-2xl" style={{ background: 'rgba(255,255,255,0.6)' }}>
        <p className="text-xs font-semibold mb-2" style={{ color: '#7c3aed' }}>WHAT IS CBT?</p>
        <p className="text-xs" style={{ color: '#6b7280' }}>
          Cognitive Behavioral Therapy is one of the most researched and effective forms of psychotherapy.
          It works by identifying distorted thinking patterns and replacing them with more balanced, realistic ones.
          It's used to treat anxiety, depression, PTSD, and more.
        </p>
      </div>
    </div>
  )
}

// ── Main Tools Page ───────────────────────────────────────────────────────────

const tools = [
  { id: 'breathe', icon: <Wind size={20} />, label: 'Mental Reset', color: '#3b82f6', component: <BreathingTool /> },
  { id: 'overthinking', icon: <Brain size={20} />, label: 'Overthinking Tool', color: '#10b981', component: <OverthinkingTool /> },
  { id: 'goals', icon: <Target size={20} />, label: 'Goal Setter', color: '#f59e0b', component: <GoalTool /> },
  { id: 'reframe', icon: <Lightbulb size={20} />, label: 'Thought Reframer', color: '#8b5cf6', component: <CBTTool /> },
]

export default function Tools() {
  const [activeTool, setActiveTool] = useState('breathe')

  useEffect(() => {
    const hash = window.location.hash.replace('#', '')
    if (hash && tools.find((t) => t.id === hash)) setActiveTool(hash)
  }, [])

  const current = tools.find((t) => t.id === activeTool)

  return (
    <PageWrapper pageName="tools">
      {/* Hero */}
      <section className="gradient-hero px-6 py-16 text-center">
        <div className="max-w-2xl mx-auto">
          <p className="text-4xl mb-4">🧘</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4" style={{ color: '#1a1a2e' }}>
            Wellness Tools
          </h1>
          <p style={{ color: '#555' }}>
            Practical, AI-powered tools for managing your mental state — built for students, available anytime.
          </p>
        </div>
      </section>

      <div className="max-w-2xl mx-auto px-6 py-10">
        {/* Tool selector */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
          {tools.map((tool) => (
            <button
              key={tool.id}
              onClick={() => setActiveTool(tool.id)}
              className="p-4 rounded-2xl flex flex-col items-center gap-2 transition-all text-sm font-semibold"
              style={{
                background: activeTool === tool.id ? tool.color : 'white',
                color: activeTool === tool.id ? 'white' : '#555',
                border: `2px solid ${activeTool === tool.id ? tool.color : '#e5e7eb'}`,
                cursor: 'pointer',
                fontFamily: 'inherit',
                boxShadow: activeTool === tool.id ? `0 4px 16px ${tool.color}40` : 'none',
              }}
            >
              {tool.icon}
              {tool.label}
            </button>
          ))}
        </div>

        {/* Active tool */}
        <div key={activeTool} className="fade-in">
          {current.component}
        </div>
      </div>
    </PageWrapper>
  )
}
