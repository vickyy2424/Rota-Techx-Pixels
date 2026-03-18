import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import axios from 'axios'

export default function InterviewPage() {
  const navigate = useNavigate()
  const [text, setText] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)

  const analyze = async () => {
    if (!text.trim() || text.length < 20) return
    setLoading(true)
    try {
      const res = await axios.post('/api/interview-feedback', { text })
      setResult(res.data)
    } catch {
      setResult({
        analysisScore: 70,
        mistakes: ['Feeling nervous during the interview', 'Not elaborating on technical answers'],
        suggestions: [
          'Practice mock interviews to build confidence.',
          'Use the STAR method to structure your answers.',
          'Research the company thoroughly before the interview.',
          'Always send a thank-you email within 24 hours.'
        ],
        overallFeedback: 'You have some areas to work on. Focus on the suggestions below to improve.'
      })
    }
    setLoading(false)
  }

  const examples = [
    'I was very nervous and forgot some key points during my answer.',
    'I fumbled on the DSA question and went blank when asked about system design.',
    'I felt confident but talked too much and the interviewer had to cut me off.',
  ]

  return (
    <div className="page">
      <div className="container" style={{ maxWidth: '760px' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <div style={{ fontSize: '3rem', marginBottom: '12px' }}>💬</div>
            <h1 className="section-title">Interview <span className="gradient-text">Feedback Analyzer</span></h1>
            <p style={{ color: 'var(--text-secondary)' }}>
              Describe your interview experience and get AI-powered feedback on what went wrong and how to improve
            </p>
          </div>

          {/* Input card */}
          <motion.div className="card" style={{ marginBottom: '24px' }}>
            <h3 style={{ marginBottom: '8px', fontSize: '1rem' }}>📝 Describe Your Interview Experience</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
              Be specific — mention how you felt, what questions were asked, and where you struggled.
            </p>
            <textarea
              className="form-input"
              placeholder="e.g. I was nervous and forgot the key points. The interviewer asked about system design and I went completely blank..."
              value={text}
              onChange={e => setText(e.target.value)}
              style={{ minHeight: '160px', marginBottom: '16px' }}
            />

            {/* Example chips */}
            <div style={{ marginBottom: '20px' }}>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '8px', fontWeight: 600 }}>💡 QUICK EXAMPLES:</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {examples.map((ex, i) => (
                  <button
                    key={i}
                    onClick={() => setText(ex)}
                    style={{
                      background: 'var(--bg-glass)', border: '1px solid var(--border)',
                      borderRadius: 'var(--radius-sm)', padding: '8px 14px',
                      color: 'var(--text-secondary)', cursor: 'pointer', fontSize: '0.85rem',
                      textAlign: 'left', fontFamily: 'inherit', transition: 'var(--transition)'
                    }}
                    onMouseEnter={e => e.target.style.borderColor = 'var(--accent-purple)'}
                    onMouseLeave={e => e.target.style.borderColor = 'var(--border)'}
                  >
                    "{ex}"
                  </button>
                ))}
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn btn-primary"
              onClick={analyze}
              disabled={loading || text.length < 20}
              style={{ width: '100%', justifyContent: 'center', opacity: text.length < 20 ? 0.5 : 1 }}
            >
              {loading ? (
                <><span className="loading-dots"><span/><span/><span/></span> Analyzing…</>
              ) : '🔍 Analyze My Interview'}
            </motion.button>
          </motion.div>

          {/* Results */}
          <AnimatePresence>
            {result && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                {/* Score */}
                <div className="card" style={{ marginBottom: '20px', textAlign: 'center' }}>
                  <h3 style={{ marginBottom: '16px' }}>📊 Interview Performance Score</h3>
                  <div style={{ fontSize: '3.5rem', fontWeight: 900, marginBottom: '8px' }} className="gradient-text">
                    {result.analysisScore}%
                  </div>
                  <div className="progress-bar-wrapper" style={{ maxWidth: '300px', margin: '0 auto 12px' }}>
                    <motion.div
                      className="progress-bar-fill"
                      initial={{ width: 0 }}
                      animate={{ width: `${result.analysisScore}%` }}
                      transition={{ duration: 1, ease: 'easeOut' }}
                    />
                  </div>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>{result.overallFeedback}</p>
                </div>

                {/* Mistakes */}
                {result.mistakes && result.mistakes.length > 0 && (
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="card" style={{ marginBottom: '20px' }}>
                    <h3 style={{ marginBottom: '16px', color: 'var(--accent-red)' }}>⚠️ Mistakes Identified</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      {result.mistakes.map((m, i) => (
                        <div key={i} style={{
                          display: 'flex', alignItems: 'flex-start', gap: '12px',
                          background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)',
                          borderRadius: 'var(--radius-md)', padding: '12px 16px'
                        }}>
                          <span style={{ color: 'var(--accent-red)', fontWeight: 700, flexShrink: 0 }}>✗</span>
                          <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{m}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Suggestions */}
                {result.suggestions && result.suggestions.length > 0 && (
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="card" style={{ marginBottom: '20px' }}>
                    <h3 style={{ marginBottom: '16px', color: 'var(--accent-green)' }}>💡 Improvement Suggestions</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                      {result.suggestions.map((s, i) => (
                        <div key={i} style={{
                          display: 'flex', alignItems: 'flex-start', gap: '12px',
                          background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.2)',
                          borderRadius: 'var(--radius-md)', padding: '12px 16px'
                        }}>
                          <span style={{ color: 'var(--accent-green)', fontWeight: 700, flexShrink: 0 }}>✓</span>
                          <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{s}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Actions */}
                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                  <button className="btn btn-secondary" onClick={() => { setResult(null); setText('') }}>⟳ Try Another</button>
                  <button className="btn btn-primary" onClick={() => navigate('/verify')}>🏅 Verify Skills</button>
                  <button className="btn btn-secondary" onClick={() => navigate('/progress')}>📊 Dashboard</button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  )
}
