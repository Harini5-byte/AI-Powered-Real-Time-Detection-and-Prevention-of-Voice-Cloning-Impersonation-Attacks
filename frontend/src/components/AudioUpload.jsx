import { useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './AudioUpload.css'

const MAX_FILE_SIZE_BYTES = 20 * 1024 * 1024 // 20 MB
const ALLOWED_EXTENSIONS = ['.wav', '.mp3', '.m4a']

function getFileExtension(fileName) {
  const lastDot = fileName.lastIndexOf('.')
  if (lastDot === -1) return ''
  return fileName.slice(lastDot).toLowerCase()
}

function formatFileSize(bytes) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`
}

/**
 * Reusable drag-and-drop and browse audio uploader with client-side format and size validation.
 */
function AudioUpload() {
  const navigate = useNavigate()
  const fileInputRef = useRef(null)
  const [selectedFile, setSelectedFile] = useState(null)
  const [isDragging, setIsDragging] = useState(false)
  const [error, setError] = useState('')
  const [infoMessage, setInfoMessage] = useState('')

  const validateAndSelectFile = (file) => {
    if (!file) return

    const extension = getFileExtension(file.name)
    if (!ALLOWED_EXTENSIONS.includes(extension)) {
      setSelectedFile(null)
      setInfoMessage('')
      setError(
        'Unsupported file format. Please choose a WAV, MP3, or M4A audio file.',
      )
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
      return
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      setSelectedFile(null)
      setInfoMessage('')
      setError(
        `File "${file.name}" (${formatFileSize(file.size)}) exceeds the 20 MB maximum size limit.`,
      )
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
      return
    }

    setError('')
    setInfoMessage('')
    setSelectedFile(file)
  }

  const handleFileInputChange = (event) => {
    const file = event.target.files?.[0]
    validateAndSelectFile(file)
  }

  const handleDragEnter = (event) => {
    event.preventDefault()
    event.stopPropagation()
    setIsDragging(true)
  }

  const handleDragOver = (event) => {
    event.preventDefault()
    event.stopPropagation()
    if (!isDragging) {
      setIsDragging(true)
    }
  }

  const handleDragLeave = (event) => {
    event.preventDefault()
    event.stopPropagation()
    setIsDragging(false)
  }

  const handleDrop = (event) => {
    event.preventDefault()
    event.stopPropagation()
    setIsDragging(false)

    const file = event.dataTransfer?.files?.[0]
    validateAndSelectFile(file)
  }

  const handleBrowseClick = () => {
    fileInputRef.current?.click()
  }

  const handleRemoveFile = () => {
    setSelectedFile(null)
    setError('')
    setInfoMessage('')
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const handleUploadClick = () => {
    if (!selectedFile) {
      setInfoMessage('')
      setError('Please select a WAV, MP3, or M4A audio file before uploading.')
      return
    }

    setError('')
    setInfoMessage('')
    navigate('/analysis', {
      state: {
        fileName: selectedFile.name,
        fileSize: selectedFile.size,
      },
    })
  }

  return (
    <div className="audio-upload-wrapper">
      <div
        className={`upload-dropzone ${isDragging ? 'is-dragging' : ''} ${
          error ? 'has-error' : ''
        }`}
        onDragEnter={handleDragEnter}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
      >
        <input
          ref={fileInputRef}
          id="audio-file-input"
          type="file"
          accept=".wav,.mp3,.m4a,audio/wav,audio/mpeg,audio/mp4,audio/x-m4a"
          className="upload-hidden-input"
          onChange={handleFileInputChange}
          aria-label="Select audio file"
        />

        <div className="upload-dropzone-icon" aria-hidden="true">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="17 8 12 3 7 8" />
            <line x1="12" y1="3" x2="12" y2="15" />
          </svg>
        </div>

        <h3 className="upload-dropzone-title">
          Drag and drop your audio file here
        </h3>
        <p className="upload-dropzone-subtitle">
          Supported formats: <strong>WAV</strong>, <strong>MP3</strong>,{' '}
          <strong>M4A</strong> (Max size: 20 MB)
        </p>

        <button
          type="button"
          className="upload-browse-btn"
          onClick={handleBrowseClick}
        >
          Browse Files
        </button>
      </div>

      {error && (
        <div className="upload-feedback upload-feedback--error" role="alert">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          <span>{error}</span>
        </div>
      )}

      {selectedFile && (
        <div className="selected-file-card" aria-label="Selected audio file details">
          <div className="selected-file-main">
            <div className="selected-file-icon" aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 18V5l12-2v13" />
                <circle cx="6" cy="18" r="3" />
                <circle cx="18" cy="16" r="3" />
              </svg>
            </div>

            <div className="selected-file-meta">
              <p className="selected-file-name">{selectedFile.name}</p>
              <div className="selected-file-specs">
                <span className="file-format-pill">
                  {getFileExtension(selectedFile.name).replace('.', '').toUpperCase()}
                </span>
                <span className="selected-file-size">
                  {formatFileSize(selectedFile.size)}
                </span>
              </div>
            </div>
          </div>

          <button
            type="button"
            className="remove-file-btn"
            onClick={handleRemoveFile}
          >
            Remove File
          </button>
        </div>
      )}

      {infoMessage && (
        <div className="upload-feedback upload-feedback--info" role="status">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="16" x2="12" y2="12" />
            <line x1="12" y1="8" x2="12.01" y2="8" />
          </svg>
          <span>{infoMessage}</span>
        </div>
      )}

      <div className="upload-actions-row">
        <button
          type="button"
          className="upload-submit-btn"
          onClick={handleUploadClick}
        >
          Upload Audio
        </button>
      </div>
    </div>
  )
}

export default AudioUpload
