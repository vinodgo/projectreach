import { useState } from 'react'
import { getStats, getPendingAdvice, approveAdvice, deleteAdvice } from '../utils/api'
import { BarChart2, CheckCircle, Trash2, Eye, Lock } from 'lucide-react'

export default function Admin() {
  const [secret, setSecret] = useState('')
  const [authenticated, setAuthenticated] = useState(false)
  const [stats, setStats] = useState(null)
  const [pending, setPending] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [tab, setTab] = useState('stats')

  const authenticate = async () => {
    setLoading(true)
    setError('')
    try {
      const [statsRes, pendingRes] = await Promise.all([
        getStats(secret),
        getPendingAdvice(secret),
      ])
      setStats(statsRes.data)
      setPending(pendingRes.data)
      setAuthenticated(true)
    } catch {
      setError('Invalid admin secret. Check your .env ADMIN_SECRET.')
    }
    setLoading(false)
  }

  const handleApprove = async (id) => {
    await approveAdvice(id, secret)
    setPending(pending.filter((p) => p.id !== id))
    const s = await getStats(secret)
    setStats(s.data)
  }

  const handleDelete = async (id) => {
    await deleteAdvice(id, secret)
    setPending(pending.filter((p) => p.id !== id))
  }

  if (!authenticated) {
    return (
      <div className="min-h-screen gradient-hero flex items-center justify-center p-6">
        <div className="bg-white p-8 rounded-3xl shadow-lg max-w-sm w-full text-center">
          <Lock size={40} className="mx-auto mb-4" style={{ color: '#7c3aed' }} />
          <h1 className="text-2xl font-bold mb-2" style={{ color: '#1a1a2e' }}>Admin Dashboard</h1>
          <p className="text-sm mb-6" style={{ color: '#6b7280' }}>Enter your admin secret to continue</p>
          <input
            type="password"
            className="input-field mb-3"
            placeholder="Admin secret"
            value={secret}
            onChange={(e) => setSecret(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && authenticate()}
          />
          {error && <p className="text-xs text-red-500 mb-3">{error}</p>}
          <button
            className="btn-primary w-full justify-center"
            onClick={authenticate}
            disabled={!secret || loading}
          >
            {loading ? 'Checking...' : 'Access Dashboard'}
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen" style={{ background: '#f9fafb' }}>
      <div className="max-w-5xl mx-auto px-6 py-10">
        <div className="flex items-center gap-3 mb-8">
          <BarChart2 size={24} style={{ color: '#7c3aed' }} />
          <h1 className="text-2xl font-bold" style={{ color: '#1a1a2e' }}>MindSpace Admin</h1>
        </div>

        {/* Tabs */}
        <div className="flex gap-3 mb-8">
          {['stats', 'moderation'].map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className="px-5 py-2 rounded-full text-sm font-semibold capitalize transition-all"
              style={{
                background: tab === t ? '#9b87f5' : 'white',
                color: tab === t ? 'white' : '#7c3aed',
                border: '2px solid #c4b5fd',
                cursor: 'pointer',
                fontFamily: 'inherit',
              }}
            >
              {t === 'moderation' ? `Moderation (${pending.length} pending)` : 'Analytics'}
            </button>
          ))}
        </div>

        {tab === 'stats' && stats && (
          <div className="fade-in">
            {/* Key metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
              {[
                { label: 'Total Visits', value: stats.total_visits, color: '#9b87f5', bg: '#f0e7ff' },
                { label: 'Last 7 Days', value: stats.visits_last_7_days, color: '#3b82f6', bg: '#eff6ff' },
                { label: 'Pending Advice', value: stats.pending_advice_count, color: '#f59e0b', bg: '#fffbeb' },
                { label: 'Pages Tracked', value: Object.keys(stats.page_breakdown).length, color: '#10b981', bg: '#ecfdf5' },
              ].map((m) => (
                <div key={m.label} className="p-5 rounded-2xl text-center" style={{ background: m.bg }}>
                  <p className="text-3xl font-bold" style={{ color: m.color }}>{m.value}</p>
                  <p className="text-sm mt-1" style={{ color: '#6b7280' }}>{m.label}</p>
                </div>
              ))}
            </div>

            {/* Page breakdown */}
            <div className="bg-white p-6 rounded-2xl shadow-sm mb-6">
              <h3 className="font-bold mb-4" style={{ color: '#1a1a2e' }}>Page Visits</h3>
              <div className="space-y-3">
                {Object.entries(stats.page_breakdown)
                  .sort(([, a], [, b]) => b - a)
                  .map(([page, count]) => {
                    const maxVisits = Math.max(...Object.values(stats.page_breakdown))
                    return (
                      <div key={page} className="flex items-center gap-3">
                        <span className="text-sm w-32 capitalize" style={{ color: '#374151' }}>{page}</span>
                        <div className="flex-1 h-2 rounded-full" style={{ background: '#f3f4f6' }}>
                          <div
                            className="h-2 rounded-full"
                            style={{
                              width: `${(count / maxVisits) * 100}%`,
                              background: 'linear-gradient(135deg, #9b87f5, #7c3aed)',
                            }}
                          />
                        </div>
                        <span className="text-sm font-medium w-8 text-right" style={{ color: '#7c3aed' }}>{count}</span>
                      </div>
                    )
                  })}
              </div>
            </div>

            {/* Tool usage */}
            {Object.keys(stats.tool_usage).length > 0 && (
              <div className="bg-white p-6 rounded-2xl shadow-sm">
                <h3 className="font-bold mb-4" style={{ color: '#1a1a2e' }}>Tool Usage</h3>
                <div className="space-y-3">
                  {Object.entries(stats.tool_usage)
                    .sort(([, a], [, b]) => b - a)
                    .map(([tool, count]) => (
                      <div key={tool} className="flex items-center justify-between">
                        <span className="text-sm capitalize" style={{ color: '#374151' }}>
                          {tool.replace(/_/g, ' ')}
                        </span>
                        <span className="text-sm font-bold" style={{ color: '#7c3aed' }}>{count} uses</span>
                      </div>
                    ))}
                </div>
              </div>
            )}
          </div>
        )}

        {tab === 'moderation' && (
          <div className="fade-in">
            {pending.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-2xl">
                <CheckCircle size={40} className="mx-auto mb-3" style={{ color: '#10b981' }} />
                <p className="font-bold" style={{ color: '#065f46' }}>All clear!</p>
                <p className="text-sm" style={{ color: '#6b7280' }}>No pending advice submissions.</p>
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-sm mb-2" style={{ color: '#6b7280' }}>
                  Review each submission. Approve constructive content, delete anything that violates guidelines.
                </p>
                {pending.map((post) => (
                  <div key={post.id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                    <p className="text-sm mb-3" style={{ color: '#374151' }}>"{post.content}"</p>
                    <div className="flex items-center justify-between">
                      <span className="text-xs" style={{ color: '#9ca3af' }}>
                        Submitted {new Date(post.created_at).toLocaleString()}
                      </span>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleApprove(post.id)}
                          className="flex items-center gap-1 px-4 py-2 rounded-full text-sm font-semibold"
                          style={{ background: '#ecfdf5', color: '#065f46', border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}
                        >
                          <CheckCircle size={14} /> Approve
                        </button>
                        <button
                          onClick={() => handleDelete(post.id)}
                          className="flex items-center gap-1 px-4 py-2 rounded-full text-sm font-semibold"
                          style={{ background: '#fef2f2', color: '#dc2626', border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}
                        >
                          <Trash2 size={14} /> Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
