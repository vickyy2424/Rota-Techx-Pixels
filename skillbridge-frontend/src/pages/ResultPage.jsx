import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer, Tooltip } from 'recharts'

function MatchCard({ role, index }) {
  const navigate = useNavigate()
  const color = role.matchPercentage >= 70 ? 'var(--accent-green)' : role.matchPercentage >= 40 ? 'var(--accent-amber)' : 'var(--accent-red)'

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="card"
      style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
        <div style={{
          width: '52px', height: '52px', borderRadius: 'var(--radius-md)',
          background: 'rgba(108,99,255,0.15)', display: 'flex', alignItems: 'center',
          justifyContent: 'center', fontSize: '1.75rem', flexShrink: 0
        }}>
          {role.icon}
        </div>
        <div style={{ flex: 1 }}>
          <h3 style={{ fontSize: '1.05rem', marginBottom: '4px' }}>{role.title}</h3>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <span className="badge badge-purple">{role.demandLevel} Demand</span>
            <span className="badge badge-cyan">{role.averageSalary}</span>
          </div>
        </div>
        <div style={{ textAlign: 'center', flexShrink: 0 }}>
          <div style={{ fontSize: '1.75rem', fontWeight: 900, color }}>{role.matchPercentage}%</div>
          <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>Match</div>
        </div>
      </div>

      {/* Progress Bar */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '6px' }}>
          <span>Skill Match</span>
          <span style={{ color }}>{role.readinessLevel}</span>
        </div>
        <div className="progress-bar-wrapper">
          <motion.div
            className="progress-bar-fill"
            initial={{ width: 0 }}
            animate={{ width: `${role.matchPercentage}%` }}
            transition={{ duration: 1.2, delay: index * 0.1 + 0.3, ease: 'easeOut' }}
            style={{ background: `linear-gradient(90deg, ${color}, ${color}88)` }}
          />
        </div>
      </div>

      {/* Missing Skills */}
      {role.missingSkills && role.missingSkills.length > 0 && (
        <div>
          <p style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-muted)', marginBottom: '8px' }}>⚠️ MISSING SKILLS</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {role.missingSkills.slice(0, 5).map(s => (
              <span key={s} className="badge badge-red">{s}</span>
            ))}
            {role.missingSkills.length > 5 && (
              <span className="badge badge-amber">+{role.missingSkills.length - 5} more</span>
            )}
          </div>
        </div>
      )}

      {/* Actions */}
      <div style={{ display: 'flex', gap: '10px', marginTop: '4px' }}>
        <button
          className="btn btn-primary btn-sm"
          style={{ flex: 1, justifyContent: 'center' }}
          onClick={() => navigate(`/roadmap/${role.id}`)}
        >
          View Roadmap →
        </button>
        <button
          className="btn btn-secondary btn-sm"
          onClick={() => navigate('/verify')}
        >
          Verify Skills
        </button>
      </div>
    </motion.div>
  )
}

export default function ResultPage() {
  const navigate = useNavigate()
  const [results, setResults] = useState([])
  const [topRole, setTopRole] = useState(null)
  const user = JSON.parse(localStorage.getItem('sb_user') || '{}')

  useEffect(() => {
    const r = JSON.parse(localStorage.getItem('sb_results') || '[]')
    setResults(r)
    if (r.length) setTopRole(r[0])
  }, [])

  // Radar chart data from top role
  const radarData = topRole
    ? [
        { subject: 'Match', A: topRole.matchPercentage },
        { subject: 'Readiness', A: topRole.readinessLevel === 'Expert' ? 95 : topRole.readinessLevel === 'Advanced' ? 75 : topRole.readinessLevel === 'Intermediate' ? 50 : 25 },
        { subject: 'Skills', A: (topRole.matchedSkills?.length || 0) * 10 },
        { subject: 'Demand', A: topRole.demandLevel === 'Very High' ? 95 : 70 },
        { subject: 'Salary', A: 72 },
      ]
    : []

  return (
    <div className="page">
      <div className="container">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} style={{ marginBottom: '48px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
            <div>
              <h1 className="section-title">
                Your Results, <span className="gradient-text">{user.name || 'Explorer'}</span> 🎯
              </h1>
              <p className="section-subtitle" style={{ marginBottom: 0 }}>Here are your best-matched career paths based on your profile</p>
            </div>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button className="btn btn-secondary btn-sm" onClick={() => navigate('/progress')}>📊 Dashboard</button>
              <button className="btn btn-secondary btn-sm" onClick={() => navigate('/interview')}>💬 Interview Coach</button>
            </div>
          </div>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '32px', alignItems: 'start' }}>
          {/* Left: Results List */}
          <div>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '20px', color: 'var(--text-secondary)' }}>
              🎯 Recommended Job Roles ({results.length})
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {results.length === 0 ? (
                <div className="card" style={{ textAlign: 'center', padding: '48px' }}>
                  <p>No results yet. <button className="btn btn-primary btn-sm" onClick={() => navigate('/login')}>Analyze Profile</button></p>
                </div>
              ) : (
                results.map((role, i) => <MatchCard key={role.id} role={role} index={i} />)
              )}
            </div>
          </div>

          {/* Right: Radar Chart + Summary */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', position: 'sticky', top: '100px' }}>
            {topRole && (
              <>
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.4 }} className="card">
                  <h3 style={{ fontSize: '0.95rem', marginBottom: '16px' }}>📈 Skill Readiness Radar</h3>
                  <ResponsiveContainer width="100%" height={200}>
                    <RadarChart data={radarData}>
                      <PolarGrid stroke="rgba(255,255,255,0.1)" />
                      <PolarAngleAxis dataKey="subject" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} />
                      <Radar name="You" dataKey="A" stroke="#6c63ff" fill="#6c63ff" fillOpacity={0.3} />
                      <Tooltip contentStyle={{ background: 'var(--bg-secondary)', border: '1px solid var(--border)', borderRadius: '8px' }} />
                    </RadarChart>
                  </ResponsiveContainer>
                </motion.div>

                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="card">
                  <h3 style={{ fontSize: '0.95rem', marginBottom: '16px' }}>🏆 Top Pick</h3>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: '2.5rem', marginBottom: '8px' }}>{topRole.icon}</div>
                    <div style={{ fontWeight: 700, marginBottom: '4px' }}>{topRole.title}</div>
                    <div className="badge badge-green" style={{ margin: '0 auto 16px' }}>{topRole.matchPercentage}% Match</div>
                    <button
                      className="btn btn-primary btn-sm"
                      style={{ width: '100%', justifyContent: 'center' }}
                      onClick={() => navigate(`/roadmap/${topRole.id}`)}
                    >
                      Start Roadmap →
                    </button>
                  </div>
                </motion.div>

                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="card">
                  <h3 style={{ fontSize: '0.95rem', marginBottom: '12px' }}>🚀 Quick Actions</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <button className="btn btn-secondary btn-sm" style={{ justifyContent: 'flex-start' }} onClick={() => navigate('/verify')}>
                      🏅 Verify My Skills
                    </button>
                    <button className="btn btn-secondary btn-sm" style={{ justifyContent: 'flex-start' }} onClick={() => navigate('/progress')}>
                      📊 View Progress
                    </button>
                    <button className="btn btn-secondary btn-sm" style={{ justifyContent: 'flex-start' }} onClick={() => navigate('/interview')}>
                      💬 Interview Feedback
                    </button>
                    <button className="btn btn-secondary btn-sm" style={{ justifyContent: 'flex-start' }} onClick={() => navigate('/profile')}>
                      ✏️ Update Profile
                    </button>
                  </div>
                </motion.div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
