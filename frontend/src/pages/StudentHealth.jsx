import { useState } from 'react'
import { ChevronDown, ChevronUp, BookOpen, Brain, Zap, Trophy, Lightbulb } from 'lucide-react'
import PageWrapper from '../components/PageWrapper'

const topics = [
  {
    id: 'school-stress',
    icon: <BookOpen size={20} />,
    title: 'Dealing With School Stress',
    color: '#9b87f5',
    bg: '#f0e7ff',
    emoji: '📚',
    why: "School stress is one of the most common things teens experience — and one of the least talked about. The pressure to perform, keep up, and succeed can feel relentless. But stress that's never addressed builds up, and eventually impacts your health, relationships, and ability to actually learn.",
    signs: [
      "Trouble sleeping or sleeping too much",
      "Difficulty concentrating even when trying hard",
      "Feeling irritable, snappy, or emotionally flat",
      "Physical symptoms: headaches, stomach aches",
      "Procrastinating more than usual",
    ],
    tips: [
      { tip: "Time-block your week on Sunday", detail: "Spend 15 minutes mapping out what needs to happen and when. Uncertainty is a huge stress amplifier — a clear schedule shrinks it." },
      { tip: "Use the '2-minute rule'", detail: "If a task takes less than 2 minutes, do it now. This prevents small tasks from piling into overwhelming mountains." },
      { tip: "Schedule 'worry time'", detail: "Pick 15 minutes a day to actively worry about things. When stress thoughts creep in outside that window, tell yourself: 'Not now — I'll think about this at 4pm.'" },
      { tip: "End your school day with a shutdown ritual", detail: "At the end of studying, close your books, say 'shutdown complete,' and mentally log off. This signals to your brain that work is done for today." },
      { tip: "Talk to someone you trust", detail: "Stress that stays in your head gets louder. Saying it out loud — to a friend, parent, or counselor — makes it smaller." },
    ],
    reminder: "Stress isn't a character flaw. It's your nervous system doing its job. Your job is to help it regulate.",
  },
  {
    id: 'exam-anxiety',
    icon: <Brain size={20} />,
    title: 'Exam Anxiety',
    color: '#3b82f6',
    bg: '#eff6ff',
    emoji: '📝',
    why: "Exam anxiety is different from just being nervous. It's when the fear of failing becomes so intense that it actually impairs your performance — even when you know the material. It's surprisingly common and very treatable.",
    signs: [
      "Blanking out on material you definitely know",
      "Racing heart, sweaty palms before or during tests",
      "Catastrophic thinking ('if I fail this, my life is over')",
      "Avoiding studying because it triggers panic",
      "Comparing your preparation to everyone else's",
    ],
    tips: [
      { tip: "Try the 'brain dump' before a test", detail: "When you sit down for an exam, spend the first 2 minutes writing down everything you remember. This offloads anxiety from working memory and gives your brain room to think." },
      { tip: "Box breathing during the test", detail: "Inhale 4 seconds → hold 4 seconds → exhale 4 seconds → hold 4 seconds. This activates your parasympathetic nervous system and physically calms you down." },
      { tip: "Reframe 'I'm anxious' as 'I'm excited'", detail: "Research by Harvard psychologist Alison Wood Brooks shows this reframe actually improves test performance. Both feelings share the same physiological state — it's about how you label it." },
      { tip: "Prepare, then let go", detail: "Study consistently, then the night before, stop. Cramming increases anxiety and impairs memory consolidation. Trust the work you've done." },
      { tip: "Seek accommodations if needed", detail: "If exam anxiety is significantly impacting you, extended time and other accommodations exist for exactly this reason. Talk to your school counselor." },
    ],
    reminder: "One test does not define your intelligence, your worth, or your future. It's information — nothing more.",
  },
  {
    id: 'burnout',
    icon: <Zap size={20} />,
    title: 'Burnout From Overachievement',
    color: '#f87171',
    bg: '#fef2f2',
    emoji: '🔋',
    why: "High-achieving students are especially vulnerable to burnout because the system often rewards them for pushing through exhaustion. Burnout isn't laziness — it's the physiological result of chronic stress with inadequate recovery. You can't outwork burnout.",
    signs: [
      "Feeling empty or detached from things you used to care about",
      "Dreading activities that once excited you",
      "Feeling like nothing you do is ever enough",
      "Cynicism, irritability, or emotional numbness",
      "Physical exhaustion that sleep doesn't fix",
    ],
    tips: [
      { tip: "Identify your 'empty calories' of productivity", detail: "These are tasks that feel productive but don't matter — color-coding notes, reorganizing your desk, re-reading instead of practicing. Cut them and actually rest." },
      { tip: "Schedule real rest (not just breaks)", detail: "There's a difference between scrolling your phone and restorative rest. Sleep, walks without headphones, time with people you love — these actually recover you." },
      { tip: "Audit your commitments", detail: "List everything you're committed to. For each one, ask: 'If I wasn't already doing this, would I sign up for it today?' If no, it might be time to renegotiate." },
      { tip: "Reconnect with why", detail: "When you're burned out, it helps to revisit what matters to you — not your GPA, but your actual values and goals. This reignites intrinsic motivation." },
      { tip: "Talk to a trusted adult or counselor", detail: "Burnout that's been building for months often needs more than tips. A counselor can help you actually restructure your life." },
    ],
    reminder: "Rest is not a reward for finishing everything. It's what makes 'everything' possible.",
  },
  {
    id: 'extracurriculars',
    icon: <Trophy size={20} />,
    title: 'Balancing Extracurriculars',
    color: '#10b981',
    bg: '#ecfdf5',
    emoji: '⚡',
    why: "The pressure to do everything — sports, clubs, volunteering, leadership, music, test prep — is real and often driven by college anxiety that starts way too early. But doing everything at the cost of your wellbeing means you're not actually doing anything well.",
    signs: [
      "Staying up past midnight most nights",
      "Eating poorly because there's 'no time'",
      "Feeling resentful toward activities you used to enjoy",
      "Missing social connections because of packed schedules",
      "Anxiety about what dropping one thing would 'cost' you",
    ],
    tips: [
      { tip: "Choose depth over breadth", detail: "Colleges and employers are more impressed by someone who went deep in 2–3 meaningful commitments than someone who collected 15 thin ones." },
      { tip: "Set a 'protected hours' boundary", detail: "Decide on certain hours — maybe 9–11pm — that are always yours. No activities, no homework, just recovery. Guard this fiercely." },
      { tip: "Evaluate by energy, not just time", detail: "Some commitments drain you; others energize you. A high-energy activity might be worth more than a draining one even if they take the same hours." },
      { tip: "Remember: it's okay to quit", detail: "Quitting something that no longer serves you isn't giving up — it's prioritizing. You're allowed to change your mind about what matters." },
      { tip: "Talk to your parents", detail: "Often the pressure to do everything comes from anxiety — yours or your parents'. Having an honest conversation about what's sustainable can be a relief for everyone." },
    ],
    reminder: "Being fully present in fewer things beats being half-present in everything.",
  },
  {
    id: 'imposter-syndrome',
    icon: <Lightbulb size={20} />,
    title: 'Imposter Syndrome',
    color: '#f59e0b',
    bg: '#fffbeb',
    emoji: '🌟',
    why: "Imposter syndrome is when you feel like a fraud despite real evidence of your competence — convinced that you've somehow fooled everyone and will eventually be 'found out.' It affects high achievers disproportionately, and research shows it's especially common in students from underrepresented groups.",
    signs: [
      "Attributing success to luck rather than skill",
      "Feeling like you 'don't belong' in a class, group, or achievement",
      "Over-preparing or working twice as hard as you 'need' to to feel legitimate",
      "Downplaying your accomplishments to others",
      "Fear that people will 'discover' you're not as capable as they think",
    ],
    tips: [
      { tip: "Document your wins", detail: "Keep a folder of positive feedback, good grades, compliments. When imposter thoughts strike, look at the evidence. Your brain is biased toward threats — counter it with facts." },
      { tip: "Name it out loud", detail: "Saying 'I think I'm having an imposter syndrome moment' gives you distance from the thought. You are not the thought." },
      { tip: "Remember that everyone's figuring it out", detail: "The people you're comparing yourself to have the same doubts. The student who seems most confident in class is likely performing confidence, not feeling it." },
      { tip: "Reframe 'I don't know enough' as 'I'm learning'", detail: "Not knowing everything isn't evidence you don't belong — it's the definition of being a student. You're supposed to be learning." },
      { tip: "Talk to mentors you admire", detail: "Ask them about their own doubts and struggles. You'll likely discover that the most accomplished people experience imposter syndrome most intensely." },
    ],
    reminder: "You're not a fraud who got lucky. You're someone capable who learned to doubt themselves. There's a difference.",
  },
]

function TopicCard({ topic }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="rounded-3xl overflow-hidden shadow-sm border border-gray-100 mb-4">
      <button
        className="w-full p-6 flex items-center gap-4 text-left transition-all"
        style={{ background: open ? topic.bg : 'white', border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}
        onClick={() => setOpen(!open)}
      >
        <div className="text-3xl">{topic.emoji}</div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center"
                 style={{ background: topic.color, color: 'white' }}>
              {topic.icon}
            </div>
            <h3 className="font-bold text-lg" style={{ color: '#1a1a2e' }}>{topic.title}</h3>
          </div>
          <p className="text-sm" style={{ color: '#6b7280' }}>
            {open ? 'Click to collapse' : 'Click to explore real tips + what to watch for'}
          </p>
        </div>
        <div style={{ color: topic.color }}>
          {open ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </div>
      </button>

      {open && (
        <div className="px-6 pb-8 fade-in" style={{ background: topic.bg }}>
          {/* Why it matters */}
          <div className="p-5 rounded-2xl mb-6 bg-white">
            <p className="text-sm font-bold mb-2" style={{ color: topic.color }}>WHY THIS MATTERS</p>
            <p className="text-sm" style={{ color: '#374151', lineHeight: 1.7 }}>{topic.why}</p>
          </div>

          {/* Signs */}
          <div className="mb-6">
            <p className="font-bold mb-3" style={{ color: '#1a1a2e' }}>Signs You Might Be Experiencing This</p>
            <ul className="space-y-2">
              {topic.signs.map((s, i) => (
                <li key={i} className="flex items-start gap-3 text-sm" style={{ color: '#374151' }}>
                  <span className="mt-1 w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold"
                        style={{ background: topic.color, color: 'white' }}>
                    {i + 1}
                  </span>
                  {s}
                </li>
              ))}
            </ul>
          </div>

          {/* Tips */}
          <div className="mb-6">
            <p className="font-bold mb-3" style={{ color: '#1a1a2e' }}>Strategies That Actually Work</p>
            <div className="space-y-3">
              {topic.tips.map((t, i) => (
                <div key={i} className="p-4 rounded-xl bg-white">
                  <p className="font-semibold text-sm mb-1" style={{ color: topic.color }}>
                    {i + 1}. {t.tip}
                  </p>
                  <p className="text-sm" style={{ color: '#6b7280', lineHeight: 1.7 }}>{t.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Reminder */}
          <div className="p-5 rounded-2xl text-center"
               style={{ background: `${topic.color}20`, border: `2px solid ${topic.color}40` }}>
            <p className="font-medium italic" style={{ color: topic.color }}>
              "{topic.reminder}"
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

export default function StudentHealth() {
  return (
    <PageWrapper pageName="student-health">
      {/* Hero */}
      <section className="gradient-hero px-6 py-16 text-center">
        <div className="max-w-3xl mx-auto">
          <p className="text-4xl mb-4">🎓</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-4" style={{ color: '#1a1a2e' }}>
            Student Mental Health
          </h1>
          <p className="text-lg" style={{ color: '#555' }}>
            Real information about what you're actually going through — not textbook definitions,
            but practical insights and strategies made for students.
          </p>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-6 py-12">
        <div className="p-4 rounded-2xl mb-8 text-sm text-center"
             style={{ background: '#f0e7ff', color: '#7c3aed' }}>
          Click any topic to expand it with real tips and what to look out for.
        </div>

        {topics.map((topic) => (
          <TopicCard key={topic.id} topic={topic} />
        ))}

        {/* CTA */}
        <div className="mt-10 p-8 rounded-3xl text-center"
             style={{ background: 'linear-gradient(135deg, #f0e7ff, #e0f2fe)' }}>
          <p className="text-2xl mb-3">💬</p>
          <h3 className="text-xl font-bold mb-3" style={{ color: '#4c1d95' }}>
            Still struggling?
          </h3>
          <p className="mb-4" style={{ color: '#374151' }}>
            Reading about something and actually working through it are different things.
            If any of this resonates deeply, consider talking to a counselor.
          </p>
          <a href="/resources" className="btn-primary">
            Find Support →
          </a>
        </div>
      </div>
    </PageWrapper>
  )
}
