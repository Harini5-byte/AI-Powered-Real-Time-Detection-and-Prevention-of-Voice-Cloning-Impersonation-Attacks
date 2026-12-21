import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import DashboardShell from '../components/DashboardShell'
import './AnalysisHistory.css'

const STATUS_OPTIONS = ['All', 'Completed', 'Pending', 'Failed']

const MOCK_ANALYSIS_RECORDS = [
  {
    id: 'rec-001',
    fileName: 'ceo_wire_request_demo.wav',
    analysisDate: '2026-12-21 09:42',
    fileSize: '3.4 MB',
    format: 'WAV',
    status: 'Completed',
    classification: 'Potentially Cloned (DEMO DATA)',
    classificationTone: 'cloned',
  },
  {
    id: 'rec-002',
    fileName: 'customer_support_call_02.mp3',
    analysisDate: '2026-12-20 17:15',
    fileSize: '1.8 MB',
    format: 'MP3',
    status: 'Completed',
    classification: 'Genuine (DEMO DATA)',
    classificationTone: 'genuine',
  },
  {
    id: 'rec-003',
    fileName: 'hr_onboarding_clip.m4a',
    analysisDate: '2026-12-20 14:08',
    fileSize: '2.6 MB',
    format: 'M4A',
    status: 'Pending',
    classification: 'Pending (DEMO DATA)',
    classificationTone: 'pending',
  },
  {
    id: 'rec-004',
    fileName: 'vendor_invoice_check.wav',
    analysisDate: '2026-12-19 19:30',
    fileSize: '4.1 MB',
    format: 'WAV',
    status: 'Completed',
    classification: 'Genuine (DEMO DATA)',
    classificationTone: 'genuine',
  },
  {
    id: 'rec-005',
    fileName: 'branch_manager_voicemail.mp3',
    analysisDate: '2026-12-19 11:22',
    fileSize: '2.1 MB',
    format: 'MP3',
    status: 'Completed',
    classification: 'Potentially Cloned (DEMO DATA)',
    classificationTone: 'cloned',
  },
  {
    id: 'rec-006',
    fileName: 'helpdesk_reset_call.wav',
    analysisDate: '2026-12-18 16:45',
    fileSize: '5.2 MB',
    format: 'WAV',
    status: 'Failed',
    classification: 'Unavailable (DEMO DATA)',
    classificationTone: 'failed',
  },
  {
    id: 'rec-007',
    fileName: 'finance_approval_sample.m4a',
    analysisDate: '2026-12-18 10:12',
    fileSize: '1.4 MB',
    format: 'M4A',
    status: 'Pending',
    classification: 'Pending (DEMO DATA)',
    classificationTone: 'pending',
  },
  {
    id: 'rec-008',
    fileName: 'security_audit_greeting.wav',
    analysisDate: '2026-12-17 15:05',
    fileSize: '2.9 MB',
    format: 'WAV',
    status: 'Completed',
    classification: 'Genuine (DEMO DATA)',
    classificationTone: 'genuine',
  },
]

function getStatusBadgeClass(status) {
  if (status === 'Completed') return 'history-status-badge--completed'
  if (status === 'Pending') return 'history-status-badge--pending'
  return 'history-status-badge--failed'
}

function AnalysisHistory() {
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [selectedRecord, setSelectedRecord] = useState(null)

  const statusCounts = useMemo(() => {
    const counts = { All: MOCK_ANALYSIS_RECORDS.length, Completed: 0, Pending: 0, Failed: 0 }
    for (const record of MOCK_ANALYSIS_RECORDS) {
      counts[record.status] = (counts[record.status] || 0) + 1
    }
    return counts
  }, [])

  const filteredRecords = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase()
    return MOCK_ANALYSIS_RECORDS.filter((record) => {
      const matchesStatus =
        statusFilter === 'All' || record.status === statusFilter
      const matchesSearch =
        !normalizedQuery ||
        record.fileName.toLowerCase().includes(normalizedQuery)
      return matchesStatus && matchesSearch
    })
  }, [searchQuery, statusFilter])

  const handleResetFilters = () => {
    setSearchQuery('')
    setStatusFilter('All')
  }

  return (
    <DashboardShell pageTitle="Analysis History">
      <section className="demo-banner" aria-label="Demo data notice">
        <div className="demo-banner-content">
          <span className="demo-pill">DEMO DATA</span>
          <p>
            All audio records, statuses, and classification labels shown below are frontend mock
            data for UI preview only. No backend database or real AI detection results are connected.
          </p>
        </div>
      </section>

      <section className="history-card" aria-labelledby="history-heading">
        <div className="history-header-row">
          <div>
            <h2 id="history-heading" className="section-heading">
              Voice Screening Log
            </h2>
            <p className="section-subheading">
              Search mock audio submissions by filename and filter by analysis status.
            </p>
          </div>

          <div className="history-header-meta">
            <span className="demo-pill">DEMO DATA</span>
            <Link to="/upload" className="action-btn action-btn--primary">
              Upload New Audio
            </Link>
          </div>
        </div>

        <div className="history-controls">
          <div className="history-search-box">
            <label htmlFor="history-search-input" className="sr-only">
              Search by audio filename
            </label>
            <svg
              className="history-search-icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              id="history-search-input"
              type="text"
              className="history-search-input"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search by audio filename (e.g. .wav, support)..."
            />
            {searchQuery && (
              <button
                type="button"
                className="history-search-clear"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search query"
              >
                Clear
              </button>
            )}
          </div>

          <div className="history-filter-group" role="group" aria-label="Filter by analysis status">
            {STATUS_OPTIONS.map((status) => (
              <button
                key={status}
                type="button"
                className={`history-filter-btn ${
                  statusFilter === status ? 'is-active' : ''
                }`}
                onClick={() => setStatusFilter(status)}
                aria-pressed={statusFilter === status}
              >
                <span>{status}</span>
                <span className="filter-count">{statusCounts[status]}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="history-results-bar">
          <span>
            Showing <strong>{filteredRecords.length}</strong> of{' '}
            <strong>{MOCK_ANALYSIS_RECORDS.length}</strong> mock records
          </span>
          {(searchQuery || statusFilter !== 'All') && (
            <button
              type="button"
              className="history-reset-link"
              onClick={handleResetFilters}
            >
              Reset filters
            </button>
          )}
        </div>

        {selectedRecord && (
          <div className="history-details-panel" role="status" aria-label="Selected record demo details">
            <div className="history-details-header">
              <div>
                <span className="demo-pill">DEMO DATA Preview</span>
                <h3 className="history-details-title">{selectedRecord.fileName}</h3>
              </div>
              <button
                type="button"
                className="details-close-btn"
                onClick={() => setSelectedRecord(null)}
              >
                Close
              </button>
            </div>

            <div className="history-details-grid">
              <div>
                <span className="detail-label">Analysis Date</span>
                <strong className="detail-value">{selectedRecord.analysisDate}</strong>
              </div>
              <div>
                <span className="detail-label">File Size &amp; Format</span>
                <strong className="detail-value">
                  {selectedRecord.fileSize} ({selectedRecord.format})
                </strong>
              </div>
              <div>
                <span className="detail-label">Analysis Status</span>
                <strong className="detail-value">{selectedRecord.status}</strong>
              </div>
              <div>
                <span className="detail-label">Demo Classification</span>
                <strong className="detail-value">{selectedRecord.classification}</strong>
              </div>
            </div>

            <p className="history-details-note">
              Frontend UI preview only: real acoustic features, CNN confidence scores, and
              preventive risk timelines will be connected in later phases.
            </p>
          </div>
        )}

        {filteredRecords.length === 0 ? (
          <div className="history-empty-state" role="status">
            <div className="empty-state-icon" aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
                <line x1="8" y1="11" x2="14" y2="11" />
              </svg>
            </div>
            <h3>No matching analysis records</h3>
            <p>
              No mock records match your current filename search or status filter. Try adjusting
              your search term or resetting the filters.
            </p>
            <button
              type="button"
              className="action-btn action-btn--secondary"
              onClick={handleResetFilters}
            >
              Reset Search &amp; Filters
            </button>
          </div>
        ) : (
          <>
            {/* Desktop / Tablet Table View */}
            <div className="history-table-container">
              <table className="history-table">
                <thead>
                  <tr>
                    <th>Audio Filename</th>
                    <th>Analysis Date</th>
                    <th>File Size</th>
                    <th>Analysis Status</th>
                    <th>Demo Classification (DEMO DATA)</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRecords.map((record) => (
                    <tr key={record.id}>
                      <td className="file-name-cell">{record.fileName}</td>
                      <td>{record.analysisDate}</td>
                      <td>{record.fileSize}</td>
                      <td>
                        <span
                          className={`history-status-badge ${getStatusBadgeClass(
                            record.status,
                          )}`}
                        >
                          {record.status}
                        </span>
                      </td>
                      <td>
                        <span
                          className={`history-class-badge history-class-badge--${record.classificationTone}`}
                        >
                          {record.classification}
                        </span>
                      </td>
                      <td>
                        <button
                          type="button"
                          className="table-action-btn"
                          onClick={() => setSelectedRecord(record)}
                        >
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Card View */}
            <div className="history-cards-list" aria-label="Analysis history mobile cards">
              {filteredRecords.map((record) => (
                <article key={record.id} className="history-mobile-card">
                  <div className="mobile-card-top">
                    <strong className="mobile-card-filename">{record.fileName}</strong>
                    <span
                      className={`history-status-badge ${getStatusBadgeClass(
                        record.status,
                      )}`}
                    >
                      {record.status}
                    </span>
                  </div>

                  <div className="mobile-card-meta">
                    <div>
                      <span className="detail-label">Analysis Date</span>
                      <span>{record.analysisDate}</span>
                    </div>
                    <div>
                      <span className="detail-label">File Size</span>
                      <span>{record.fileSize}</span>
                    </div>
                  </div>

                  <div className="mobile-card-footer">
                    <span
                      className={`history-class-badge history-class-badge--${record.classificationTone}`}
                    >
                      {record.classification}
                    </span>
                    <button
                      type="button"
                      className="table-action-btn"
                      onClick={() => setSelectedRecord(record)}
                    >
                      View Details
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </section>
    </DashboardShell>
  )
}

export default AnalysisHistory
