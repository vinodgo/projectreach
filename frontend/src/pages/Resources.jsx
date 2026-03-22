import { Phone, ExternalLink, AlertTriangle, MessageCircle, Globe, Heart } from 'lucide-react'
import PageWrapper from '../components/PageWrapper'

const crisisLines = [
  {
    name: '988 Suicide & Crisis Lifeline',
    detail: 'Call or text 988 — available 24/7',
    phone: '988',
    type: 'call/text',
    color: '#f87171',
    bg: '#fef2f2',
    priority: true,
  },
  {
    name: 'Crisis Text Line',
    detail: 'Text HOME to 741741 — free, 24/7',
    phone: '741741',
    type: 'text',
    color: '#3b82f6',
    bg: '#eff6ff',
    priority: true,
  },
  {
    name: 'Teen Line',
    detail: 'Call 1-800-852-8336 or text TEEN to 839863 (6pm–10pm PT)',
    phone: '18008528336',
    type: 'call/text',
    color: '#8b5cf6',
    bg: '#f5f3ff',
  },
  {
    name: 'Trevor Project (LGBTQ+)',
    detail: 'Call 1-866-488-7386, text START to 678-678',
    phone: '18664887386',
    type: 'call/text',
    color: '#ec4899',
    bg: '#fdf2f8',
  },
  {
    name: 'SAMHSA Helpline',
    detail: 'Call 1-800-662-4357 — substance abuse & mental health, 24/7',
    phone: '18006624357',
    type: 'call',
    color: '#10b981',
    bg: '#ecfdf5',
  },
  {
    name: 'NAMI Helpline',
    detail: 'Call 1-800-950-6264 (M–F, 10am–10pm ET)',
    phone: '18009506264',
    type: 'call',
    color: '#f59e0b',
    bg: '#fffbeb',
  },
]

const onlineResources = [
  {
    name: 'Psychology Today Therapist Finder',
    desc: 'Find therapists in your area with filters for insurance, specialty, and age group.',
    url: 'https://www.psychologytoday.com/us/therapists',
    color: '#3b82f6',
  },
  {
    name: 'Open Path Collective',
    desc: 'Affordable therapy sessions ($30–$80) for those who need lower-cost options.',
    url: 'https://openpathcollective.org',
    color: '#10b981',
  },
  {
    name: 'BetterHelp (Teen Counseling)',
    desc: 'Online therapy platform with teen-specific counselors.',
    url: 'https://www.teencounseling.com',
    color: '#8b5cf6',
  },
  {
    name: '7 Cups',
    desc: 'Free emotional support from trained listeners, available 24/7.',
    url: 'https://www.7cups.com',
    color: '#f59e0b',
  },
  {
    name: 'MindShift CBT App',
    desc: 'Free app with CBT-based tools for anxiety, worry, and stress.',
    url: 'https://www.anxietycanada.com/resources/mindshift-cbt/',
    color: '#ec4899',
  },
  {
    name: 'Headspace for Students',
    desc: 'Free meditation and mindfulness for students. Reduce anxiety, sleep better.',
    url: 'https://www.headspace.com/studentplan',
    color: '#f87171',
  },
]

const schoolResources = [
  {
    icon: '🏫',
    title: 'School Counselor',
    desc: "Your school counselor is a confidential resource trained to support student mental health. You can walk in or email to schedule a time.",
  },
  {
    icon: '👩‍⚕️',
    title: 'School Psychologist',
    desc: "School psychologists provide more in-depth support, assessments, and can help connect you to outside services.",
  },
  {
    icon: '🤝',
    title: 'Trusted Adult',
    desc: "A teacher, coach, or staff member you trust can be your first point of contact — they're trained to help connect you to support.",
  },
  {
    icon: '👥',
    title: 'Peer Support Groups',
    desc: "Talking with peers who've had similar experiences can be powerful. Ask your counselor about any peer groups available.",
  },
]

export default function Resources() {
  return (
    <PageWrapper pageName="resources">
      {/* Hero */}
      <section className="gradient-hero px-6 py-16 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
               style={{ background: 'linear-gradient(135deg, #f87171, #dc2626)' }}>
            <Heart size={28} color="white" fill="white" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4" style={{ color: '#1a1a2e' }}>
            Find Help & Support
          </h1>
          <p className="text-lg" style={{ color: '#555' }}>
            Reaching out takes courage. Here are real resources ready to help you right now.
          </p>
        </div>
      </section>

      <div className="max-w-5xl mx-auto px-6 py-12">
        {/* Crisis section */}
        <div className="mb-4 flex items-center gap-3 p-4 rounded-2xl"
             style={{ background: '#fef2f2', border: '2px solid #fca5a5' }}>
          <AlertTriangle size={20} style={{ color: '#dc2626', flexShrink: 0 }} />
          <p className="text-sm font-medium" style={{ color: '#dc2626' }}>
            If you're in immediate danger or having thoughts of suicide, call <strong>911</strong> or go to your nearest emergency room.
          </p>
        </div>

        {/* Crisis lines */}
        <h2 className="section-title mt-8 mb-6">Crisis & Support Lines</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
          {crisisLines.map((line) => (
            <div key={line.name} className="card-hover p-5 rounded-2xl"
                 style={{ background: line.bg, border: line.priority ? `2px solid ${line.color}` : 'none' }}>
              {line.priority && (
                <span className="text-xs font-bold px-2 py-1 rounded-full mb-3 inline-block"
                      style={{ background: line.color, color: 'white' }}>
                  Available 24/7
                </span>
              )}
              <h3 className="font-bold mb-1" style={{ color: '#1a1a2e' }}>{line.name}</h3>
              <p className="text-sm mb-3" style={{ color: '#6b7280' }}>{line.detail}</p>
              <a
                href={line.type === 'text' ? `sms:${line.phone}` : `tel:${line.phone}`}
                className="inline-flex items-center gap-2 text-sm font-semibold"
                style={{ color: line.color }}
              >
                {line.type === 'text' ? <MessageCircle size={14} /> : <Phone size={14} />}
                {line.type === 'text' ? 'Text Now' : 'Call Now'}
              </a>
            </div>
          ))}
        </div>

        {/* Online resources */}
        <h2 className="section-title mb-4">Find a Therapist / Online Support</h2>
        <p className="mb-6" style={{ color: '#6b7280' }}>
          These platforms help connect you with licensed therapists and free emotional support.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {onlineResources.map((r) => (
            <a
              key={r.name}
              href={r.url}
              target="_blank"
              rel="noopener noreferrer"
              className="card-hover p-5 rounded-2xl bg-white shadow-sm border border-gray-100 block"
              style={{ textDecoration: 'none' }}
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-bold text-sm mb-2" style={{ color: '#1a1a2e' }}>{r.name}</h3>
                <ExternalLink size={14} style={{ color: r.color, flexShrink: 0, marginTop: 3 }} />
              </div>
              <p className="text-sm" style={{ color: '#6b7280' }}>{r.desc}</p>
            </a>
          ))}
        </div>

        {/* School resources */}
        <h2 className="section-title mb-4">At School</h2>
        <p className="mb-6" style={{ color: '#6b7280' }}>
          Your school has people whose job it is to support you. Don't hesitate to use them.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
          {schoolResources.map((r) => (
            <div key={r.title} className="p-6 rounded-2xl bg-white shadow-sm border border-gray-100">
              <div className="text-3xl mb-3">{r.icon}</div>
              <h3 className="font-bold mb-2" style={{ color: '#1a1a2e' }}>{r.title}</h3>
              <p className="text-sm" style={{ color: '#6b7280' }}>{r.desc}</p>
            </div>
          ))}
        </div>

        {/* Reminder */}
        <div className="p-8 rounded-3xl text-center" style={{ background: 'linear-gradient(135deg, #f0e7ff, #e0f2fe)' }}>
          <Globe size={32} className="mx-auto mb-3" style={{ color: '#7c3aed' }} />
          <h3 className="text-xl font-bold mb-3" style={{ color: '#4c1d95' }}>
            You Deserve Support
          </h3>
          <p style={{ color: '#374151' }}>
            Seeking help is not a sign of weakness — it's one of the most courageous and self-aware things
            a person can do. Everyone struggles sometimes. These resources exist for exactly that reason.
          </p>
        </div>
      </div>
    </PageWrapper>
  )
}
