import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="mt-auto py-10 px-4" style={{ background: '#f0e7ff' }}>
      <div className="max-w-5xl mx-auto text-center">
        <div className="flex items-center justify-center gap-2 mb-3" style={{ color: '#7c3aed' }}>
          <Heart size={18} fill="#7c3aed" />
          <span className="font-bold text-lg">MindSpace</span>
        </div>
        <p className="text-sm mb-4" style={{ color: '#6b7280' }}>
          A mental health advocacy resource created with care for our school community.
        </p>
        <div className="flex flex-wrap justify-center gap-4 text-sm mb-6" style={{ color: '#7c3aed' }}>
          <Link to="/" className="hover:underline">Home</Link>
          <Link to="/mission" className="hover:underline">Our Mission</Link>
          <Link to="/resources" className="hover:underline">Get Help</Link>
          <Link to="/tools" className="hover:underline">Wellness Tools</Link>
          <Link to="/advice-wall" className="hover:underline">Advice Wall</Link>
        </div>
        <div className="p-4 rounded-2xl mb-4 text-sm" style={{ background: 'rgba(255,255,255,0.6)', color: '#6b7280' }}>
          <strong style={{ color: '#7c3aed' }}>Crisis Support:</strong> If you or someone you know is in immediate danger,
          call <strong>911</strong>. For mental health crisis support, call/text{' '}
          <strong style={{ color: '#7c3aed' }}>988</strong> (Suicide & Crisis Lifeline).
        </div>
        <p className="text-xs" style={{ color: '#9ca3af' }}>
          Your journal entries are private and stored only on your device. We never see your personal reflections.
        </p>
      </div>
    </footer>
  )
}
