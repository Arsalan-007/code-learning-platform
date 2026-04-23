import { useState } from 'react'

const DIFFICULTY_STYLES = {
  Easy: 'text-success bg-success/10 border-success/20',
  Medium: 'text-warning bg-warning/10 border-warning/20',
  Hard: 'text-danger bg-danger/10 border-danger/20',
}

function HintCard({ hint }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border border-bg-border rounded-lg overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-3 py-2 text-xs font-mono text-slate-400 hover:text-slate-200 hover:bg-bg-border/40 transition-all"
      >
        <span>{hint.label}</span>
        <svg className={`w-3.5 h-3.5 transition-transform ${open ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && (
        <div className="border-t border-bg-border bg-bg-secondary px-3 py-3 space-y-2">
          <pre className="text-xs font-mono text-accent bg-bg-card rounded p-2 overflow-x-auto whitespace-pre-wrap">{hint.code}</pre>
          <p className="text-xs text-slate-500 leading-relaxed">{hint.explanation}</p>
        </div>
      )}
    </div>
  )
}

export default function ChallengePanel({ challenges, selected, onSelect }) {
  const challenge = challenges.find(c => c.id === selected)
  const [showHints, setShowHints] = useState(false)

  return (
    <div className="flex flex-col h-full">
      {/* Challenge tabs */}
      <div className="border-b border-bg-border flex-shrink-0">
        <div className="flex overflow-x-auto">
          {challenges.map(c => (
            <button
              key={c.id}
              onClick={() => { onSelect(c.id); setShowHints(false) }}
              className={`flex-shrink-0 px-4 py-3 text-sm font-medium border-b-2 transition-all duration-200 ${
                selected === c.id
                  ? 'border-accent text-accent'
                  : 'border-transparent text-slate-500 hover:text-slate-300'
              }`}
            >
              {c.id}. {c.title}
            </button>
          ))}
        </div>
      </div>

      {challenge && (
        <div className="flex-1 overflow-y-auto">
          {/* Description */}
          <div className="p-5 space-y-4 border-b border-bg-border">
            <div className="flex items-center gap-3">
              <h2 className="text-white font-semibold text-lg">{challenge.title}</h2>
              <span className={`text-xs font-mono px-2 py-0.5 rounded-full border ${DIFFICULTY_STYLES[challenge.difficulty]}`}>
                {challenge.difficulty}
              </span>
            </div>

            <p className="text-slate-400 text-sm leading-relaxed whitespace-pre-line">
              {challenge.description}
            </p>

            {challenge.examples?.length > 0 && (
              <div className="space-y-2">
                <p className="text-slate-300 text-xs font-medium uppercase tracking-wider">Examples</p>
                {challenge.examples.map((ex, i) => (
                  <div key={i} className="bg-bg-secondary rounded-lg p-3 text-xs font-mono space-y-1 border border-bg-border">
                    {ex.input && <div><span className="text-slate-500">Input: </span><span className="text-slate-300">{ex.input}</span></div>}
                    <div><span className="text-slate-500">Output: </span><span className="text-slate-300">{ex.output}</span></div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Hints section */}
          {challenge.hints?.length > 0 && (
            <div className="p-5 space-y-3">
              <button
                onClick={() => setShowHints(!showHints)}
                className="flex items-center gap-2 text-xs font-mono text-warning hover:text-amber-300 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
                {showHints ? 'Hide Hints' : 'Show Hints'} ({challenge.hints.length})
              </button>

              {showHints && (
                <div className="space-y-2">
                  <p className="text-slate-600 text-xs">Click a hint to expand it. Try to solve it yourself first!</p>
                  {challenge.hints.map((hint, i) => (
                    <HintCard key={i} hint={hint} />
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
