import { useState } from 'react'
import LoginModal from './LoginModal'
import './LandingPage.css'

const FEATURES = [
  {
    icon: '🗂️',
    title: 'Centralize Case Data',
    desc: 'Every case, owner, and assignee lives in one organized dashboard instead of scattered spreadsheets.',
  },
  {
    icon: '⏱️',
    title: 'Track Deadlines',
    desc: 'See pending days to due date at a glance, with overdue cases flagged automatically.',
  },
  {
    icon: '🚩',
    title: 'Flag & Prioritize',
    desc: 'Mark urgent cases and set priority levels so nothing important slips through the cracks.',
  },
  {
    icon: '🤝',
    title: 'Collaborate as a Team',
    desc: 'Assign cases to the right person and always know who owns what.',
  },
]

const STATS = [
  { value: '100+', label: 'Cases tracked' },
  { value: '24/7', label: 'Deadline visibility' },
  { value: 'Real-time', label: 'Priority & flags' },
]

const TESTIMONIALS = [
  {
    quote: 'Case Management cut our case backlog in half within the first month.',
    name: 'Dana Whitfield',
    role: 'Program Director, Riverside Family Services',
  },
  {
    quote: "Finally a single place where the whole team can see what's overdue.",
    name: 'Marcus Lee',
    role: 'Case Supervisor, Bright Path Services',
  },
]

export default function LandingPage() {
  const [loginOpen, setLoginOpen] = useState(false)

  return (
    <div className="landing">
      <section className="landing-hero">
        <h1>Case Management, built for busy teams</h1>
        <p>
          Organize and manage cases, owners, assignees, and deadlines — all in
          one configurable dashboard.
        </p>
        <div className="landing-hero-actions">
          <button className="cta-primary" onClick={() => setLoginOpen(true)}>
            Log in to your dashboard
          </button>
          <a className="cta-secondary" href="#features">
            See features
          </a>
        </div>
      </section>

      <section className="landing-stats">
        {STATS.map((s) => (
          <div className="stat" key={s.label}>
            <strong>{s.value}</strong>
            <span>{s.label}</span>
          </div>
        ))}
      </section>

      <section className="landing-features" id="features">
        <h2>Everything your team needs to stay on top of cases</h2>
        <div className="feature-grid">
          {FEATURES.map((f) => (
            <div className="feature-card" key={f.title}>
              <div className="feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="landing-testimonials">
        <h2>Trusted by case management teams</h2>
        <div className="testimonial-grid">
          {TESTIMONIALS.map((t) => (
            <blockquote key={t.name}>
              <p>&ldquo;{t.quote}&rdquo;</p>
              <footer>
                <strong>{t.name}</strong>
                <span>{t.role}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      <section className="landing-cta">
        <h2>Ready to get started?</h2>
        <p>Log in to explore your case dashboard.</p>
        <button className="cta-primary" onClick={() => setLoginOpen(true)}>
          Log in
        </button>
      </section>

      <footer className="landing-footer">
        <div className="footer-brand">
          <img src="/logo.png" alt="Case Management logo" />
          <span>Case Management</span>
        </div>
        <div className="footer-contact">
          <p>support@casemanagement.com</p>
          <p>+1 (555) 010-2020</p>
          <p>123 Market Street, Suite 400, San Francisco, CA</p>
        </div>
        <p className="footer-copyright">
          &copy; 2026 Case Management. All rights reserved.
        </p>
      </footer>

      {loginOpen && <LoginModal onClose={() => setLoginOpen(false)} />}
    </div>
  )
}
