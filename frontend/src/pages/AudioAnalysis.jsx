import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import DashboardShell from '../components/DashboardShell'
import WaveformVisualizer from '../components/WaveformVisualizer'
import './AudioAnalysis.css'

const DEMO_STAGES = [
  {
    id: 1,
    label: 'Audio File Received',
    detail: 'Queued audio metadata for demonstration pipeline preview',
  },
  {
    id: 2,
    label: 'Audio Preprocessing',
    detail: 'Simulated normalization, mono alignment, and noise-floor framing',
  },
  {
    id: 3,
    label: 'Feature Extraction',
    detail: 'Simulated spectral and acoustic contour representation step',
  },
  {
    id: 4,
    label: 'Authenticity Analysis',
    detail: 'Simulated voice-cloning risk evaluation step (backend pending)',
  },
  {
    id: 5,
    label: 'Analysis Completed',
    detail: 'Frontend UI demonstration sequence finished',
  },
]

function formatFileSize(bytes) {
  if (typeof bytes !== 'number' || Number.isNaN(bytes)) return 'N/A'
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}

function AudioAnalysis() {
  const location = useLocation()
  const fileInfo = location.state?.fileName ? location.state : null

  const [activeStageIndex, setActiveStageIndex] = useState(0)
  const [replaySeed, setReplaySeed] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStageIndex((prev) => {
        if (prev >= DEMO_STAGES.length - 1) {
          clearInterval(timer)
          return prev
        }
        return prev + 1
      })
    }, 900)

    return () => clearInterval(timer)
  }, [replaySeed])

  const handleReplayDemo = () => {
    setActiveStageIndex(0)
    setReplaySeed((prev) => prev + 1)
  }

  const isCompleted = activeStageIndex >= DEMO_STAGES.length - 1
  const progressPercent = Math.round(
    ((activeStageIndex + 1) / DEMO_STAGES.length) * 100,
  )

  return (
    <DashboardShell pageTitle="Audio Analysis">
      <section className="demo-banner" aria-label="Demo preview notice">
        <div className="demo-banner-content">
          <span className="demo-pill">Demo Preview – Backend Integration Pending</span>
          <p>
            This screen is a frontend-only demonstration of the analysis workflow. No real audio
            processing, CNN inference, or authenticity results are produced yet.
          </p>
        </div>
      </section>

      {!fileInfo && (
        <section className="direct-access-notice" role="status">
          <div>
            <strong>No audio file metadata received:</strong> You opened{' '}
            <code>/analysis</code> directly without selecting a file on the Upload page. You can
            preview the demonstration stages below or return to Upload Audio to select a file.
          </div>
          <Link to="/upload" className="action-btn action-btn--secondary">
            Select Audio File
          </Link>
        </section>
      )}

      <section className="analysis-overview-card" aria-labelledby="analysis-card-heading">
        <div className="analysis-header-row">
          <div className="analysis-title-block">
            <div
              className={`analysis-spinner ${isCompleted ? 'is-complete' : ''}`}
              aria-hidden="true"
            >
              {isCompleted ? (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              ) : (
                <span className="spinner-ring" />
              )}
            </div>

            <div>
              <h2 id="analysis-card-heading" className="section-heading">
                {isCompleted
                  ? 'Demo Sequence Completed'
                  : 'Demonstrating Audio Analysis Stages...'}
              </h2>
              <p className="section-subheading">
                {DEMO_STAGES[activeStageIndex].label} — {progressPercent}% UI demo progress
              </p>
            </div>
          </div>

          <button
            type="button"
            className="replay-demo-btn"
            onClick={handleReplayDemo}
          >
            Replay Demo Animation
          </button>
        </div>

        <div className="file-summary-grid" aria-label="Selected file information">
          <div className="file-summary-item">
            <span className="summary-label">Selected Filename</span>
            <strong className="summary-value">
              {fileInfo ? fileInfo.fileName : 'No file selected (Direct preview)'}
            </strong>
          </div>
          <div className="file-summary-item">
            <span className="summary-label">File Size</span>
            <strong className="summary-value">
              {fileInfo ? formatFileSize(fileInfo.fileSize) : '—'}
            </strong>
          </div>
          <div className="file-summary-item">
            <span className="summary-label">Pipeline Mode</span>
            <strong className="summary-value summary-value--accent">
              UI Demonstration Only
            </strong>
          </div>
        </div>

        <WaveformVisualizer isAnimating={!isCompleted} />

        <div className="progress-section" aria-label="Demo progress indicator">
          <div className="progress-label-row">
            <span>Controlled Demo Progress</span>
            <span>{progressPercent}%</span>
          </div>
          <div
            className="progress-track"
            role="progressbar"
            aria-valuenow={progressPercent}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div
              className="progress-fill"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        <ol className="stages-list" aria-label="Processing stages demonstration">
          {DEMO_STAGES.map((stage, index) => {
            const stateClass =
              index < activeStageIndex || (index === activeStageIndex && isCompleted)
                ? 'is-done'
                : index === activeStageIndex
                  ? 'is-active'
                  : 'is-pending'

            return (
              <li key={stage.id} className={`stage-item ${stateClass}`}>
                <span className="stage-marker" aria-hidden="true">
                  {stateClass === 'is-done' ? '✓' : stage.id}
                </span>
                <div className="stage-body">
                  <div className="stage-top-line">
                    <strong className="stage-title">{stage.label}</strong>
                    <span className="stage-status-tag">
                      {stateClass === 'is-done'
                        ? 'Preview Done'
                        : stateClass === 'is-active'
                          ? 'In Progress'
                          : 'Pending'}
                    </span>
                  </div>
                  <p className="stage-detail">{stage.detail}</p>
                </div>
              </li>
            )
          })}
        </ol>

        {isCompleted && (
          <div className="demo-completion-note" role="status">
            <strong>Demo Preview – Backend Integration Pending:</strong> All 5 UI stages finished
            their controlled demonstration sequence. Real voice cloning detection results are not
            generated on the frontend.
          </div>
        )}

        <div className="analysis-footer-actions">
          <Link to="/upload" className="action-btn action-btn--secondary">
            Back to Upload
          </Link>
          <Link to="/dashboard" className="action-btn action-btn--primary">
            Go to Dashboard
          </Link>
        </div>
      </section>
    </DashboardShell>
  )
}

export default AudioAnalysis
