import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, Heart } from 'lucide-react'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/mission', label: 'Our Mission' },
  { to: '/resources', label: 'Get Help' },
  { to: '/journal', label: 'Journal' },
  { to: '/student-health', label: 'Student Life' },
  { to: '/tools', label: 'Wellness Tools' },
  { to: '/advice-wall', label: 'Advice Wall' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  return (
    <nav className="sticky top-0 z-50 glass shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 font-bold text-xl" style={{ color: '#7c3aed' }}>
            <div className="w-8 h-8 rounded-full gradient-lavender flex items-center justify-center">
              <Heart size={16} color="white" fill="white" />
            </div>
            MindSpace
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="px-3 py-2 rounded-full text-sm font-medium transition-all duration-200"
                style={{
                  color: location.pathname === link.to ? '#7c3aed' : '#555',
                  background: location.pathname === link.to ? '#f0e7ff' : 'transparent',
                }}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden p-2 rounded-full"
            style={{ color: '#7c3aed' }}
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden glass border-t border-purple-100 px-4 pb-4">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setOpen(false)}
              className="block px-4 py-3 rounded-xl text-sm font-medium my-1 transition-all"
              style={{
                color: location.pathname === link.to ? '#7c3aed' : '#555',
                background: location.pathname === link.to ? '#f0e7ff' : 'transparent',
              }}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  )
}
