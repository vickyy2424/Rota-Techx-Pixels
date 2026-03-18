const express = require('express');
const cors = require('cors');
const jobRoles = require('./data/jobRoles.json');
const quizQuestions = require('./data/quizQuestions.json');

const app = express();
app.use(cors());
app.use(express.json());

// ─── Matching Engine ────────────────────────────────────────────────────────
app.post('/api/match', (req, res) => {
  const { skills = [] } = req.body;
  const userSkillsLower = skills.map(s => s.toLowerCase().trim());

  const results = jobRoles.map(role => {
    const required = role.requiredSkills.map(s => s.toLowerCase());
    const matched = required.filter(s => userSkillsLower.includes(s));
    const missing = required.filter(s => !userSkillsLower.includes(s));
    const matchPct = Math.round((matched.length / required.length) * 100);

    // Readiness level based on match %
    let readinessLevel = 'Beginner';
    if (matchPct >= 80) readinessLevel = 'Expert';
    else if (matchPct >= 60) readinessLevel = 'Advanced';
    else if (matchPct >= 40) readinessLevel = 'Intermediate';
    else if (matchPct >= 20) readinessLevel = 'Beginner';

    return {
      id: role.id,
      title: role.title,
      icon: role.icon,
      description: role.description,
      matchPercentage: matchPct,
      matchedSkills: matched,
      missingSkills: missing,
      nicehaveSkills: role.nicehaveSkills,
      readinessLevel,
      averageSalary: role.averageSalary,
      demandLevel: role.demandLevel
    };
  });

  // Sort by match %
  results.sort((a, b) => b.matchPercentage - a.matchPercentage);
  res.json({ success: true, results });
});

// ─── Roadmap Generator ──────────────────────────────────────────────────────
app.get('/api/roadmap/:roleId', (req, res) => {
  const role = jobRoles.find(r => r.id === req.params.roleId);
  if (!role) return res.status(404).json({ success: false, message: 'Role not found' });

  res.json({
    success: true,
    roleId: role.id,
    title: role.title,
    roadmap: role.roadmap,
    projects: role.projects,
    softSkills: role.softSkills,
    platforms: role.platforms
  });
});

// ─── Job Roles List ─────────────────────────────────────────────────────────
app.get('/api/roles', (req, res) => {
  const summary = jobRoles.map(({ id, title, icon, description, averageSalary, demandLevel }) => ({
    id, title, icon, description, averageSalary, demandLevel
  }));
  res.json({ success: true, roles: summary });
});

// ─── Skills List ────────────────────────────────────────────────────────────
app.get('/api/skills', (req, res) => {
  const allSkills = new Set();
  jobRoles.forEach(role => {
    role.requiredSkills.forEach(s => allSkills.add(s));
    role.nicehaveSkills.forEach(s => allSkills.add(s));
  });
  res.json({ success: true, skills: [...allSkills].sort() });
});

// ─── Quiz Questions ─────────────────────────────────────────────────────────
app.get('/api/quiz', (req, res) => {
  // Return questions without the answer
  const questions = quizQuestions.map(({ id, category, question, options }) => ({
    id, category, question, options
  }));
  res.json({ success: true, questions });
});

app.post('/api/quiz/submit', (req, res) => {
  const { answers = {} } = req.body; // { q1: 2, q2: 0, ... }
  let correct = 0;
  const feedback = quizQuestions.map(q => {
    const userAnswer = answers[q.id];
    const isCorrect = userAnswer === q.answer;
    if (isCorrect) correct++;
    return {
      id: q.id,
      question: q.question,
      yourAnswer: q.options[userAnswer] ?? 'Not answered',
      correctAnswer: q.options[q.answer],
      isCorrect,
      explanation: q.explanation
    };
  });

  const score = Math.round((correct / quizQuestions.length) * 100);
  const passed = score >= 60;

  res.json({
    success: true,
    score,
    correct,
    total: quizQuestions.length,
    passed,
    grade: passed ? 'PASS' : 'FAIL',
    feedback
  });
});

// ─── Interview Feedback Analyzer ────────────────────────────────────────────
app.post('/api/interview-feedback', (req, res) => {
  const { text = '' } = req.body;
  const lower = text.toLowerCase();

  const mistakeKeywords = {
    'nervous': { mistake: 'Showing nervousness during interview', suggestion: 'Practice mock interviews regularly and use deep breathing techniques to stay calm.' },
    'forgot': { mistake: 'Forgetting key points during the answer', suggestion: 'Use the STAR method (Situation, Task, Action, Result) to structure your answers.' },
    'blank': { mistake: 'Going blank when asked a question', suggestion: 'Pause briefly, take a breath, and ask for a moment to collect your thoughts — this is completely acceptable.' },
    'fumbled': { mistake: 'Fumbling during technical questions', suggestion: 'Practice problem-solving out loud. Talk through your thought process even when stuck.' },
    'late': { mistake: 'Arriving late to the interview', suggestion: 'Always arrive 10-15 minutes early. Research the location in advance.' },
    'salary': { mistake: 'Discussing salary without sufficient negotiation knowledge', suggestion: 'Research industry salary standards before the interview using LinkedIn Salary or Glassdoor.' },
    'did not know': { mistake: 'Admitting ignorance without a recovery plan', suggestion: 'Say: "I am not certain, but my approach would be..." to show problem-solving mindset.' },
    "didn't know": { mistake: 'Admitting ignorance without a recovery plan', suggestion: 'Say: "I am not certain, but my approach would be..." to show problem-solving mindset.' },
    'not prepared': { mistake: 'Insufficient preparation for the role', suggestion: 'Research the company thoroughly. Know their products, mission, and recent news.' },
    'unprepared': { mistake: 'Insufficient preparation for the role', suggestion: 'Prepare answers for the top 20 most common interview questions.' },
    'poor communication': { mistake: 'Poor communication or unclear speech', suggestion: 'Practice speaking clearly and concisely. Record yourself and listen back for improvement.' },
    'talked too much': { mistake: 'Rambling or over-explaining answers', suggestion: 'Keep answers to 1-2 minutes. Use bullet points mentally to stay focused.' },
    'too short': { mistake: 'Giving very brief answers without depth', suggestion: 'Elaborate using examples from past experience. Aim for 60–90 second answers.' },
    'rude': { mistake: 'Appearing rude or dismissive to the interviewer', suggestion: 'Always be respectful. Even if you know the answer, listen carefully before responding.' }
  };

  const detected = [];
  Object.entries(mistakeKeywords).forEach(([keyword, data]) => {
    if (lower.includes(keyword)) {
      detected.push(data);
    }
  });

  // Generic analysis based on text length
  const generalSuggestions = [];
  if (lower.includes('confident') || lower.includes('good')) {
    generalSuggestions.push('Great job projecting confidence! Keep reinforcing that positive energy.');
  }
  if (lower.includes('technical') || lower.includes('coding')) {
    generalSuggestions.push('For technical rounds: LeetCode practice and mock system design are highly recommended.');
  }
  if (text.length < 50) {
    generalSuggestions.push('Try to provide more detail in your reflection for better analysis.');
  }

  generalSuggestions.push('Always send a thank-you email within 24 hours of the interview.');
  generalSuggestions.push('Build a habit of journaling after every interview to track improvement.');

  res.json({
    success: true,
    analysisScore: detected.length === 0 ? 85 : Math.max(40, 85 - detected.length * 10),
    mistakes: detected.map(d => d.mistake),
    suggestions: [...detected.map(d => d.suggestion), ...generalSuggestions],
    overallFeedback: detected.length === 0
      ? 'Your interview experience sounds positive! Keep practicing to maintain consistency.'
      : `We identified ${detected.length} area(s) to improve. Focus on the suggestions below.`
  });
});

// ─── Health Check ────────────────────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'SkillBridge API is running 🚀' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ SkillBridge backend running on http://localhost:${PORT}`);
});
