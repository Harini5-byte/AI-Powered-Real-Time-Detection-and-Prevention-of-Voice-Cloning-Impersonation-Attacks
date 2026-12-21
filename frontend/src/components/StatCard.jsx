/**
 * Reusable cybersecurity statistic card for displaying clearly labelled demonstration metrics.
 */
function StatCard({ title, value, note, accent = 'blue', icon }) {
  return (
    <article className={`stat-card stat-card--${accent}`}>
      <div className="stat-card-top">
        <span className="stat-card-title">{title}</span>
        <span className={`stat-card-icon stat-card-icon--${accent}`} aria-hidden="true">
          {icon}
        </span>
      </div>

      <div className="stat-card-value">{value}</div>

      <div className="stat-card-footer">
        <span className="demo-tag">Sample Data</span>
        <span className="stat-card-note">{note}</span>
      </div>
    </article>
  )
}

export default StatCard
