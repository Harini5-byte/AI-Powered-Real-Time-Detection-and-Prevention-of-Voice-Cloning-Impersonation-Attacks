import { Link } from 'react-router-dom'

/**
 * Top dashboard header featuring mobile menu trigger, welcome title, and user profile link.
 */
function DashboardHeader({ onMenuToggle, pageTitle = 'Welcome to VoxGuard AI' }) {
  return (
    <header className="dashboard-header">
      <div className="header-left">
        <button
          type="button"
          className="mobile-menu-btn"
          onClick={onMenuToggle}
          aria-label="Open navigation menu"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>

        <div>
          <h1 className="header-title">{pageTitle}</h1>
          <p className="header-subtitle">
            AI-Powered Real-Time Voice Cloning Impersonation Detection • Demonstration UI
          </p>
        </div>
      </div>

      <Link to="/profile" className="header-profile" aria-label="Open user profile">
        <div className="profile-badge" aria-hidden="true">
          SA
        </div>
        <div className="profile-info">
          <span className="profile-name">Security Analyst</span>
          <span className="profile-role">Frontend Preview</span>
        </div>
      </Link>
    </header>
  )
}

export default DashboardHeader
