import { Link } from 'react-router-dom'
import DashboardShell from '../components/DashboardShell'

/**
 * Clean UI-only placeholder view for sidebar/quick-action routes planned for future days.
 */
function PlaceholderPage({ title, description, plannedNote }) {
  return (
    <DashboardShell pageTitle="Welcome to VoxGuard AI">
      <section className="placeholder-card" aria-labelledby="placeholder-heading">
        <span className="demo-pill">UI-Only Placeholder</span>
        <h2 id="placeholder-heading" className="placeholder-title">
          {title}
        </h2>
        <p className="placeholder-description">{description}</p>
        <p className="placeholder-note">{plannedNote}</p>

        <div className="placeholder-actions">
          <Link to="/dashboard" className="action-btn action-btn--primary">
            Back to Dashboard
          </Link>
        </div>
      </section>
    </DashboardShell>
  )
}

export default PlaceholderPage
