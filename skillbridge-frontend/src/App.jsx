import React from 'react'
import { BrowserRouter, Routes, Route, useNavigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FiBriefcase } from 'react-icons/fi'

import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import ProfilePage from './pages/ProfilePage'
import ProcessingPage from './pages/ProcessingPage'
import ResultPage from './pages/ResultPage'
import RoadmapPage from './pages/RoadmapPage'
import VerificationPage from './pages/VerificationPage'
import ProgressDashboard from './pages/ProgressDashboard'
import InterviewPage from './pages/InterviewPage'

function Navbar() {
  const navigate = useNavigate()
  const location = useLocation()
  const isHome = location.pathname === '/'

  return (
    <nav className="navbar">
      <div className="navbar-brand" onClick={() => navigate('/')}>
        <span className="navbar-logo">🌉</span>
        <span>Skill<span className="gradient-text">Bridge</span></span>
      </div>
      {!isHome && (
        <button className="btn btn-secondary btn-sm" onClick={() => navigate('/')}>
          ← Home
        </button>
      )}
    </nav>
  )
}

function BgDecoration() {
  return (
    <div className="bg-decoration">
      <div className="bg-orb bg-orb-1" />
      <div className="bg-orb bg-orb-2" />
      <div className="bg-orb bg-orb-3" />
    </div>
  )
}

const pageVariants = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.25 } }
}

function AnimatedPage({ children }) {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      {children}
    </motion.div>
  )
}

function AppRoutes() {
  const location = useLocation()
  return (
    <>
      <BgDecoration />
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<AnimatedPage><HomePage /></AnimatedPage>} />
          <Route path="/login" element={<AnimatedPage><LoginPage /></AnimatedPage>} />
          <Route path="/profile" element={<AnimatedPage><ProfilePage /></AnimatedPage>} />
          <Route path="/processing" element={<AnimatedPage><ProcessingPage /></AnimatedPage>} />
          <Route path="/results" element={<AnimatedPage><ResultPage /></AnimatedPage>} />
          <Route path="/roadmap/:roleId" element={<AnimatedPage><RoadmapPage /></AnimatedPage>} />
          <Route path="/verify" element={<AnimatedPage><VerificationPage /></AnimatedPage>} />
          <Route path="/progress" element={<AnimatedPage><ProgressDashboard /></AnimatedPage>} />
          <Route path="/interview" element={<AnimatedPage><InterviewPage /></AnimatedPage>} />
        </Routes>
      </AnimatePresence>
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}
