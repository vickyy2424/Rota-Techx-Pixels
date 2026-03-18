import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import axios from 'axios'

const platformIcons = { LeetCode: '💻', GeeksforGeeks: '🟢', TakeUForward: '⚡', Udemy: '🎓', Coursera: '📚', GitHub: '🐙', 'freeCodeCamp': '🔥', Scrimba: '🎨', 'AWS Free Tier': '☁️' }

export default function RoadmapPage() {
  const { roleId } = useParams()
  const navigate = useNavigate()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [completedSteps, setCompletedSteps] = useState(() => JSON.parse(localStorage.getItem(`roadmap_${roleId}`) || '[]'))

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await axios.get(`/api/roadmap/${roleId}`)
        setData(res.data)
      } catch {
        // Fallback for demo
        setData({
          title: 'Frontend Developer', roleId,
          roadmap: [
            { step: 1, title: 'Master HTML & CSS', duration: '4 weeks', resources: ['MDN Web Docs', 'freeCodeCamp'] },
            { step: 2, title: 'JavaScript Fundamentals', duration: '6 weeks', resources: ['javascript.info', 'GeeksforGeeks'] },
            { step: 3, title: 'React.js', duration: '6 weeks', resources: ['React Official Docs', 'TakeUForward'] },
            { step: 4, title: 'Build Projects', duration: '4 weeks', resources: ['GitHub', 'LeetCode'] }
          ],
          projects: ['Personal Portfolio', 'Weather App', 'E-Commerce Page'],
          softSkills: ['Communication', 'Attention to Detail', 'Teamwork'],
          platforms: { practice: ['LeetCode', 'GeeksforGeeks'], learn: ['freeCodeCamp', 'Udemy'], community: ['GitHub', 'Stack Overflow'] }
        })
      }
      setLoading(false)
    }
    fetch()
  }, [roleId])

  const toggleStep = (step) => {
    const updated = completedSteps.includes(step)
      ? completedSteps.filter(s => s !== step)
      : [...completedSteps, step]
    setCompletedSteps(updated)
    localStorage.setItem(`roadmap_${roleId}`, JSON.stringify(updated))
  }

  const completion = data ? Math.round((completedSteps.length / data.roadmap.length) * 100) : 0

  if (loading) return (
    <div className="page" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="loader-ring" />
    </div>
  )

  return (
    <div className="page">
      <div className="container" style={{ maxWidth: '860px' }}>
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: '40px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
            <button className="btn btn-secondary btn-sm" onClick={() => navigate('/results')}>← Back</button>
            <span className="badge badge-purple">Roadmap</span>
          </div>
          <h1 className="section-title">{data.title} <span className="gradient-text">Roadmap</span></h1>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '20px' }}>
            Follow this step-by-step learning path to become job-ready
          </p>
          {/* Overall progress */}
          <div className="card" style={{ padding: '16px 20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
              <span style={{ fontWeight: 600 }}>📊 Roadmap Progress</span>
              <span className="gradient-text" style={{ fontWeight: 800, fontSize: '1.1rem' }}>{completion}%</span>
            </div>
            <div className="progress-bar-wrapper">
              <motion.div className="progress-bar-fill" animate={{ width: `${completion}%` }} transition={{ duration: 0.8 }} />
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '8px' }}>
              {completedSteps.length}/{data.roadmap.length} steps completed
            </p>
          </div>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 280px', gap: '32px', alignItems: 'start' }}>
          {/* Timeline */}
          <div>
            <h2 style={{ fontWeight: 700, marginBottom: '24px', fontSize: '1.1rem', color: 'var(--text-secondary)' }}>🗺️ LEARNING PATH</h2>
            <div className="timeline">
              {data.roadmap.map((item, i) => {
                const done = completedSteps.includes(item.step)
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="timeline-item"
                  >
                    <div className="timeline-dot" style={done ? { background: 'var(--accent-green)' } : {}}>
                      {done ? '✓' : item.step}
                    </div>
                    <div className="timeline-content card" style={{ cursor: 'pointer', flex: 1 }} onClick={() => toggleStep(item.step)}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
                        <div>
                          <h3 style={{ fontSize: '1rem', marginBottom: '4px' }}>{item.title}</h3>
                          <span className="badge badge-purple" style={{ marginBottom: '12px', display: 'inline-block' }}>⏱ {item.duration}</span>
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                            {item.resources.map(r => (
                              <span key={r} className="badge badge-cyan">{platformIcons[r] || '📖'} {r}</span>
                            ))}
                          </div>
                        </div>
                        <div style={{
                          width: '28px', height: '28px', borderRadius: '50%', flexShrink: 0,
                          border: `2px solid ${done ? 'var(--accent-green)' : 'var(--border)'}`,
                          background: done ? 'var(--accent-green)' : 'transparent',
                          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.875rem'
                        }}>
                          {done ? '✓' : ''}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>

          {/* Right sidebar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', position: 'sticky', top: '100px' }}>
            {/* Projects */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="card">
              <h3 style={{ fontSize: '0.95rem', marginBottom: '14px' }}>🛠 Projects to Build</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {data.projects.map((p, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                    <span style={{ color: 'var(--accent-purple)', fontWeight: 700 }}>#{i + 1}</span>
                    {p}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Soft Skills */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="card">
              <h3 style={{ fontSize: '0.95rem', marginBottom: '14px' }}>🤝 Soft Skills</h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {data.softSkills.map(s => <span key={s} className="badge badge-amber">{s}</span>)}
              </div>
            </motion.div>

            {/* Platforms */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="card">
              <h3 style={{ fontSize: '0.95rem', marginBottom: '14px' }}>🌐 Recommended Platforms</h3>
              {Object.entries(data.platforms || {}).map(([cat, plats]) => (
                <div key={cat} style={{ marginBottom: '12px' }}>
                  <p style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 600, marginBottom: '6px' }}>{cat}</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {plats.map(p => <span key={p} className="badge badge-purple">{platformIcons[p] || '🔗'} {p}</span>)}
                  </div>
                </div>
              ))}
            </motion.div>

            <button className="btn btn-primary" style={{ justifyContent: 'center' }} onClick={() => navigate('/verify')}>
              🏅 Verify Skills Now →
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
