import { Sparkles } from 'lucide-react'

export default function AIResponse({ text }) {
  if (!text) return null

  // Convert markdown-style bold (**text**) and newlines to HTML
  const formatted = text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n\n/g, '</p><p>')
    .replace(/\n/g, '<br/>')

  return (
    <div className="fade-in mt-6 p-6 rounded-2xl" style={{ background: 'linear-gradient(135deg, #f0e7ff, #e0f2fe)' }}>
      <div className="flex items-center gap-2 mb-3" style={{ color: '#7c3aed' }}>
        <Sparkles size={18} />
        <span className="font-semibold text-sm">AI Response</span>
      </div>
      <div
        className="prose-response text-sm leading-relaxed"
        style={{ color: '#374151' }}
        dangerouslySetInnerHTML={{ __html: `<p>${formatted}</p>` }}
      />
      <p className="text-xs mt-4" style={{ color: '#9ca3af' }}>
        This is AI-generated support, not a substitute for professional mental health care.
      </p>
    </div>
  )
}
