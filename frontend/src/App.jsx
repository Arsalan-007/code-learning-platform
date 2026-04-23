import { useState, useEffect, useCallback } from 'react'
import Editor from '@monaco-editor/react'
import ChallengePanel from './components/ChallengePanel'
import VerdictBanner from './components/VerdictBanner'
import { challenges, LANGUAGE_IDS } from './challenges'

const LANGUAGES = ['Python', 'Java', 'Cpp']

const normalize = (s) => s?.trim().replace(/\r\n/g, '\n').replace(/\r/g, '\n') ?? ''

const compile = async (code, input, lang, signal) => {
  const res = await fetch('/compile', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ code, input, lang }),
    signal,
  })
  return res.json()
}

export default function App() {
  const [lang, setLang] = useState('Python')
  const [selectedChallenge, setSelectedChallenge] = useState(1)
  const [code, setCode] = useState('')
  const [input, setInput] = useState('')
  const [output, setOutput] = useState('')
  const [running, setRunning] = useState(false)
  const [status, setStatus] = useState(null)
  const [verdict, setVerdict] = useState(null)
  const [abortController, setAbortController] = useState(null)

  useEffect(() => {
    const challenge = challenges.find(c => c.id === selectedChallenge)
    if (challenge) setCode(challenge.starter[lang])
  }, [selectedChallenge, lang])

  const checkVerdict = async (controller) => {
    const challenge = challenges.find(c => c.id === selectedChallenge)
    if (!challenge) return

    // Simple expected output (no input needed)
    if (challenge.expectedOutput) {
      const data = await compile(code, '', lang, controller.signal)
      const actual = normalize(data.output)
      const expected = normalize(challenge.expectedOutput)
      if (actual === expected) {
        setVerdict({ status: 'accepted' })
      } else {
        setVerdict({
          status: 'wrong',
          detail: `Expected: "${expected.slice(0, 60)}" — Got: "${actual.slice(0, 60)}"`,
        })
      }
      return
    }

    // Test cases with input
    if (challenge.testCases?.length) {
      for (let i = 0; i < challenge.testCases.length; i++) {
        const tc = challenge.testCases[i]
        const data = await compile(code, tc.input, lang, controller.signal)
        const actual = normalize(data.output)
        const expected = normalize(tc.expectedOutput)
        if (actual !== expected) {
          setVerdict({
            status: 'wrong',
            detail: `Test ${i + 1} failed — Input: "${tc.input}" | Expected: "${expected}" | Got: "${actual}"`,
          })
          return
        }
      }
      setVerdict({ status: 'accepted' })
    }
  }

  const runCode = async () => {
    setRunning(true)
    setOutput('')
    setStatus(null)
    setVerdict(null)
    const controller = new AbortController()
    setAbortController(controller)
    try {
      // Run with user's input for display
      const data = await compile(code, input, lang, controller.signal)
      const out = data.output || ''
      setOutput(out)
      const hasError = out.toLowerCase().includes('error') || out.toLowerCase().includes('exception')
      setStatus(hasError ? 'error' : 'success')

      // Only check verdict if no runtime error
      if (!hasError) await checkVerdict(controller)

    } catch (err) {
      if (err.name === 'AbortError') {
        setOutput('Execution stopped.')
        setStatus('error')
      } else {
        setOutput('Failed to connect to compiler server.')
        setStatus('error')
      }
    }
    setRunning(false)
    setAbortController(null)
  }

  const stopCode = () => {
    if (abortController) abortController.abort()
  }

  const handleChallengeSelect = (id) => {
    setSelectedChallenge(id)
    setOutput('')
    setStatus(null)
    setVerdict(null)
    setInput('')
  }

  return (
    <div className="h-screen flex flex-col bg-bg-primary overflow-hidden">
      <VerdictBanner verdict={verdict} onClose={() => setVerdict(null)} />

      {/* Header */}
      <header className="flex-shrink-0 border-b border-bg-border bg-bg-secondary px-6 py-3 flex items-center justify-between">
        <div>
          <h1 className="text-white font-bold text-lg tracking-tight">
            Code <span className="text-accent">Learning Platform</span>
          </h1>
          <p className="text-slate-600 text-xs font-mono">Interactive coding challenges</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex gap-1 bg-bg-card border border-bg-border rounded-lg p-1">
            {LANGUAGES.map(l => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`px-3 py-1.5 rounded-md text-xs font-mono font-medium transition-all duration-200 ${
                  lang === l ? 'bg-accent text-white' : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                {l === 'Cpp' ? 'C++' : l}
              </button>
            ))}
          </div>

          {running ? (
            <button
              onClick={stopCode}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-danger/20 text-danger border border-danger/30 hover:bg-danger/30 transition-all duration-200"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <rect x="6" y="6" width="12" height="12" rx="1" />
              </svg>
              Stop
            </button>
          ) : (
            <button
              onClick={runCode}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-accent text-white hover:bg-accent-dark shadow-lg shadow-accent/20 transition-all duration-200"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Run Code
            </button>
          )}
        </div>
      </header>

      {/* Main layout */}
      <div className="flex-1 flex overflow-hidden">
        <div className="w-80 flex-shrink-0 card rounded-none border-r border-t-0 border-l-0 border-b-0 overflow-hidden flex flex-col">
          <ChallengePanel challenges={challenges} selected={selectedChallenge} onSelect={handleChallengeSelect} />
        </div>

        <div className="flex-1 flex flex-col overflow-hidden border-r border-bg-border">
          <div className="flex-shrink-0 px-4 py-2 border-b border-bg-border bg-bg-secondary flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-danger/60" />
            <div className="w-3 h-3 rounded-full bg-warning/60" />
            <div className="w-3 h-3 rounded-full bg-success/60" />
            <span className="text-slate-600 text-xs font-mono ml-2">
              {lang === 'Cpp' ? 'main.cpp' : lang === 'Java' ? 'Main.java' : 'main.py'}
            </span>
          </div>
          <div className="flex-1 overflow-hidden">
            <Editor
              height="100%"
              language={LANGUAGE_IDS[lang]}
              value={code}
              onChange={val => setCode(val || '')}
              theme="vs-dark"
              options={{
                fontSize: 14,
                fontFamily: 'Fira Code, monospace',
                fontLigatures: true,
                minimap: { enabled: false },
                scrollBeyondLastLine: false,
                lineNumbers: 'on',
                renderLineHighlight: 'all',
                padding: { top: 16 },
                automaticLayout: true,
              }}
            />
          </div>
        </div>

        <div className="w-80 flex-shrink-0 flex flex-col overflow-hidden">
          <div className="flex-shrink-0 h-1/3 flex flex-col border-b border-bg-border">
            <div className="px-4 py-2 border-b border-bg-border bg-bg-secondary flex-shrink-0">
              <span className="text-slate-500 text-xs font-mono uppercase tracking-wider">stdin / input</span>
            </div>
            <textarea
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Enter input here..."
              className="flex-1 bg-bg-card text-slate-300 text-sm font-mono p-4 resize-none outline-none placeholder-slate-700"
            />
          </div>

          <div className="flex-1 flex flex-col overflow-hidden">
            <div className="px-4 py-2 border-b border-bg-border bg-bg-secondary flex-shrink-0 flex items-center justify-between">
              <span className="text-slate-500 text-xs font-mono uppercase tracking-wider">output</span>
              {status && (
                <span className={`text-xs font-mono px-2 py-0.5 rounded-full border ${
                  status === 'success' ? 'text-success bg-success/10 border-success/20' : 'text-danger bg-danger/10 border-danger/20'
                }`}>
                  {status === 'success' ? '✓ ok' : '✗ error'}
                </span>
              )}
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              {running && !output ? (
                <p className="text-slate-600 text-sm font-mono animate-pulse">Running...</p>
              ) : output ? (
                <pre className={`text-sm font-mono whitespace-pre-wrap ${status === 'error' ? 'text-danger' : 'text-slate-300'}`}>
                  {output}
                </pre>
              ) : (
                <p className="text-slate-700 text-sm font-mono">Run your code to see output...</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
