import { useState, useEffect } from 'react'
import { Heart, Send, Clock, CheckCircle } from 'lucide-react'
import PageWrapper from '../components/PageWrapper'
import { submitAdvice, getApprovedAdvice } from '../utils/api'

const placeholderAdvice = [
  "You are not your worst day. You are every day you kept going.",
  "Ask for help before you're drowning. It's okay to need a life jacket while the water's calm.",
  "Your mental health is more important than your GPA. Always.",
  "The friendships that survive your worst moments are the ones worth keeping.",
  "It's okay to have a bad day without it meaning you're having a bad life.",
  "Compare yourself to who you were yesterday, not to who someone else is today.",
  "Being kind to yourself is not weakness. It's the foundation of everything.",
]

function AdviceCard({ text, date, color }) {
  const colors = ['#f0e7ff', '#eff6ff', '#ecfdf5', '#fffbeb', '#fdf2f8', '#fef2f2']
  const cardColor = color || colors[Math.floor(Math.random() * colors.length)]

  return (
    <div className="card-hover p-6 rounded-2xl break-inside-avoid mb-4"
         style={{ background: cardColor }}>
      <p className="text-sm leading-relaxed mb-3" style={{ color: '#374151' }}>"{text}"</p>
      {date && (
        <p className="text-xs flex items-center gap-1" style={{ color: '#9ca3af' }}>
          <Clock size={11} />
          {new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
        </p>
      )}
    </div>
  )
}

export default function AdviceWall() {
  const [advice, setAdvice] = useState([])
  const [loading, setLoading] = useState(true)
  const [input, setInput] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')
  const [charCount, setCharCount] = useState(0)

  useEffect(() => {
    loadAdvice()
  }, [])

  const loadAdvice = async () => {
    try {
      const res = await getApprovedAdvice()
      setAdvice(res.data)
    } catch {
      // Show placeholder content if backend isn't up
      setAdvice(placeholderAdvice.map((text, i) => ({
        id: i,
        content: text,
        created_at: new Date().toISOString(),
      })))
    }
    setLoading(false)
  }

  const handleChange = (e) => {
    setInput(e.target.value)
    setCharCount(e.target.value.length)
    setError('')
  }

  const handleSubmit = async () => {
    if (!input.trim()) return
    if (input.length < 10) {
      setError('Please write a bit more — at least 10 characters.')
      return
    }
    if (input.length > 500) {
      setError('Please keep it under 500 characters.')
      return
    }

    setSubmitting(true)
    try {
      await submitAdvice(input.trim())
      setSubmitted(true)
      setInput('')
      setCharCount(0)
    } catch (err) {
      setError(err.response?.data?.detail || 'Something went wrong. Try again.')
    }
    setSubmitting(false)
  }

  const bgColors = ['#f0e7ff', '#eff6ff', '#ecfdf5', '#fffbeb', '#fdf2f8', '#fef2f2', '#ecfeff']

  return (
    <PageWrapper pageName="advice-wall">
      {/* Hero */}
      <section className="gradient-hero px-6 py-16 text-center">
        <div className="max-w-2xl mx-auto">
          <p className="text-4xl mb-4">💌</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4" style={{ color: '#1a1a2e' }}>
            Advice Wall
          </h1>
          <p className="text-lg" style={{ color: '#555' }}>
            Anonymous wisdom from your fellow students. Words of encouragement, things you wish someone had told you,
            lessons learned the hard way.
          </p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Submit section */}
        <div className="p-8 rounded-3xl mb-12" style={{ background: 'linear-gradient(135deg, #f0e7ff, #e0f2fe)' }}>
          {submitted ? (
            <div className="text-center py-4 fade-in">
              <CheckCircle size={40} className="mx-auto mb-3" style={{ color: '#10b981' }} />
              <h3 className="text-xl font-bold mb-2" style={{ color: '#065f46' }}>Submitted!</h3>
              <p className="text-sm mb-4" style={{ color: '#6b7280' }}>
                Your advice is under review and will appear on the wall once approved.
                Thank you for contributing to our community 💚
              </p>
              <button
                className="btn-secondary"
                onClick={() => setSubmitted(false)}
              >
                Submit another
              </button>
            </div>
          ) : (
            <div>
              <h2 className="text-2xl font-bold mb-2" style={{ color: '#4c1d95' }}>
                Share Your Wisdom
              </h2>
              <p className="text-sm mb-5" style={{ color: '#6b7280' }}>
                Completely anonymous. Share advice you've found helpful, something you wish someone had told you,
                or a truth that's helped you through hard times.
                <br />
                <span className="font-medium" style={{ color: '#7c3aed' }}>
                  All submissions are reviewed before appearing on the wall.
                </span>
              </p>

              <textarea
                className="textarea-journal mb-2"
                placeholder="Write your advice here... (e.g., 'You don't have to be okay all the time, and that's okay.')"
                value={input}
                onChange={handleChange}
                rows={4}
                style={{ borderColor: '#c4b5fd' }}
              />

              <div className="flex items-center justify-between mb-4">
                <span className="text-xs" style={{ color: charCount > 450 ? '#f87171' : '#9ca3af' }}>
                  {charCount}/500 characters
                </span>
                {error && <span className="text-xs" style={{ color: '#dc2626' }}>{error}</span>}
              </div>

              <button
                className="btn-primary"
                onClick={handleSubmit}
                disabled={!input.trim() || submitting}
              >
                <Send size={15} />
                {submitting ? 'Submitting...' : 'Submit Anonymously'}
              </button>
            </div>
          )}
        </div>

        {/* Community guidelines */}
        <div className="p-4 rounded-2xl mb-8 text-sm"
             style={{ background: '#fef9f0', border: '1px solid #fde68a' }}>
          <p className="font-semibold mb-2" style={{ color: '#92400e' }}>Community Guidelines</p>
          <ul className="space-y-1" style={{ color: '#6b7280' }}>
            <li>✓ Keep it encouraging, constructive, and genuine</li>
            <li>✓ No identifying information about yourself or others</li>
            <li>✓ No negative, hurtful, or dismissive content</li>
            <li>✓ Posts are reviewed by our team before being published</li>
          </ul>
        </div>

        {/* Wall */}
        <h2 className="section-title mb-6">From Our Community</h2>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block w-8 h-8 border-4 border-t-transparent rounded-full animate-spin"
                 style={{ borderColor: '#9b87f5', borderTopColor: 'transparent' }} />
            <p className="mt-3 text-sm" style={{ color: '#9ca3af' }}>Loading...</p>
          </div>
        ) : advice.length === 0 ? (
          <div className="text-center py-12" style={{ color: '#9ca3af' }}>
            <Heart size={48} className="mx-auto mb-4" style={{ opacity: 0.3 }} />
            <p>No approved posts yet. Be the first to share some wisdom!</p>
          </div>
        ) : (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4">
            {advice.map((post, i) => (
              <AdviceCard
                key={post.id}
                text={post.content}
                date={post.created_at}
                color={bgColors[i % bgColors.length]}
              />
            ))}
          </div>
        )}
      </div>
    </PageWrapper>
  )
}
