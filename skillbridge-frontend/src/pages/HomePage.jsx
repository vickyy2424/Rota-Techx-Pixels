import React, { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiArrowRight, FiTarget, FiMap, FiAward, FiMessageSquare, FiCheckCircle } from 'react-icons/fi'

const features = [
  { icon: '🎯', title: 'Smart Matching', desc: 'AI-powered matching aligns your skills with the best job roles in the industry.' },
  { icon: '🗺️', title: 'Personalized Roadmap', desc: 'Step-by-step learning paths tailored exactly to bridge your skill gaps.' },
  { icon: '🏆', title: 'Skill Verification', desc: 'Earn verified badges through quizzes and certificate uploads.' },
  { icon: '💬', title: 'Interview Coach', desc: 'Get actionable feedback on your interview experience to level up.' },
  { icon: '📊', title: 'Progress Tracking', desc: 'Visual dashboards to monitor your journey from student to professional.' },
  { icon: '☁️', title: 'Multi-Domain Support', desc: 'Covering Frontend, Backend, Full Stack, AWS Cloud, and Software Engineering.' }
]

const stats = [
  { value: '5+', label: 'Career Domains' },
  { value: '50+', label: 'Skills Mapped' },
  { value: '10+', label: 'Learning Resources' },
  { value: '100%', label: 'Free to Use' }
]

export default function HomePage() {
  const navigate = useNavigate()

  return (
    <div style={{ minHeight: '100vh' }}>
      {/* Hero */}
      <section style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', padding: '100px 24px 60px', position: 'relative', zIndex: 1 }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: 'backOut' }}
          >
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              background: 'rgba(108,99,255,0.15)', border: '1px solid rgba(108,99,255,0.3)',
              borderRadius: '9999px', padding: '8px 20px', marginBottom: '24px',
              fontSize: '0.875rem', color: '#a78bfa'
            }}>
              <span>✨</span> Next-Gen Career Intelligence Platform
            </div>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            style={{ fontSize: 'clamp(2.5rem, 7vw, 5rem)', fontWeight: 900, lineHeight: 1.1, marginBottom: '24px' }}
          >
            Bridge Your{' '}
            <span className="gradient-text">Skills</span>
            <br />to Your{' '}
            <span className="gradient-text">Dream Job</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ fontSize: 'clamp(1rem, 2vw, 1.25rem)', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto 40px' }}
          >
            Analyze your skills, discover career paths, and generate a personalized roadmap to reach your professional goals — all in one platform.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}
          >
            <button
              className="btn btn-primary btn-lg"
              onClick={() => navigate('/login')}
              style={{ gap: '10px' }}
            >
              Get Started Free
              <motion.span
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.2, repeat: Infinity }}
              >
                →
              </motion.span>
            </button>
            <button className="btn btn-secondary btn-lg" onClick={() => navigate('/results')}>
              View Demo
            </button>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            style={{
              display: 'flex', justifyContent: 'center', gap: '40px', flexWrap: 'wrap',
              marginTop: '80px', paddingTop: '40px',
              borderTop: '1px solid var(--border)'
            }}
          >
            {stats.map((s, i) => (
              <div key={i} style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '2rem', fontWeight: 900 }} className="gradient-text">{s.value}</div>
                <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginTop: '4px' }}>{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: '80px 24px', position: 'relative', zIndex: 1 }}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ textAlign: 'center', marginBottom: '56px' }}
          >
            <h2 className="section-title">Everything You Need to <span className="gradient-text">Succeed</span></h2>
            <p className="section-subtitle">A complete toolkit designed for ambitious students and early-career professionals</p>
          </motion.div>

          <div className="grid-3">
            {features.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="card"
                style={{ cursor: 'default' }}
              >
                <div style={{ fontSize: '2.5rem', marginBottom: '16px' }}>{f.icon}</div>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '10px' }}>{f.title}</h3>
                <p style={{ fontSize: '0.9rem', lineHeight: 1.7 }}>{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '80px 24px', position: 'relative', zIndex: 1 }}>
        <div className="container">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            style={{
              background: 'linear-gradient(135deg, rgba(108,99,255,0.2), rgba(168,85,247,0.15))',
              border: '1px solid rgba(108,99,255,0.3)',
              borderRadius: '28px',
              padding: '64px 40px',
              textAlign: 'center'
            }}
          >
            <h2 style={{ fontSize: 'clamp(1.75rem, 4vw, 3rem)', fontWeight: 900, marginBottom: '16px' }}>
              Ready to Discover Your <span className="gradient-text">Career Path?</span>
            </h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '36px', fontSize: '1.1rem' }}>
              Join thousands of students who've already charted their path to success
            </p>
            <button className="btn btn-primary btn-lg" onClick={() => navigate('/login')}>
              Start Your Journey →
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
