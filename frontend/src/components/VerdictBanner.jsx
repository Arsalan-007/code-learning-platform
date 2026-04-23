import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function VerdictBanner({ verdict, onClose }) {
  useEffect(() => {
    if (!verdict) return
    const t = setTimeout(onClose, 5000)
    return () => clearTimeout(t)
  }, [verdict, onClose])

  if (!verdict) return null

  const accepted = verdict.status === 'accepted'

  return (
    <AnimatePresence>
      <motion.div
        key={verdict.status}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -80, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className={`fixed top-16 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-6 py-3 rounded-xl border shadow-2xl font-semibold text-sm ${
          accepted
            ? 'bg-success/10 border-success/40 text-success shadow-success/10'
            : 'bg-danger/10 border-danger/40 text-danger shadow-danger/10'
        }`}
      >
        {accepted ? (
          <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        ) : (
          <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        )}
        <div>
          <p>{accepted ? '✓ Accepted — All test cases passed!' : '✗ Wrong Answer'}</p>
          {!accepted && verdict.detail && (
            <p className="text-xs font-mono font-normal mt-0.5 opacity-80">{verdict.detail}</p>
          )}
        </div>
        <button onClick={onClose} className="ml-2 opacity-50 hover:opacity-100 transition-opacity">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </motion.div>
    </AnimatePresence>
  )
}
