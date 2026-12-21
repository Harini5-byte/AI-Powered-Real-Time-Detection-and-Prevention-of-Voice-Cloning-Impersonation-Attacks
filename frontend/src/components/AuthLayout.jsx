import '../pages/Auth.css'

/**
 * Shared cybersecurity-themed split layout for Login and Register pages.
 */
function AuthLayout({ title, subtitle, children }) {
  return (
    <div className="auth-page">
      <div className="auth-backdrop-glow auth-backdrop-glow--purple" aria-hidden="true" />
      <div className="auth-backdrop-glow auth-backdrop-glow--blue" aria-hidden="true" />

      <div className="auth-shell">
        <aside className="auth-brand-panel" aria-label="Project overview">
          <div className="brand-header">
            <div className="brand-logo" aria-hidden="true">
              <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <linearGradient id="shieldGrad" x1="6" y1="4" x2="42" y2="44" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#a855f7" />
                    <stop offset="100%" stopColor="#38bdf8" />
                  </linearGradient>
                </defs>
                <path
                  d="M24 4L8 10.5V22.5C8 33.1 14.8 42.1 24 45C33.2 42.1 40 33.1 40 22.5V10.5L24 4Z"
                  fill="rgba(124, 58, 237, 0.14)"
                  stroke="url(#shieldGrad)"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />
                <path
                  d="M15 24H18L20.5 17.5L24 30.5L27.5 19.5L30 24H33"
                  stroke="#38bdf8"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div>
              <span className="brand-badge">Voice Security Platform</span>
              <h1 className="brand-name">VoxGuard AI</h1>
            </div>
          </div>

          <p className="brand-project-title">
            AI-Powered Real-Time Detection and Prevention of Voice Cloning Impersonation Attacks
          </p>

          <p className="brand-description">
            Securing live voice communications by analyzing acoustic patterns, calibrating
            spoof-risk confidence, and alerting users before impersonation succeeds.
          </p>

          <ul className="brand-highlights">
            <li>
              <span className="highlight-dot" aria-hidden="true" />
              <div>
                <strong>Real-Time Audio Screening</strong>
                <span>Continuous sliding-window inspection for live speech streams</span>
              </div>
            </li>
            <li>
              <span className="highlight-dot" aria-hidden="true" />
              <div>
                <strong>Calibrated Risk Analysis</strong>
                <span>Signal-quality-aware confidence scoring to reduce false alarms</span>
              </div>
            </li>
            <li>
              <span className="highlight-dot" aria-hidden="true" />
              <div>
                <strong>Preventive Alert Guidance</strong>
                <span>Actionable verification prompts during suspected clone calls</span>
              </div>
            </li>
          </ul>
        </aside>

        <main className="auth-card" aria-labelledby="auth-card-title">
          <div className="auth-card-header">
            <h2 id="auth-card-title" className="auth-title">
              {title}
            </h2>
            <p className="auth-subtitle">{subtitle}</p>
          </div>

          {children}
        </main>
      </div>
    </div>
  )
}

export default AuthLayout
