import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { RadialBarChart, RadialBar, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts'

const ALL_JOB_IDS = ['frontend', 'backend', 'fullstack', 'aws', 'software']

export default function ProgressDashboard() {
  const navigate = useNavigate()
  const [results, setResults] = useState([])
  const [verified, setVerified] = useState([])
  const user = JSON.parse(localStorage.getItem('sb_user') || '{}')

  useEffect(() => {
    setResults(JSON.parse(localStorage.getItem('sb_results') || '[]'))
    setVerified(JSON.parse(localStorage.getItem('sb_verified') || '[]'))
  }, [])

  // Roadmap completion per role
  const roadmapData = ALL_JOB_IDS.map(id => {
    const steps = JSON.parse(localStorage.getItem(`roadmap_${id}`) || '[]')
    return { role: id.charAt(0).toUpperCase() + id.slice(1), completed: steps.length }
  }).filter(d => d.completed > 0)

  const topRole = results[0]
  const overallProgress = topRole ? topRole.matchPercentage : 0

  const radialData = [{ name: 'Match', value: overallProgress, fill: 'url(#grad)' }]

  const badges = [
    ...(verified.includes('Quiz') ? [{ icon: '🏅', label: 'Quiz Master', color: 'badge-green' }] : []),
    ...(verified.includes('Certificate') ? [{ icon: '📜', label: 'Certified Pro', color: 'badge-purple' }] : []),
    ...(results.length > 0 ? [{ icon: '🎯', label: 'Profile Analyzed', color: 'badge-cyan' }] : []),
    ...(roadmapData.length > 0 ? [{ icon: '🗺️', label: 'Roadmap Started', color: 'badge-amber' }] : []),
  ]

  return (
    <div className="page">
      <div className="container">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: '40px' }}>
          <h1 className="section-title">Progress <span className="gradient-text">Dashboard</span></h1>
          <p className="section-subtitle">Track your learning journey, verified skills, and career readiness</p>
        </motion.div>

        {/* Top Stats */}
        <div className="grid-3" style={{ marginBottom: '32px' }}>
          {[
            { icon: '🎯', label: 'Top Match', value: topRole ? `${topRole.matchPercentage}%` : '–', desc: topRole?.title || 'Analyze profile first', color: 'var(--accent-purple)' },
            { icon: '🏅', label: 'Badges Earned', value: badges.length, desc: 'Keep learning to earn more', color: 'var(--accent-green)' },
            { icon: '🗺️', label: 'Roadmap Steps', value: roadmapData.reduce((a, b) => a + b.completed, 0), desc: 'Steps completed so far', color: 'var(--accent-amber)' },
          ].map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="card" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2rem', marginBottom: '10px' }}>{s.icon}</div>
              <div style={{ fontSize: '2.2rem', fontWeight: 900, color: s.color, marginBottom: '4px' }}>{s.value}</div>
              <div style={{ fontWeight: 700, marginBottom: '4px' }}>{s.label}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{s.desc}</div>
            </motion.div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '32px' }}>
          {/* Radial progress */}
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.3 }} className="card">
            <h3 style={{ marginBottom: '16px' }}>📊 Overall Skill Readiness</h3>
            <div style={{ position: 'relative', height: '200px' }}>
              <ResponsiveContainer width="100%" height="100%">
                <RadialBarChart innerRadius="60%" outerRadius="90%" data={[{ value: overallProgress }]} startAngle={90} endAngle={-270}>
                  <defs>
                    <linearGradient id="grad" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#6c63ff" />
                      <stop offset="100%" stopColor="#ec4899" />
                    </linearGradient>
                  </defs>
                  <RadialBar dataKey="value" cornerRadius={10} fill="url(#grad)" background={{ fill: 'rgba(255,255,255,0.05)' }} />
                </RadialBarChart>
              </ResponsiveContainer>
              <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ fontSize: '2.5rem', fontWeight: 900 }} className="gradient-text">{overallProgress}%</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Match Score</div>
              </div>
            </div>
          </motion.div>

          {/* Bar chart: Roadmap progress */}
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4 }} className="card">
            <h3 style={{ marginBottom: '16px' }}>🗺️ Roadmap Completion</h3>
            {roadmapData.length === 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '180px', color: 'var(--text-muted)' }}>
                <span style={{ fontSize: '2rem', marginBottom: '8px' }}>⏳</span>
                <p style={{ fontSize: '0.9rem' }}>Start a roadmap to see progress</p>
                <button className="btn btn-secondary btn-sm" style={{ marginTop: '12px' }} onClick={() => navigate('/results')}>View Results →</button>
              </div>
            ) : (
              <ResponsiveContainer width="100%" height={180}>
                <BarChart data={roadmapData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="role" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
                  <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
                  <Tooltip contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)', borderRadius: '8px', color: 'var(--text-primary)' }} />
                  <Bar dataKey="completed" fill="#6c63ff" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            )}
          </motion.div>
        </div>

        {/* Badges */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="card" style={{ marginBottom: '24px' }}>
          <h3 style={{ marginBottom: '20px' }}>🏆 Your Earned Badges</h3>
          {badges.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '24px', color: 'var(--text-muted)' }}>
              <p>No badges yet. Complete the quiz or upload a certificate to earn your first badge! 🏅</p>
              <button className="btn btn-primary btn-sm" style={{ marginTop: '12px' }} onClick={() => navigate('/verify')}>Go to Verification →</button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
              {badges.map((b, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + i * 0.1, type: 'spring' }}
                  style={{
                    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
                    background: 'rgba(108,99,255,0.1)', border: '1px solid rgba(108,99,255,0.2)',
                    borderRadius: 'var(--radius-md)', padding: '20px 24px', cursor: 'default'
                  }}
                >
                  <span style={{ fontSize: '2rem' }}>{b.icon}</span>
                  <span className={`badge ${b.color}`}>{b.label}</span>
                  <span style={{ fontSize: '0.7rem', color: 'var(--accent-green)' }}>✓ Verified</span>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Match results summary */}
        {results.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="card">
            <h3 style={{ marginBottom: '20px' }}>🎯 Career Match Summary</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {results.map((r, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <span style={{ fontSize: '1.25rem', width: '30px', flexShrink: 0 }}>{r.icon}</span>
                  <span style={{ width: '160px', font: '0.9rem', fontWeight: 500, color: 'var(--text-secondary)', flexShrink: 0 }}>{r.title}</span>
                  <div className="progress-bar-wrapper" style={{ flex: 1, height: '8px' }}>
                    <motion.div
                      className="progress-bar-fill"
                      initial={{ width: 0 }}
                      animate={{ width: `${r.matchPercentage}%` }}
                      transition={{ delay: 0.7 + i * 0.1, duration: 0.8 }}
                    />
                  </div>
                  <span style={{ fontWeight: 700, fontSize: '0.9rem', width: '40px', textAlign: 'right', flexShrink: 0 }}>{r.matchPercentage}%</span>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* CTA row */}
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '24px' }}>
          <button className="btn btn-primary" onClick={() => navigate('/verify')}>🏅 Earn More Badges</button>
          <button className="btn btn-secondary" onClick={() => navigate('/interview')}>💬 Interview Feedback</button>
          <button className="btn btn-secondary" onClick={() => navigate('/results')}>🎯 View Results</button>
        </div>
      </div>
    </div>
  )
}
