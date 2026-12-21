const WAVEFORM_BARS = [
  28, 46, 72, 54, 88, 64, 40, 92, 76, 52, 84, 96, 62, 44, 78, 90, 58, 36, 70,
  86, 60, 48, 74, 50, 32,
]

/**
 * Decorative cybersecurity-themed audio waveform illustration for UI demonstration.
 */
function WaveformVisualizer({ isAnimating }) {
  return (
    <div
      className={`waveform-box ${isAnimating ? 'is-animating' : 'is-complete'}`}
      aria-label="Audio waveform illustration"
    >
      <div className="waveform-grid-overlay" aria-hidden="true" />
      <div className="waveform-bars" aria-hidden="true">
        {WAVEFORM_BARS.map((height, index) => (
          <span
            key={index}
            className="waveform-bar"
            style={{
              '--bar-height': `${height}%`,
              '--bar-delay': `${(index % 7) * 0.12}s`,
            }}
          />
        ))}
      </div>
      <div className="waveform-caption">
        <span>Illustrative Waveform Preview</span>
        <span>{isAnimating ? 'Demo Simulation Active' : 'Demo Sequence Complete'}</span>
      </div>
    </div>
  )
}

export default WaveformVisualizer
