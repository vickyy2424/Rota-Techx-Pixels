import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

export default function LoginPage() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', age: '', interest: '', resume: null })
  const [errors, setErrors] = useState({})
  const [fileName, setFileName] = useState('')

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.age || form.age < 16 || form.age > 60) e.age = 'Enter a valid age (16–60)'
    if (!form.interest.trim()) e.interest = 'Please enter a career interest'
    return e
  }

  const handleSubmit = (ev) => {
    ev.preventDefault()
    const e = validate()
    if (Object.keys(e).length) { setErrors(e); return }
    localStorage.setItem('sb_user', JSON.stringify({ name: form.name, age: form.age, interest: form.interest }))
    navigate('/profile')
  }

  const handleFile = (ev) => {
    const file = ev.target.files[0]
    if (file) { setForm(p => ({ ...p, resume: file })); setFileName(file.name) }
  }

  return (
    <div className="page">
      <div className="container" style={{ maxWidth: '520px' }}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <div style={{ fontSize: '3rem', marginBottom: '12px' }}>👤</div>
            <h1 className="section-title">Let's Get Started</h1>
            <p style={{ color: 'var(--text-secondary)' }}>Tell us a bit about yourself to personalize your experience</p>
          </div>

          <form className="card" onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* Name */}
            <div className="form-group">
              <label className="form-label">Full Name *</label>
              <input
                className="form-input"
                placeholder="e.g. Arjun Sharma"
                value={form.name}
                onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
              />
              {errors.name && <span style={{ color: 'var(--accent-red)', fontSize: '0.8rem' }}>{errors.name}</span>}
            </div>

            {/* Age */}
            <div className="form-group">
              <label className="form-label">Age *</label>
              <input
                className="form-input"
                type="number"
                placeholder="e.g. 21"
                value={form.age}
                onChange={e => setForm(p => ({ ...p, age: e.target.value }))}
              />
              {errors.age && <span style={{ color: 'var(--accent-red)', fontSize: '0.8rem' }}>{errors.age}</span>}
            </div>

            {/* Career Interest */}
            <div className="form-group">
              <label className="form-label">Career Interest *</label>
              <select
                className="form-input"
                value={form.interest}
                onChange={e => setForm(p => ({ ...p, interest: e.target.value }))}
                style={{ cursor: 'pointer', appearance: 'none' }}
              >
                <option value="">Select your interest…</option>
                <option>Frontend Development</option>
                <option>Backend Development</option>
                <option>Full Stack Development</option>
                <option>Cloud / AWS Engineering</option>
                <option>Software Engineering</option>
              </select>
              {errors.interest && <span style={{ color: 'var(--accent-red)', fontSize: '0.8rem' }}>{errors.interest}</span>}
            </div>

            {/* Resume Upload */}
            <div className="form-group">
              <label className="form-label">Upload Resume (Optional)</label>
              <label style={{
                display: 'flex', alignItems: 'center', gap: '12px', padding: '14px 18px',
                background: 'var(--bg-glass)', border: '1px dashed var(--border)',
                borderRadius: 'var(--radius-md)', cursor: 'pointer', transition: 'var(--transition)'
              }}>
                <input type="file" accept=".pdf,.doc,.docx" onChange={handleFile} style={{ display: 'none' }} />
                <span style={{ fontSize: '1.5rem' }}>📄</span>
                <span style={{ color: fileName ? 'var(--text-primary)' : 'var(--text-muted)', fontSize: '0.9rem' }}>
                  {fileName || 'Click to upload PDF or Word file'}
                </span>
              </label>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn btn-primary"
              type="submit"
              style={{ width: '100%', justifyContent: 'center', padding: '16px' }}
            >
              Continue to Profile →
            </motion.button>
          </form>
        </motion.div>
      </div>
    </div>
  )
}
