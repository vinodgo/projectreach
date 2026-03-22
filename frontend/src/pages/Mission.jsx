import { Heart, Star, Users, Lightbulb } from 'lucide-react'
import PageWrapper from '../components/PageWrapper'

const founders = [
  {
    name: 'Founder Name',
    role: 'Club President & Lead Developer',
    bio: 'Passionate about destigmatizing mental health conversations in our school community.',
    emoji: '🌱',
    color: '#9b87f5',
    bg: '#f0e7ff',
  },
  {
    name: 'Founder Name',
    role: 'Co-Founder & Content Lead',
    bio: 'Dedicated to making mental health resources actually accessible and teen-friendly.',
    emoji: '✨',
    color: '#3b82f6',
    bg: '#eff6ff',
  },
  {
    name: 'Founder Name',
    role: 'Co-Founder & Outreach',
    bio: 'Believes every student deserves a safe space to talk about how they\'re really doing.',
    emoji: '💜',
    color: '#10b981',
    bg: '#ecfdf5',
  },
]

const values = [
  {
    icon: <Heart size={22} fill="currentColor" />,
    title: 'You Are Not Alone',
    desc: "Mental health struggles don't discriminate. We're here to remind every student that their feelings are valid and support is always available.",
    color: '#f87171',
  },
  {
    icon: <Star size={22} fill="currentColor" />,
    title: 'No Judgment, Ever',
    desc: "This is a safe space. We believe in meeting students exactly where they are — no toxic positivity, no dismissing what you feel.",
    color: '#f59e0b',
  },
  {
    icon: <Users size={22} />,
    title: 'Community Over Competition',
    desc: "School culture can be intense. We're pushing back — prioritizing human connection over grades, rankings, and performance.",
    color: '#3b82f6',
  },
  {
    icon: <Lightbulb size={22} />,
    title: 'Real Tools, Real Help',
    desc: "We built resources we actually wish we had — not generic advice, but practical tools grounded in real mental health research.",
    color: '#8b5cf6',
  },
]

export default function Mission() {
  return (
    <PageWrapper pageName="mission">
      {/* Hero */}
      <section className="gradient-hero px-6 py-20 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="w-20 h-20 rounded-full gradient-lavender flex items-center justify-center mx-auto mb-6">
            <Heart size={36} color="white" fill="white" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold mb-6" style={{ color: '#1a1a2e' }}>
            Who We Are
          </h1>
          <p className="text-lg" style={{ color: '#555' }}>
            MindSpace was built by students, for students. We're a mental health advocacy club
            on a mission to make mental wellness accessible, relatable, and real for every person
            in our school community.
          </p>
        </div>
      </section>

      {/* Mission statement */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="p-10 rounded-3xl text-center mb-16" style={{ background: 'linear-gradient(135deg, #f0e7ff, #e0f2fe, #d1fae5)' }}>
            <p className="text-2xl font-bold mb-4" style={{ color: '#4c1d95' }}>Our Mission</p>
            <p className="text-lg leading-relaxed" style={{ color: '#374151' }}>
              To reduce the stigma around mental health in our school district by providing accessible,
              student-centered tools and resources — creating a culture where asking for help is seen
              as a strength, not a weakness.
            </p>
          </div>

          {/* Values */}
          <h2 className="section-title text-center mb-10">What We Stand For</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-16">
            {values.map((v) => (
              <div key={v.title} className="p-6 rounded-2xl bg-white shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                       style={{ background: `${v.color}20`, color: v.color }}>
                    {v.icon}
                  </div>
                  <h3 className="font-bold" style={{ color: '#1a1a2e' }}>{v.title}</h3>
                </div>
                <p className="text-sm" style={{ color: '#6b7280' }}>{v.desc}</p>
              </div>
            ))}
          </div>

          {/* Founders */}
          <h2 className="section-title text-center mb-4">Meet the Founders</h2>
          <p className="text-center mb-10" style={{ color: '#6b7280' }}>
            The students behind MindSpace
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16">
            {founders.map((f) => (
              <div key={f.name} className="card-hover p-8 rounded-2xl text-center"
                   style={{ background: f.bg }}>
                <div className="text-5xl mb-4">{f.emoji}</div>
                <h3 className="font-bold text-lg mb-1" style={{ color: '#1a1a2e' }}>{f.name}</h3>
                <p className="text-sm font-medium mb-3" style={{ color: f.color }}>{f.role}</p>
                <p className="text-sm" style={{ color: '#6b7280' }}>{f.bio}</p>
              </div>
            ))}
          </div>

          {/* Story */}
          <div className="p-8 rounded-3xl" style={{ background: '#fef9f0', border: '2px solid #fde68a' }}>
            <h2 className="text-2xl font-bold mb-4" style={{ color: '#92400e' }}>Our Story</h2>
            <p className="mb-4" style={{ color: '#6b7280' }}>
              MindSpace started because we noticed something: our school had plenty of resources for academic success,
              but almost nothing designed to help students navigate the emotional and mental toll of high school.
            </p>
            <p className="mb-4" style={{ color: '#6b7280' }}>
              We saw classmates burning out, dealing with anxiety they didn't talk about, feeling alone in their
              struggles — and we knew it didn't have to be that way. So we built what we wished we'd had.
            </p>
            <p style={{ color: '#6b7280' }}>
              This website is more than a school project. It's a commitment to our community: that mental health
              is not a side issue — it's at the center of everything.
            </p>
          </div>
        </div>
      </section>
    </PageWrapper>
  )
}
