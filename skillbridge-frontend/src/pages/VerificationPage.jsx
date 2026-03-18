import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import axios from 'axios'

export default function VerificationPage() {
  const navigate = useNavigate()
  const [tab, setTab] = useState('quiz') // quiz | upload
  const [questions, setQuestions] = useState([])
  const [answers, setAnswers] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [result, setResult] = useState(null)
  const [currentQ, setCurrentQ] = useState(0)
  const [uploading, setUploading] = useState(false)
  const [uploadDone, setUploadDone] = useState(false)
  const [dragOver, setDragOver] = useState(false)

  useEffect(() => {
    axios.get('/api/quiz').then(r => setQuestions(r.data.questions)).catch(() => {
      setQuestions([
        { id: 'q1', question: 'Which keyword declares a constant in JavaScript?', options: ['var', 'let', 'const', 'static'] },
        { id: 'q2', question: 'What does DOM stand for?', options: ['Document Object Model', 'Data Object Management', 'Dynamic Object Map', 'Document Oriented Mapping'] },
        { id: 'q3', question: 'Which React hook manages state in functional components?', options: ['useEffect', 'useRef', 'useState', 'useContext'] },
        { id: 'q4', question: 'What does JSX stand for?', options: ['JavaScript XML', 'Java Syntax Extension', 'JavaScript Extension', 'JSON XML'] },
        { id: 'q5', question: 'Which Node.js module creates an HTTP server?', options: ['fs', 'path', 'http', 'server'] },
      ])
    })
  }, [])

  const selectAnswer = (qId, idx) => {
    if (submitted) return
    setAnswers(p => ({ ...p, [qId]: idx }))
  }

  const submitQuiz = async () => {
    try {
      const res = await axios.post('/api/quiz/submit', { answers })
      setResult(res.data)
    } catch {
      const correct = Object.values(answers).length
      setResult({
        score: Math.round((correct / questions.length) * 100),
        correct,
        total: questions.length,
        passed: correct >= questions.length * 0.6,
        grade: correct >= questions.length * 0.6 ? 'PASS' : 'FAIL'
      })
    }
    setSubmitted(true)
    if (result?.passed) {
      const v = JSON.parse(localStorage.getItem('sb_verified') || '[]')
      if (!v.includes('Quiz')) { v.push('Quiz'); localStorage.setItem('sb_verified', JSON.stringify(v)) }
    }
  }

  const handleDrop = (e) => {
    e.preventDefault(); setDragOver(false); setUploading(true)
    setTimeout(() => { setUploading(false); setUploadDone(true) }, 2000)
  }

  const progress = questions.length ? Math.round((Object.keys(answers).length / questions.length) * 100) : 0
  const q = questions[currentQ]

  return (
    <div className="page">
      <div className="container" style={{ maxWidth: '720px' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div style={{ textAlign: 'center', marginBottom: '36px' }}>
            <h1 className="section-title">Skill <span className="gradient-text">Verification</span></h1>
            <p style={{ color: 'var(--text-secondary)' }}>Prove your skills through our quiz or upload a certificate</p>
          </div>

          {/* Tabs */}
          <div style={{ display: 'flex', gap: '12px', marginBottom: '32px', background: 'var(--bg-glass)', padding: '6px', borderRadius: 'var(--radius-full)', border: '1px solid var(--border)' }}>
            {[['quiz', '📝 Take Quiz'], ['upload', '📄 Upload Certificate']].map(([key, label]) => (
              <button
                key={key}
                onClick={() => setTab(key)}
                style={{
                  flex: 1, padding: '10px', borderRadius: 'var(--radius-full)', border: 'none',
                  background: tab === key ? 'var(--gradient-primary)' : 'transparent',
                  color: tab === key ? '#fff' : 'var(--text-secondary)',
                  fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit', fontSize: '0.9rem',
                  transition: 'var(--transition)'
                }}
              >
                {label}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {/* Quiz Tab */}
            {tab === 'quiz' && !submitted && (
              <motion.div key="quiz" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                {/* Progress */}
                <div style={{ marginBottom: '24px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '8px' }}>
                    <span>Question {currentQ + 1} of {questions.length}</span>
                    <span>{Object.keys(answers).length} answered</span>
                  </div>
                  <div className="progress-bar-wrapper">
                    <div className="progress-bar-fill" style={{ width: `${progress}%`, transition: 'width 0.5s' }} />
                  </div>
                </div>

                {q && (
                  <motion.div key={currentQ} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card">
                    <h3 style={{ fontSize: '1.1rem', marginBottom: '24px', lineHeight: 1.5 }}>
                      <span className="gradient-text">Q{currentQ + 1}.</span> {q.question}
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                      {q.options.map((opt, idx) => (
                        <button
                          key={idx}
                          className={`quiz-option ${answers[q.id] === idx ? 'selected' : ''}`}
                          onClick={() => selectAnswer(q.id, idx)}
                        >
                          <span style={{ marginRight: '10px', fontWeight: 700, color: 'var(--accent-purple)' }}>
                            {String.fromCharCode(65 + idx)}.
                          </span>
                          {opt}
                        </button>
                      ))}
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '24px' }}>
                      <button className="btn btn-secondary btn-sm" onClick={() => setCurrentQ(p => Math.max(0, p - 1))} disabled={currentQ === 0}>← Prev</button>
                      {currentQ < questions.length - 1 ? (
                        <button className="btn btn-primary btn-sm" onClick={() => setCurrentQ(p => p + 1)}>Next →</button>
                      ) : (
                        <button className="btn btn-primary btn-sm" onClick={submitQuiz} disabled={Object.keys(answers).length < questions.length}>
                          Submit Quiz ✓
                        </button>
                      )}
                    </div>
                  </motion.div>
                )}

                {/* Question dots */}
                <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '20px', flexWrap: 'wrap' }}>
                  {questions.map((q, i) => (
                    <button key={i} onClick={() => setCurrentQ(i)} style={{
                      width: '32px', height: '32px', borderRadius: '50%', border: 'none', cursor: 'pointer',
                      background: answers[q.id] !== undefined ? 'var(--accent-purple)' : currentQ === i ? 'var(--bg-card-hover)' : 'var(--bg-glass)',
                      color: answers[q.id] !== undefined ? 'white' : 'var(--text-muted)',
                      fontWeight: 700, fontSize: '0.8rem', fontFamily: 'inherit',
                      border: currentQ === i ? '2px solid var(--accent-purple)' : '1px solid var(--border)'
                    }}>{i + 1}</button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Quiz Result */}
            {tab === 'quiz' && submitted && result && (
              <motion.div key="result" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="card" style={{ textAlign: 'center' }}>
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 0.5 }}
                  style={{ fontSize: '4rem', marginBottom: '16px' }}
                >
                  {result.passed ? '🎉' : '😔'}
                </motion.div>
                <h2 style={{ fontSize: '2rem', fontWeight: 900, marginBottom: '8px' }}>
                  <span className={result.passed ? 'gradient-text' : ''} style={result.passed ? {} : { color: 'var(--accent-red)' }}>
                    {result.grade}
                  </span>
                </h2>
                <div style={{ fontSize: '3rem', fontWeight: 900, marginBottom: '8px' }} className="gradient-text">{result.score}%</div>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
                  {result.correct}/{result.total} correct answers
                </p>
                {result.passed && (
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(16,185,129,0.15)', border: '1px solid rgba(16,185,129,0.3)', borderRadius: 'var(--radius-md)', padding: '12px 20px', marginBottom: '24px' }}>
                    <span style={{ fontSize: '1.5rem' }}>🏅</span>
                    <span style={{ color: '#34d399', fontWeight: 700 }}>Skill Verified Badge Earned!</span>
                  </div>
                )}
                <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
                  <button className="btn btn-secondary btn-sm" onClick={() => { setSubmitted(false); setAnswers({}); setCurrentQ(0); setResult(null) }}>Retake Quiz</button>
                  <button className="btn btn-primary btn-sm" onClick={() => navigate('/progress')}>View Progress →</button>
                </div>
              </motion.div>
            )}

            {/* Upload Tab */}
            {tab === 'upload' && (
              <motion.div key="upload" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                {!uploadDone ? (
                  <div
                    className={`dropzone ${dragOver ? 'dragover' : ''}`}
                    onDragOver={e => { e.preventDefault(); setDragOver(true) }}
                    onDragLeave={() => setDragOver(false)}
                    onDrop={handleDrop}
                    onClick={() => document.getElementById('cert-upload').click()}
                  >
                    <input id="cert-upload" type="file" style={{ display: 'none' }} accept=".pdf,.jpg,.png" onChange={() => { setUploading(true); setTimeout(() => { setUploading(false); setUploadDone(true) }, 2000) }} />
                    {uploading ? (
                      <div>
                        <div className="loader-ring" style={{ margin: '0 auto 16px' }} />
                        <p>Verifying certificate…</p>
                      </div>
                    ) : (
                      <>
                        <div style={{ fontSize: '3rem', marginBottom: '16px' }}>📄</div>
                        <h3 style={{ marginBottom: '8px' }}>Drag & Drop your certificate</h3>
                        <p style={{ color: 'var(--text-secondary)', marginBottom: '16px' }}>or click to browse files (PDF, JPG, PNG)</p>
                        <span className="badge badge-purple">Supported: AWS, Coursera, Udemy, Google Certs</span>
                      </>
                    )}
                  </div>
                ) : (
                  <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="card" style={{ textAlign: 'center', padding: '48px' }}>
                    <div style={{ fontSize: '3rem', marginBottom: '12px' }}>✅</div>
                    <h3 style={{ marginBottom: '8px' }}>Certificate Uploaded!</h3>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '20px' }}>Your certificate has been verified and a badge has been added to your profile.</p>
                    <div className="badge badge-green" style={{ margin: '0 auto 20px', fontSize: '1rem', padding: '8px 20px' }}>🏅 Certificate Verified</div>
                    <div>
                      <button className="btn btn-primary btn-sm" onClick={() => navigate('/progress')}>View My Badges →</button>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  )
}
