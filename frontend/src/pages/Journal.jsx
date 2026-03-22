import { useState, useEffect } from 'react'
import { BookOpen, Heart, Plus, Trash2, Lock, Star, ChevronDown, ChevronUp } from 'lucide-react'
import PageWrapper from '../components/PageWrapper'
import {
  getReflections, saveReflection, deleteReflection,
  getGratitudes, saveGratitude, deleteGratitude,
} from '../utils/storage'

const reflectionPrompts = [
  "What's one thing that's been weighing on your mind lately? What would it feel like to let it go?",
  "Describe a moment this week when you felt genuinely proud of yourself.",
  "What's something you've been avoiding? What's the smallest step you could take toward it?",
  "How are you actually feeling right now — not how you think you should feel?",
  "What's one thing about yourself you wish others understood better?",
  "Write about a challenge you overcame. What did it teach you?",
  "Who in your life makes you feel most like yourself? Why?",
  "What does 'taking care of myself' mean to you right now?",
  "What's a belief about yourself you'd like to let go of?",
  "Finish this sentence: 'I would be happier if I stopped worrying about ___.'",
  "When do you feel most at peace? How can you bring more of that into your week?",
  "What's something kind you could do for yourself today?",
  "Describe the version of yourself you're working toward becoming.",
  "What would you tell a close friend who was going through exactly what you're experiencing?",
  "What are three things that are going well, even if they seem small?",
  "What does 'enough' look like for you? Are you giving yourself permission to be enough?",
]

const dailyQuotes = [
  { quote: "You don't have to earn rest. You are allowed to just exist.", author: "Unknown" },
  { quote: "The most important relationship you'll ever have is the one with yourself.", author: "Diane Von Furstenberg" },
  { quote: "You are allowed to be both a masterpiece and a work in progress simultaneously.", author: "Sophia Bush" },
  { quote: "Healing isn't linear. Some days you take two steps forward, some days one step back. Both count.", author: "Unknown" },
  { quote: "Be gentle with yourself. You are a child of the universe, no less than the trees and the stars.", author: "Max Ehrmann" },
  { quote: "You owe yourself the love you so freely give to other people.", author: "Unknown" },
  { quote: "It's okay not to be okay. Just don't give up.", author: "Unknown" },
]

function Tab({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      className="px-6 py-3 rounded-full font-semibold text-sm transition-all"
      style={{
        background: active ? 'linear-gradient(135deg, #9b87f5, #7c3aed)' : 'white',
        color: active ? 'white' : '#7c3aed',
        border: active ? 'none' : '2px solid #e9d5ff',
        cursor: 'pointer',
        fontFamily: 'inherit',
      }}
    >
      {children}
    </button>
  )
}

function JournalTab() {
  const [activePromptIdx, setActivePromptIdx] = useState(() => new Date().getDate() % reflectionPrompts.length)
  const [response, setResponse] = useState('')
  const [saved, setSaved] = useState(false)
  const [entries, setEntries] = useState(getReflections)
  const [expandedId, setExpandedId] = useState(null)

  const currentPrompt = reflectionPrompts[activePromptIdx]

  const randomPrompt = () => {
    setActivePromptIdx((i) => (i + 1) % reflectionPrompts.length)
    setResponse('')
    setSaved(false)
  }

  const handleSave = () => {
    if (!response.trim()) return
    saveReflection(currentPrompt, response.trim())
    setEntries(getReflections())
    setResponse('')
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  const handleDelete = (id) => {
    deleteReflection(id)
    setEntries(getReflections())
  }

  return (
    <div>
      {/* Privacy notice */}
      <div className="flex items-center gap-2 p-3 rounded-xl mb-6 text-sm"
           style={{ background: '#ecfdf5', color: '#065f46' }}>
        <Lock size={14} />
        <span>Your reflections are <strong>100% private</strong> — saved only on your device. We never see them.</span>
      </div>

      {/* Prompt card */}
      <div className="p-6 rounded-2xl mb-4" style={{ background: 'linear-gradient(135deg, #f0e7ff, #e0f2fe)' }}>
        <p className="text-xs font-semibold mb-2" style={{ color: '#7c3aed' }}>TODAY'S PROMPT</p>
        <p className="text-lg font-medium mb-4" style={{ color: '#1a1a2e' }}>{currentPrompt}</p>
        <button
          onClick={randomPrompt}
          className="text-sm font-medium px-4 py-2 rounded-full border transition-all"
          style={{ borderColor: '#9b87f5', color: '#7c3aed', background: 'white', cursor: 'pointer', fontFamily: 'inherit' }}
        >
          Try another prompt ✨
        </button>
      </div>

      {/* Text area */}
      <textarea
        className="textarea-journal"
        placeholder="Write freely here... there are no wrong answers."
        value={response}
        onChange={(e) => setResponse(e.target.value)}
        rows={6}
      />
      <div className="flex items-center justify-between mt-3">
        <span className="text-xs" style={{ color: '#9ca3af' }}>{response.length} characters</span>
        <button
          className="btn-primary"
          onClick={handleSave}
          disabled={!response.trim()}
        >
          Save Entry 💾
        </button>
      </div>
      {saved && (
        <p className="text-sm mt-2 text-center fade-in" style={{ color: '#10b981' }}>
          ✓ Saved to your private journal!
        </p>
      )}

      {/* Past entries */}
      {entries.length > 0 && (
        <div className="mt-10">
          <h3 className="font-bold text-lg mb-4" style={{ color: '#1a1a2e' }}>
            Your Past Reflections ({entries.length})
          </h3>
          <div className="space-y-3">
            {entries.map((entry) => (
              <div key={entry.id} className="p-5 rounded-2xl bg-white shadow-sm border border-gray-100">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <p className="text-xs mb-2" style={{ color: '#9ca3af' }}>
                      {new Date(entry.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                    </p>
                    <p className="text-sm italic mb-2" style={{ color: '#7c3aed' }}>"{entry.prompt}"</p>
                    {expandedId === entry.id ? (
                      <p className="text-sm" style={{ color: '#374151' }}>{entry.response}</p>
                    ) : (
                      <p className="text-sm" style={{ color: '#6b7280' }}>
                        {entry.response.slice(0, 100)}{entry.response.length > 100 ? '…' : ''}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <button
                      onClick={() => setExpandedId(expandedId === entry.id ? null : entry.id)}
                      className="p-2 rounded-full transition-all"
                      style={{ color: '#9ca3af', background: '#f9fafb', border: 'none', cursor: 'pointer' }}
                    >
                      {expandedId === entry.id ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                    </button>
                    <button
                      onClick={() => handleDelete(entry.id)}
                      className="p-2 rounded-full transition-all"
                      style={{ color: '#f87171', background: '#fef2f2', border: 'none', cursor: 'pointer' }}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function PositivityTab() {
  const [gratitude, setGratitude] = useState('')
  const [gratitudes, setGratitudes] = useState(getGratitudes)
  const [saved, setSaved] = useState(false)
  const todayQuote = dailyQuotes[new Date().getDate() % dailyQuotes.length]

  const handleSave = () => {
    if (!gratitude.trim()) return
    saveGratitude(gratitude.trim())
    setGratitudes(getGratitudes())
    setGratitude('')
    setSaved(true)
    setTimeout(() => setSaved(false), 3000)
  }

  return (
    <div>
      {/* Daily quote */}
      <div className="p-8 rounded-3xl text-center mb-8"
           style={{ background: 'linear-gradient(135deg, #fef9f0, #fef2f2)' }}>
        <Star size={28} className="mx-auto mb-3" style={{ color: '#f59e0b' }} fill="#f59e0b" />
        <p className="text-xl font-medium italic mb-3" style={{ color: '#92400e' }}>
          "{todayQuote.quote}"
        </p>
        <p className="text-sm" style={{ color: '#d97706' }}>— {todayQuote.author}</p>
      </div>

      {/* Gratitude input */}
      <div className="p-6 rounded-2xl mb-6"
           style={{ background: 'linear-gradient(135deg, #ecfdf5, #d1fae5)' }}>
        <h3 className="font-bold text-lg mb-2" style={{ color: '#065f46' }}>
          What are you grateful for today?
        </h3>
        <p className="text-sm mb-4" style={{ color: '#6b7280' }}>
          Research shows that writing 3 gratitudes a day can significantly improve your mood over time. Give it a try!
        </p>
        <input
          className="input-field mb-3"
          placeholder="I'm grateful for..."
          value={gratitude}
          onChange={(e) => setGratitude(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSave()}
        />
        <button
          className="btn-primary"
          onClick={handleSave}
          disabled={!gratitude.trim()}
          style={{ background: 'linear-gradient(135deg, #6ee7b7, #059669)' }}
        >
          <Plus size={16} /> Add Gratitude
        </button>
        {saved && (
          <p className="text-sm mt-2 fade-in" style={{ color: '#065f46' }}>✓ Added!</p>
        )}
      </div>

      {/* Gratitude list */}
      {gratitudes.length > 0 ? (
        <div>
          <h3 className="font-bold mb-4" style={{ color: '#1a1a2e' }}>
            Your Gratitudes ({gratitudes.length}) 💚
          </h3>
          <div className="space-y-2">
            {gratitudes.map((g) => (
              <div key={g.id} className="flex items-center gap-3 p-4 rounded-xl bg-white shadow-sm border border-gray-100">
                <Heart size={14} fill="#10b981" style={{ color: '#10b981', flexShrink: 0 }} />
                <p className="flex-1 text-sm" style={{ color: '#374151' }}>{g.text}</p>
                <span className="text-xs" style={{ color: '#9ca3af' }}>
                  {new Date(g.date).toLocaleDateString()}
                </span>
                <button
                  onClick={() => { deleteGratitude(g.id); setGratitudes(getGratitudes()) }}
                  className="p-1 rounded-full"
                  style={{ color: '#d1d5db', background: 'none', border: 'none', cursor: 'pointer' }}
                >
                  <Trash2 size={12} />
                </button>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center py-10" style={{ color: '#9ca3af' }}>
          <Heart size={40} className="mx-auto mb-3" style={{ opacity: 0.3 }} />
          <p>Your gratitude journal is empty. Start by adding something today!</p>
        </div>
      )}
    </div>
  )
}

export default function Journal() {
  const [tab, setTab] = useState('reflect')

  useEffect(() => {
    if (window.location.hash === '#positivity') setTab('positivity')
  }, [])

  return (
    <PageWrapper pageName="journal">
      {/* Hero */}
      <section className="gradient-hero px-6 py-16 text-center">
        <div className="max-w-2xl mx-auto">
          <div className="w-16 h-16 rounded-full gradient-lavender flex items-center justify-center mx-auto mb-4">
            <BookOpen size={28} color="white" />
          </div>
          <h1 className="text-4xl font-extrabold mb-3" style={{ color: '#1a1a2e' }}>Your Private Journal</h1>
          <p style={{ color: '#555' }}>
            A space to reflect and express yourself. Everything here stays on your device — completely private.
          </p>
        </div>
      </section>

      <div className="max-w-2xl mx-auto px-6 py-10">
        {/* Tabs */}
        <div className="flex gap-3 mb-8">
          <Tab active={tab === 'reflect'} onClick={() => setTab('reflect')}>
            <span className="flex items-center gap-2"><BookOpen size={14} /> Self-Reflection</span>
          </Tab>
          <Tab active={tab === 'positivity'} onClick={() => setTab('positivity')}>
            <span className="flex items-center gap-2"><Heart size={14} /> Positivity Corner</span>
          </Tab>
        </div>

        {tab === 'reflect' ? <JournalTab /> : <PositivityTab />}
      </div>
    </PageWrapper>
  )
}
