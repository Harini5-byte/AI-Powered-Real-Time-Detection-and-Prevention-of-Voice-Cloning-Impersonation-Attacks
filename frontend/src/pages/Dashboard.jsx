import { useState } from 'react'
import { Link } from 'react-router-dom'
import DashboardShell from '../components/DashboardShell'
import StatCard from '../components/StatCard'

const DEMO_STATS = [
  {
    id: 'total',
    title: 'Total Audio Analysed',
    value: '128',
    note: 'Demo placeholder count',
    accent: 'blue',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
        <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
        <line x1="12" y1="19" x2="12" y2="22" />
      </svg>
    ),
  },
  {
    id: 'genuine',
    title: 'Genuine Audio',
    value: '104',
    note: 'Demo placeholder count',
    accent: 'green',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <polyline points="9 12 11.5 14.5 15.5 10" />
      </svg>
    ),
  },
  {
    id: 'cloned',
    title: 'Potentially Cloned Audio',
    value: '16',
    note: 'Demo placeholder count',
    accent: 'purple',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
        <line x1="12" y1="9" x2="12" y2="13" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
    ),
  },
  {
    id: 'pending',
    title: 'Pending Analysis',
    value: '8',
    note: 'Demo placeholder count',
    accent: 'amber',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="9" />
        <polyline points="12 7 12 12 15 15" />
      </svg>
    ),
  },
]

const SAMPLE_RECENT_ANALYSES = [
  {
    id: 'sample-1',
    fileName: 'call_verification_sample_01.wav',
    uploadDate: '2026-12-14 14:20',
    status: 'Completed',
    result: 'Genuine (Sample)',
    resultTone: 'genuine',
  },
  {
    id: 'sample-2',
    fileName: 'finance_callback_demo.mp3',
    uploadDate: '2026-12-14 11:05',
    status: 'Completed',
    result: 'Potentially Cloned (Sample)',
    resultTone: 'cloned',
  },
  {
    id: 'sample-3',
    fileName: 'support_desk_clip_03.wav',
    uploadDate: '2026-12-13 17:42',
    status: 'Completed',
    result: 'Genuine (Sample)',
    resultTone: 'genuine',
  },
  {
    id: 'sample-4',
    fileName: 'voicemail_review_sample.m4a',
    uploadDate: '2026-12-13 09:15',
    status: 'Pending',
    result: 'Awaiting Analysis (Sample)',
    resultTone: 'pending',
  },
  {
    id: 'sample-5',
    fileName: 'executive_brief_demo.wav',
    uploadDate: '2026-12-12 16:50',
    status: 'Completed',
    result: 'Potentially Cloned (Sample)',
    resultTone: 'cloned',
  },
]

function Dashboard() {
  const [selectedRecord, setSelectedRecord] = useState(null)

  return (
    <DashboardShell pageTitle="Welcome to VoxGuard AI">
      <section className="demo-banner" aria-label="Demonstration data notice">
        <div className="demo-banner-content">
          <span className="demo-pill">Demonstration Data</span>
          <p>
            All statistics and recent activity rows shown here are sample placeholder values for
            frontend UI preview only. Real audio processing and AI detection are not connected yet.
          </p>
        </div>
      </section>

      <section className="quick-actions-bar" aria-label="Quick actions">
        <div>
          <h2 className="section-heading">Monitoring Overview</h2>
          <p className="section-subheading">
            Sample summary of voice screening activity and quick navigation shortcuts.
          </p>
        </div>

        <div className="quick-actions-buttons">
          <Link to="/upload" className="action-btn action-btn--primary">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="17 8 12 3 7 8" />
              <line x1="12" y1="3" x2="12" y2="15" />
            </svg>
            <span>Upload New Audio</span>
          </Link>

          <Link to="/history" className="action-btn action-btn--secondary">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <polyline points="12 7 12 12 15.5 14" />
            </svg>
            <span>View Analysis History</span>
          </Link>
        </div>
      </section>

      <section className="stats-grid" aria-label="Dashboard statistics (sample data)">
        {DEMO_STATS.map((stat) => (
          <StatCard
            key={stat.id}
            title={stat.title}
            value={stat.value}
            note={stat.note}
            accent={stat.accent}
            icon={stat.icon}
          />
        ))}
      </section>

      <section className="recent-analysis-card" aria-labelledby="recent-analysis-heading">
        <div className="card-header-row">
          <div>
            <h2 id="recent-analysis-heading" className="section-heading">
              Recent Analysis
            </h2>
            <p className="section-subheading">
              Sample audio screening entries for UI layout verification.
            </p>
          </div>
          <span className="demo-pill">Sample Records</span>
        </div>

        {selectedRecord && (
          <div className="details-notice" role="status">
            <div>
              <strong>UI-Only Details Preview:</strong>{' '}
              <code>{selectedRecord.fileName}</code> ({selectedRecord.uploadDate}) — Status:{' '}
              <strong>{selectedRecord.status}</strong>, Sample Label:{' '}
              <strong>{selectedRecord.result}</strong>. Detailed spectral &amp; risk reports will
              be connected in later phases.
            </div>
            <button
              type="button"
              className="details-close-btn"
              onClick={() => setSelectedRecord(null)}
            >
              Close
            </button>
          </div>
        )}

        <div className="table-scroll">
          <table className="analysis-table">
            <thead>
              <tr>
                <th>Audio File Name</th>
                <th>Upload Date</th>
                <th>Analysis Status</th>
                <th>Demo Result (Sample)</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {SAMPLE_RECENT_ANALYSES.map((row) => (
                <tr key={row.id}>
                  <td className="file-name-cell">{row.fileName}</td>
                  <td>{row.uploadDate}</td>
                  <td>
                    <span
                      className={`status-badge status-badge--${
                        row.status === 'Completed' ? 'completed' : 'pending'
                      }`}
                    >
                      {row.status}
                    </span>
                  </td>
                  <td>
                    <span className={`result-badge result-badge--${row.resultTone}`}>
                      {row.result}
                    </span>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="table-action-btn"
                      onClick={() => setSelectedRecord(row)}
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </DashboardShell>
  )
}

export default Dashboard
