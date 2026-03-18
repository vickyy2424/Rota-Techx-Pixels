import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import axios from 'axios'

const steps = [
  { icon: '🔍', text: 'Reading your skill profile…' },
  { icon: '⚙️', text: 'Running matching engine…' },
  { icon: '📊', text: 'Calculating skill gaps…' },
  { icon: '🗺️', text: 'Generating your roadmap…' },
  { icon: '✅', text: 'Finalizing results…' }
]

export default function ProcessingPage() {
  const navigate = useNavigate()

  useEffect(() => {
    const profile = JSON.parse(localStorage.getItem('sb_profile') || '{}')
    const skills = profile.skills || []

    const run = async () => {
      try {
        const res = await axios.post('/api/match', { skills })
        localStorage.setItem('sb_results', JSON.stringify(res.data.results))
      } catch {
        // Fallback: generate mock results
        const mock = [
          { id: 'frontend', title: 'Frontend Developer', icon: '🖥️', matchPercentage: 75, missingSkills: ['TypeScript'], readinessLevel: 'Advanced', demandLevel: 'High', averageSalary: '₹6-18 LPA' },
          { id: 'fullstack', title: 'Full Stack Developer', icon: '🔗', matchPercentage: 55, missingSkills: ['SQL', 'MongoDB'], readinessLevel: 'Intermediate', demandLevel: 'Very High', averageSalary: '₹8-25 LPA' }
        ]
        localStorage.setItem('sb_results', JSON.stringify(mock))
      }
      setTimeout(() => navigate('/results'), 500)
    }

    setTimeout(run, 4500) // Let the animation play
  }, [navigate])

  return (
    <div className="page" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ textAlign: 'center', maxWidth: '480px' }}>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          style={{
            width: '100px', height: '100px', borderRadius: '50%',
            background: 'conic-gradient(from 0deg, #6c63ff, #a855f7, #ec4899, #6c63ff)',
            margin: '0 auto 32px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 0 60px rgba(108,99,255,0.5)'
          }}
        >
          <div style={{
            width: '80px', height: '80px', borderRadius: '50%',
            background: 'var(--bg-primary)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '2rem'
          }}>🧠</div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '12px' }}
        >
          Analyzing Your <span className="gradient-text">Profile</span>
        </motion.h1>

        <p style={{ color: 'var(--text-secondary)', marginBottom: '48px' }}>
          Our AI is crunching your skills and finding the perfect career matches…
        </p>

        {/* Animated Steps */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', textAlign: 'left' }}>
          {steps.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.8 + 0.3 }}
              style={{
                display: 'flex', alignItems: 'center', gap: '14px',
                background: 'var(--bg-glass)', border: '1px solid var(--border)',
                borderRadius: 'var(--radius-md)', padding: '14px 18px'
              }}
            >
              <span style={{ fontSize: '1.25rem' }}>{s.icon}</span>
              <span style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>{s.text}</span>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.8 + 1 }}
                style={{ marginLeft: 'auto', color: 'var(--accent-green)', fontSize: '1rem' }}
              >
                ✓
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Progress bar */}
        <div style={{ marginTop: '36px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '8px' }}>
            <span>Analyzing…</span>
            <span>Please wait</span>
          </div>
          <div className="progress-bar-wrapper" style={{ height: '6px' }}>
            <motion.div
              className="progress-bar-fill"
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 4.5, ease: 'easeInOut' }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
