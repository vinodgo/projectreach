import { Link } from 'react-router-dom'
import { Heart, BookOpen, Sparkles, Users, ArrowRight, Wind, Target, Lightbulb } from 'lucide-react'
import PageWrapper from '../components/PageWrapper'

const features = [
  {
    icon: <BookOpen size={24} />,
    title: 'Self-Reflection Journal',
    desc: 'Guided prompts to help you process your thoughts. 100% private — stored only on your device.',
    to: '/journal',
    color: '#9b87f5',
    bg: '#f0e7ff',
  },
  {
    icon: <Heart size={24} />,
    title: 'Positivity Corner',
    desc: 'Daily quotes and a gratitude space to remind you of what matters.',
    to: '/journal#positivity',
    color: '#f87171',
    bg: '#fef2f2',
  },
  {
    icon: <Wind size={24} />,
    title: 'Mental Reset',
    desc: 'Breathing animations and calming tools to ground you in moments of stress.',
    to: '/tools#breathe',
    color: '#3b82f6',
    bg: '#eff6ff',
  },
  {
    icon: <Sparkles size={24} />,
    title: 'Overthinking Tool',
    desc: 'Write out your problems, get AI-powered solutions and affirmations.',
    to: '/tools#overthinking',
    color: '#10b981',
    bg: '#ecfdf5',
  },
  {
    icon: <Target size={24} />,
    title: 'Goal Setter',
    desc: 'Turn big dreams into achievable weekly milestones with AI guidance.',
    to: '/tools#goals',
    color: '#f59e0b',
    bg: '#fffbeb',
  },
  {
    icon: <Lightbulb size={24} />,
    title: 'Thought Reframer',
    desc: 'CBT-based tool to transform negative thoughts into balanced perspectives.',
    to: '/tools#reframe',
    color: '#8b5cf6',
    bg: '#f5f3ff',
  },
  {
    icon: <Users size={24} />,
    title: 'Student Health Guide',
    desc: 'Real tips for school stress, exam anxiety, burnout, and more.',
    to: '/student-health',
    color: '#06b6d4',
    bg: '#ecfeff',
  },
  {
    icon: <Heart size={24} fill="currentColor" />,
    title: 'Advice Wall',
    desc: 'Anonymous community wisdom. Submit encouragement, read what others share.',
    to: '/advice-wall',
    color: '#ec4899',
    bg: '#fdf2f8',
  },
]

const dailyQuotes = [
  "You don't have to be positive all the time. It's perfectly okay to feel sad, angry, or overwhelmed.",
  "Small steps forward are still steps forward.",
  "You are not your grades. You are not your productivity. You are enough.",
  "Rest is not a reward. It's a requirement.",
  "Asking for help is one of the bravest things you can do.",
]

export default function Home() {
  const quote = dailyQuotes[new Date().getDate() % dailyQuotes.length]

  return (
    <PageWrapper pageName="home">
      {/* Hero */}
      <section className="gradient-hero px-6 py-20 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6"
               style={{ background: 'rgba(155,135,245,0.2)', color: '#7c3aed' }}>
            <Heart size={14} fill="#7c3aed" />
            Mental Health Advocacy Club
          </div>
          <h1 className="text-5xl sm:text-6xl font-extrabold mb-6" style={{ color: '#1a1a2e' }}>
            Your Mind
            <span className="block" style={{
              background: 'linear-gradient(135deg, #9b87f5, #3b82f6)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              Matters Here
            </span>
          </h1>
          <p className="text-lg mb-10 max-w-xl mx-auto" style={{ color: '#555' }}>
            A safe, judgment-free space for students to find support, reflect, and grow.
            Everything here was built with your wellbeing in mind.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/resources" className="btn-primary">
              Find Help Now <ArrowRight size={16} />
            </Link>
            <Link to="/tools" className="btn-secondary">
              Explore Tools
            </Link>
          </div>
        </div>
      </section>

      {/* Daily quote */}
      <section className="py-10 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="p-6 rounded-3xl" style={{ background: 'linear-gradient(135deg, #f0e7ff, #e0f2fe)' }}>
            <p className="text-lg font-medium italic" style={{ color: '#4c1d95' }}>"{quote}"</p>
            <p className="text-sm mt-2" style={{ color: '#7c3aed' }}>Today's reminder for you</p>
          </div>
        </div>
      </section>

      {/* Features grid */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="section-title text-center mb-4">What's inside MindSpace</h2>
          <p className="text-center mb-12" style={{ color: '#6b7280' }}>
            Tools and resources built specifically for student mental health
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f) => (
              <Link
                key={f.title}
                to={f.to}
                className="card-hover p-6 rounded-2xl block"
                style={{ background: f.bg, textDecoration: 'none' }}
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                     style={{ background: f.color, color: 'white' }}>
                  {f.icon}
                </div>
                <h3 className="font-bold mb-2" style={{ color: '#1a1a2e' }}>{f.title}</h3>
                <p className="text-sm" style={{ color: '#6b7280' }}>{f.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Crisis banner */}
      <section className="py-8 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="p-6 rounded-3xl text-center" style={{ background: '#fef2f2', border: '2px solid #fca5a5' }}>
            <p className="font-bold text-lg mb-2" style={{ color: '#dc2626' }}>Need immediate help?</p>
            <p className="text-sm mb-4" style={{ color: '#6b7280' }}>
              If you or someone you know is in crisis, please reach out right away.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a href="tel:988" className="btn-primary" style={{ background: 'linear-gradient(135deg, #f87171, #dc2626)' }}>
                Call/Text 988 (Crisis Line)
              </a>
              <Link to="/resources" className="btn-secondary" style={{ borderColor: '#f87171', color: '#dc2626' }}>
                More Resources
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PageWrapper>
  )
}
