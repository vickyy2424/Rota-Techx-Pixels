import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

const ALL_SKILLS = [
  'HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Vue.js', 'Angular', 'Next.js',
  'Node.js', 'Python', 'Java', 'C++', 'SQL', 'MongoDB', 'REST APIs', 'GraphQL',
  'Git', 'Docker', 'AWS', 'Linux', 'Testing (Jest)', 'Figma', 'Responsive Design',
  'TypeScript', 'Express.js', 'Redis', 'Kubernetes', 'CI/CD', 'System Design',
  'Data Structures', 'Algorithms', 'OOP', 'Networking', 'Authentication'
]

const STRENGTHS = ['Problem Solving', 'Creativity', 'Communication', 'Leadership', 'Analytical Thinking', 'Teamwork', 'Time Management']
const WEAKNESSES = ['Public Speaking', 'Time Management', 'Perfectionism', 'Delegation', 'Networking', 'Attention to Detail']

const STEPS = ['Skills', 'Interests', 'Strengths', 'Certifications']

export default function ProfilePage() {
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [skills, setSkills] = useState([])
  const [interests, setInterests] = useState('')
  const [strengths, setStrengths] = useState([])
  const [weaknesses, setWeaknesses] = useState([])
  const [certs, setCerts] = useState('')

  const toggleSkill = (s) => setSkills(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s])
  const toggleStrength = (s) => setStrengths(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s])
  const toggleWeakness = (w) => setWeaknesses(prev => prev.includes(w) ? prev.filter(x => x !== w) : [...prev, w])

  const handleFinish = () => {
    localStorage.setItem('sb_profile', JSON.stringify({ skills, interests, strengths, weaknesses, certs }))
    navigate('/processing')
  }

  return (
    <div className="page">
      <div className="container" style={{ maxWidth: '680px' }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div style={{ textAlign: 'center', marginBottom: '36px' }}>
            <h1 className="section-title">Build Your <span className="gradient-text">Profile</span></h1>
            <p style={{ color: 'var(--text-secondary)' }}>Help us understand you better – step {step + 1} of {STEPS.length}</p>
          </div>

          {/* Stepper */}
          <div className="stepper">
            {STEPS.map((label, i) => (
              <React.Fragment key={i}>
                <div className="stepper-item">
                  <div className={`stepper-circle ${i < step ? 'completed' : i === step ? 'active' : ''}`}>
                    {i < step ? '✓' : i + 1}
                  </div>
                  <span className={`stepper-label ${i === step ? 'gradient-text' : ''}`}>{label}</span>
                </div>
                {i < STEPS.length - 1 && <div className={`stepper-line ${i < step ? 'completed' : ''}`} />}
              </React.Fragment>
            ))}
          </div>

          {/* Progress */}
          <div style={{ marginBottom: '32px' }}>
            <div className="progress-bar-wrapper">
              <div className="progress-bar-fill" style={{ width: `${((step) / STEPS.length) * 100}%` }} />
            </div>
          </div>

          {/* Step Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.3 }}
              className="card"
            >
              {/* Step 0: Skills */}
              {step === 0 && (
                <div>
                  <h3 style={{ marginBottom: '8px' }}>🛠 Select Your Skills</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '24px' }}>
                    Choose all skills you currently have ({skills.length} selected)
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                    {ALL_SKILLS.filter((s, i, arr) => arr.indexOf(s) === i).map(skill => (
                      <button key={skill} className={`chip ${skills.includes(skill) ? 'selected' : ''}`} onClick={() => toggleSkill(skill)}>
                        {skills.includes(skill) ? '✓ ' : ''}{skill}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 1: Interests */}
              {step === 1 && (
                <div>
                  <h3 style={{ marginBottom: '8px' }}>🎯 Your Interests & Goals</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '24px' }}>
                    Describe what excites you about tech and your career goals
                  </p>
                  <textarea
                    className="form-input"
                    placeholder="e.g. I love building user interfaces and want to specialize in React and modern web design. My goal is to work at a product company within 1 year..."
                    value={interests}
                    onChange={e => setInterests(e.target.value)}
                    style={{ minHeight: '160px' }}
                  />
                </div>
              )}

              {/* Step 2: Strengths & Weaknesses */}
              {step === 2 && (
                <div>
                  <h3 style={{ marginBottom: '8px' }}>💪 Strengths & Areas to Improve</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '20px' }}>
                    Be honest — this helps tailor your roadmap
                  </p>
                  <div style={{ marginBottom: '20px' }}>
                    <p style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--accent-green)', marginBottom: '10px' }}>✅ STRENGTHS</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                      {STRENGTHS.map(s => (
                        <button key={s} className={`chip ${strengths.includes(s) ? 'selected' : ''}`} onClick={() => toggleStrength(s)}>{s}</button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--accent-amber)', marginBottom: '10px' }}>⚠️ AREAS TO IMPROVE</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                      {WEAKNESSES.map(w => (
                        <button key={w} className={`chip ${weaknesses.includes(w) ? 'selected' : ''}`} onClick={() => toggleWeakness(w)}>{w}</button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Certifications */}
              {step === 3 && (
                <div>
                  <h3 style={{ marginBottom: '8px' }}>🏅 Certifications & Achievements</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '24px' }}>
                    List any certifications, courses, or achievements you've completed
                  </p>
                  <textarea
                    className="form-input"
                    placeholder="e.g. AWS Cloud Practitioner, Responsive Web Design (freeCodeCamp), React Bootcamp Certificate..."
                    value={certs}
                    onChange={e => setCerts(e.target.value)}
                    style={{ minHeight: '160px' }}
                  />
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '28px' }}>
            <button
              className="btn btn-secondary"
              onClick={() => setStep(s => s - 1)}
              disabled={step === 0}
              style={{ opacity: step === 0 ? 0.4 : 1 }}
            >
              ← Back
            </button>
            {step < STEPS.length - 1 ? (
              <button className="btn btn-primary" onClick={() => setStep(s => s + 1)}>
                Next →
              </button>
            ) : (
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="btn btn-primary"
                onClick={handleFinish}
              >
                🚀 Analyze My Profile
              </motion.button>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  )
}
