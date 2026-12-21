import AudioUpload from '../components/AudioUpload'
import DashboardShell from '../components/DashboardShell'

function UploadAudio() {
  return (
    <DashboardShell pageTitle="Upload Audio for Detection">
      <section className="demo-banner" aria-label="UI preview notice">
        <div className="demo-banner-content">
          <span className="demo-pill">UI Preview Mode</span>
          <p>
            Select and validate an audio file locally in your browser. Files are not uploaded to a
            server or analyzed by a detection model in this frontend-only stage.
          </p>
        </div>
      </section>

      <section className="upload-page-card" aria-labelledby="upload-section-heading">
        <div className="upload-page-header">
          <div>
            <h2 id="upload-section-heading" className="section-heading">
              Submit Audio for Authenticity Analysis
            </h2>
            <p className="section-subheading">
              Upload a voice recording in WAV, MP3, or M4A format (up to 20 MB) to screen for
              potential voice cloning or impersonation artifacts.
            </p>
          </div>
          <span className="demo-pill">Max 20 MB</span>
        </div>

        <AudioUpload />
      </section>

      <section className="upload-guidelines-grid" aria-label="Upload guidelines">
        <article className="upload-guideline-item">
          <h3>Supported Formats</h3>
          <p>Accepted audio extensions are .wav, .mp3, and .m4a for consistent preprocessing.</p>
        </article>
        <article className="upload-guideline-item">
          <h3>20 MB Size Limit</h3>
          <p>Frontend validation blocks oversized recordings before submission to keep screening fast.</p>
        </article>
        <article className="upload-guideline-item">
          <h3>Local Validation Only</h3>
          <p>Backend upload and AI voice clone detection endpoints will be connected in later phases.</p>
        </article>
      </section>
    </DashboardShell>
  )
}

export default UploadAudio
