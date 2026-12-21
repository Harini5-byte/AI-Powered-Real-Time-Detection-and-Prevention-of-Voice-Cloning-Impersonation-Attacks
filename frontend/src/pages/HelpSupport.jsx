import { useState } from 'react'
import { Link } from 'react-router-dom'
import DashboardShell from '../components/DashboardShell'
import { isValidEmail } from '../utils/validation'
import './HelpSupport.css'

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Account & Workspace UI',
    badge: 'Frontend Demo',
    description:
      'Navigate Login, Register, User Profile, and Settings screens built with React functional components and client-side validation.',
  },
  {
    step: '02',
    title: 'Audio File Validation',
    badge: 'Frontend Demo',
    description:
      'Select or drop a WAV, MP3, or M4A recording (up to 20 MB) on the Upload Audio page. Validation runs locally in your browser.',
  },
  {
    step: '03',
    title: 'Analysis Stage Simulation',
    badge: 'Frontend Demo',
    description:
      'Preview the 5-stage analysis timeline on the Audio Analysis page using a controlled UI demonstration animation.',
  },
  {
    step: '04',
    title: 'Backend AI & Alerts Integration',
    badge: 'Future Integration',
    description:
      'Server-side audio preprocessing, feature extraction, AI clone detection scoring, and database history persistence will connect in upcoming phases.',
  },
]

const FAQ_ITEMS = [
  {
    id: 'faq-1',
    question: 'Is real AI voice cloning detection currently active?',
    answer:
      'No. This application is currently in the frontend UI stage. All metrics, history logs, and analysis stages are demonstration previews—no backend server, CNN model inference, or live audio classification is connected yet.',
  },
  {
    id: 'faq-2',
    question: 'Which audio formats and file sizes are supported on Upload Audio?',
    answer:
      'The Upload Audio page validates .wav, .mp3, and .m4a files up to a maximum size of 20 MB. Unsupported formats or oversized files trigger an inline validation error before submission.',
  },
  {
    id: 'faq-3',
    question: 'Why are Dashboard and Analysis History records labelled DEMO DATA?',
    answer:
      'All counts and screening rows are static mock data created to verify layout, search, and status filtering on the frontend. They do not represent real voice recordings or model predictions.',
  },
  {
    id: 'faq-4',
    question: 'Are uploaded audio files or profile edits saved to a database?',
    answer:
      'No. File selections, profile edits, settings preferences, and support inquiries remain strictly in local browser React state during this frontend-only phase.',
  },
  {
    id: 'faq-5',
    question: 'How will VoxGuard AI protect users once the backend is connected?',
    answer:
      'When integrated with backend modules, VoxGuard AI will screen speech windows, calibrate confidence using audio signal quality, and display preventive verification prompts before sensitive actions occur.',
  },
]

const INITIAL_CONTACT_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

function validateContactForm(values) {
  const errors = {}
  const trimmedName = values.name.trim()
  const trimmedEmail = values.email.trim()
  const trimmedSubject = values.subject.trim()
  const trimmedMessage = values.message.trim()

  if (!trimmedName) {
    errors.name = 'Name is required.'
  } else if (trimmedName.length < 2) {
    errors.name = 'Name must be at least 2 characters.'
  }

  if (!trimmedEmail) {
    errors.email = 'Email address is required.'
  } else if (!isValidEmail(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!trimmedSubject) {
    errors.subject = 'Subject is required.'
  } else if (trimmedSubject.length < 3) {
    errors.subject = 'Subject must be at least 3 characters.'
  }

  if (!trimmedMessage) {
    errors.message = 'Message is required.'
  } else if (trimmedMessage.length < 10) {
    errors.message = 'Message must be at least 10 characters.'
  }

  return errors
}

function HelpSupport() {
  const [openFaqId, setOpenFaqId] = useState('faq-1')
  const [contactForm, setContactForm] = useState(INITIAL_CONTACT_FORM)
  const [contactErrors, setContactErrors] = useState({})
  const [submitConfirmation, setSubmitConfirmation] = useState('')

  const handleFaqToggle = (id) => {
    setOpenFaqId((prev) => (prev === id ? null : id))
  }

  const handleContactChange = (event) => {
    const { name, value } = event.target

    setContactForm((prev) => ({
      ...prev,
      [name]: value,
    }))

    if (contactErrors[name]) {
      setContactErrors((prev) => ({ ...prev, [name]: '' }))
    }

    if (submitConfirmation) {
      setSubmitConfirmation('')
    }
  }

  const handleContactSubmit = (event) => {
    event.preventDefault()

    const errors = validateContactForm(contactForm)
    if (Object.keys(errors).length > 0) {
      setContactErrors(errors)
      setSubmitConfirmation('')
      return
    }

    const senderName = contactForm.name.trim()
    setContactErrors({})
    setContactForm(INITIAL_CONTACT_FORM)
    setSubmitConfirmation(
      `Thank you, ${senderName}. Your support inquiry was validated and recorded in local UI preview mode (no external API or email backend connected).`,
    )
  }

  return (
    <DashboardShell pageTitle="Help & Support">
      <section className="demo-banner" aria-label="Frontend demonstration notice">
        <div className="demo-banner-content">
          <span className="demo-pill">Frontend Documentation &amp; UI Demo</span>
          <p>
            This guide documents the VoxGuard AI frontend workspace. All interactive checks
            currently operate locally in the browser; real AI voice cloning detection and backend
            APIs will be integrated in later phases.
          </p>
        </div>
      </section>

      {/* Project Introduction */}
      <section className="help-hero-card" aria-labelledby="intro-heading">
        <div className="help-hero-main">
          <span className="demo-pill">About VoxGuard AI</span>
          <h2 id="intro-heading" className="help-hero-title">
            AI-Powered Real-Time Detection and Prevention of Voice Cloning Impersonation Attacks
          </h2>
          <p className="help-hero-text">
            VoxGuard AI is a voice security platform designed to help organizations and individuals
            identify suspected AI-cloned speech during voice communications and verify caller
            identity before financial transfers or sensitive credential sharing take place.
          </p>
        </div>

        <div className="help-scope-cards">
          <div className="scope-box scope-box--demo">
            <strong>Current Phase (Frontend UI Demo)</strong>
            <span>
              Interactive authentication UI, dashboard metrics preview, local WAV/MP3/M4A file
              validation, animated stage preview, mock history filtering, and profile/settings UI.
            </span>
          </div>
          <div className="scope-box scope-box--future">
            <strong>Future Phase (Backend &amp; AI Integration)</strong>
            <span>
              Live audio stream capture, spectral feature extraction, trained AI detection model
              inference, calibrated risk scoring, and persistent incident storage.
            </span>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="help-section-card" aria-labelledby="how-it-works-heading">
        <div className="help-section-header">
          <div>
            <h2 id="how-it-works-heading" className="section-heading">
              How It Works (Frontend Demonstration Workflow)
            </h2>
            <p className="section-subheading">
              Walkthrough of the current UI workflow and how future backend detection will plug in.
            </p>
          </div>
          <Link to="/upload" className="action-btn action-btn--secondary">
            Try Upload UI
          </Link>
        </div>

        <div className="workflow-grid">
          {WORKFLOW_STEPS.map((item) => (
            <article key={item.step} className="workflow-card">
              <div className="workflow-card-top">
                <span className="workflow-step-num">{item.step}</span>
                <span
                  className={`workflow-badge ${
                    item.badge === 'Future Integration'
                      ? 'workflow-badge--future'
                      : 'workflow-badge--demo'
                  }`}
                >
                  {item.badge}
                </span>
              </div>
              <h3 className="workflow-card-title">{item.title}</h3>
              <p className="workflow-card-desc">{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Audio Guidelines & Privacy/Security */}
      <div className="help-two-col">
        <section className="help-section-card" aria-labelledby="guidelines-heading">
          <h2 id="guidelines-heading" className="section-heading">
            Audio Upload Guidelines
          </h2>
          <p className="section-subheading">
            Requirements enforced by client-side validation on the Upload Audio screen.
          </p>

          <ul className="help-info-list">
            <li>
              <strong>Supported Formats:</strong> <code>.wav</code>, <code>.mp3</code>, and{' '}
              <code>.m4a</code> audio files.
            </li>
            <li>
              <strong>Maximum File Size:</strong> <code>20 MB</code> per audio file (validated
              locally before proceeding to the demo analysis screen).
            </li>
            <li>
              <strong>Recommended Clarity:</strong> Clear single-speaker voice recordings with
              minimal clipping or heavy distortion help future acoustic feature extraction.
            </li>
            <li>
              <strong>Current Behavior:</strong> Selected files stay in browser memory only and are
              never transmitted to an external server in this UI phase.
            </li>
          </ul>
        </section>

        <section className="help-section-card" aria-labelledby="privacy-heading">
          <h2 id="privacy-heading" className="section-heading">
            Privacy &amp; Security Commitments
          </h2>
          <p className="section-subheading">
            Design guardrails guiding VoxGuard AI across frontend and planned backend modules.
          </p>

          <ul className="help-info-list">
            <li>
              <strong>Consent-First Audio Handling:</strong> Live monitoring is designed to require
              explicit user activation and clear recording indicators.
            </li>
            <li>
              <strong>Data Minimization:</strong> Incident history prioritizes structured metadata
              over unnecessary raw audio archival by default.
            </li>
            <li>
              <strong>Transparent Uncertainty:</strong> AI scores are intended as assistive risk
              signals with human verification prompts—not absolute proof.
            </li>
            <li>
              <strong>Local UI Isolation:</strong> Demo data, profile edits, and settings in this
              preview are not sent to any third-party endpoint.
            </li>
          </ul>
        </section>
      </div>

      {/* FAQ Accordion */}
      <section className="help-section-card" aria-labelledby="faq-heading">
        <div className="help-section-header">
          <div>
            <h2 id="faq-heading" className="section-heading">
              Frequently Asked Questions
            </h2>
            <p className="section-subheading">
              Select a question to expand or collapse details about the VoxGuard AI frontend.
            </p>
          </div>
        </div>

        <div className="faq-list">
          {FAQ_ITEMS.map((item) => {
            const isExpanded = openFaqId === item.id
            return (
              <div
                key={item.id}
                className={`faq-item ${isExpanded ? 'is-open' : ''}`}
              >
                <button
                  type="button"
                  id={`${item.id}-btn`}
                  className="faq-trigger"
                  aria-expanded={isExpanded}
                  aria-controls={`${item.id}-panel`}
                  onClick={() => handleFaqToggle(item.id)}
                >
                  <span>{item.question}</span>
                  <svg
                    className="faq-chevron"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>

                {isExpanded && (
                  <div
                    id={`${item.id}-panel`}
                    role="region"
                    aria-labelledby={`${item.id}-btn`}
                    className="faq-panel"
                  >
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </section>

      {/* Contact Support Form */}
      <section className="help-section-card" aria-labelledby="contact-heading">
        <div className="help-section-header">
          <div>
            <h2 id="contact-heading" className="section-heading">
              Contact Support
            </h2>
            <p className="section-subheading">
              Submit feedback or questions (validated and confirmed in local UI state only).
            </p>
          </div>
          <span className="demo-pill">Local UI Preview</span>
        </div>

        <form className="contact-form" onSubmit={handleContactSubmit} noValidate>
          <div className="contact-form-row">
            <div className="help-field-group">
              <label htmlFor="support-name" className="help-label">
                Name
              </label>
              <input
                id="support-name"
                name="name"
                type="text"
                className={`help-input ${contactErrors.name ? 'has-error' : ''}`}
                value={contactForm.name}
                onChange={handleContactChange}
                placeholder="Your full name"
                aria-invalid={Boolean(contactErrors.name)}
                aria-describedby={contactErrors.name ? 'support-name-error' : undefined}
              />
              {contactErrors.name && (
                <p id="support-name-error" className="help-error" role="alert">
                  {contactErrors.name}
                </p>
              )}
            </div>

            <div className="help-field-group">
              <label htmlFor="support-email" className="help-label">
                Email
              </label>
              <input
                id="support-email"
                name="email"
                type="email"
                className={`help-input ${contactErrors.email ? 'has-error' : ''}`}
                value={contactForm.email}
                onChange={handleContactChange}
                placeholder="you@organization.com"
                aria-invalid={Boolean(contactErrors.email)}
                aria-describedby={contactErrors.email ? 'support-email-error' : undefined}
              />
              {contactErrors.email && (
                <p id="support-email-error" className="help-error" role="alert">
                  {contactErrors.email}
                </p>
              )}
            </div>
          </div>

          <div className="help-field-group">
            <label htmlFor="support-subject" className="help-label">
              Subject
            </label>
            <input
              id="support-subject"
              name="subject"
              type="text"
              className={`help-input ${contactErrors.subject ? 'has-error' : ''}`}
              value={contactForm.subject}
              onChange={handleContactChange}
              placeholder="Brief summary of your question or issue"
              aria-invalid={Boolean(contactErrors.subject)}
              aria-describedby={contactErrors.subject ? 'support-subject-error' : undefined}
            />
            {contactErrors.subject && (
              <p id="support-subject-error" className="help-error" role="alert">
                {contactErrors.subject}
              </p>
            )}
          </div>

          <div className="help-field-group">
            <label htmlFor="support-message" className="help-label">
              Message
            </label>
            <textarea
              id="support-message"
              name="message"
              rows={4}
              className={`help-input help-textarea ${
                contactErrors.message ? 'has-error' : ''
              }`}
              value={contactForm.message}
              onChange={handleContactChange}
              placeholder="Describe how we can help..."
              aria-invalid={Boolean(contactErrors.message)}
              aria-describedby={contactErrors.message ? 'support-message-error' : undefined}
            />
            {contactErrors.message && (
              <p id="support-message-error" className="help-error" role="alert">
                {contactErrors.message}
              </p>
            )}
          </div>

          {submitConfirmation && (
            <div className="help-success-banner" role="status">
              {submitConfirmation}
            </div>
          )}

          <div className="contact-actions">
            <button type="submit" className="action-btn action-btn--primary">
              Send Message
            </button>
          </div>
        </form>
      </section>
    </DashboardShell>
  )
}

export default HelpSupport
