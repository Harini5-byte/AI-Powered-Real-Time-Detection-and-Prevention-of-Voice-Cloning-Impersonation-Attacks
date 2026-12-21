import { useState } from 'react'
import DashboardShell from '../components/DashboardShell'
import { isValidEmail } from '../utils/validation'
import './UserProfile.css'

const INITIAL_PROFILE = {
  name: 'Alex Morgan',
  email: 'alex.morgan@voxguard-demo.local',
  role: 'Security Analyst',
}

const ROLE_OPTIONS = [
  'Security Analyst',
  'SOC Lead',
  'Compliance Reviewer',
  'Research Evaluator',
]

function getInitials(name) {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return 'VG'
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
}

function validateProfileForm(values) {
  const errors = {}
  const trimmedName = values.name.trim()
  const trimmedEmail = values.email.trim()

  if (!trimmedName) {
    errors.name = 'Full name is required.'
  } else if (trimmedName.length < 2) {
    errors.name = 'Name must be at least 2 characters.'
  }

  if (!trimmedEmail) {
    errors.email = 'Email address is required.'
  } else if (!isValidEmail(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!values.role.trim()) {
    errors.role = 'Role is required.'
  }

  return errors
}

function UserProfile() {
  const [savedProfile, setSavedProfile] = useState(INITIAL_PROFILE)
  const [formData, setFormData] = useState(INITIAL_PROFILE)
  const [errors, setErrors] = useState({})
  const [statusMessage, setStatusMessage] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }

    if (statusMessage) {
      setStatusMessage('')
    }
  }

  const handleSave = (event) => {
    event.preventDefault()

    const validationErrors = validateProfileForm(formData)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      setStatusMessage('')
      return
    }

    const updated = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      role: formData.role.trim(),
    }

    setSavedProfile(updated)
    setFormData(updated)
    setErrors({})
    setStatusMessage(
      'Profile updated in local UI state (mock preview only — no backend database connected).',
    )
  }

  const handleCancel = () => {
    setFormData(savedProfile)
    setErrors({})
    setStatusMessage('Unsaved edits cancelled. Restored previous profile details.')
  }

  const hasUnsavedChanges =
    formData.name !== savedProfile.name ||
    formData.email !== savedProfile.email ||
    formData.role !== savedProfile.role

  return (
    <DashboardShell pageTitle="User Profile">
      <section className="demo-banner" aria-label="Mock profile notice">
        <div className="demo-banner-content">
          <span className="demo-pill">Mock UI Data</span>
          <p>
            Profile details below use local frontend state for demonstration. Changes are not
            persisted to a backend database.
          </p>
        </div>
      </section>

      <div className="profile-grid">
        <section className="profile-overview-card" aria-label="Profile overview">
          <div className="profile-avatar-ring" aria-hidden="true">
            <span className="profile-avatar-initials">
              {getInitials(savedProfile.name)}
            </span>
          </div>

          <div className="profile-overview-text">
            <span className="demo-pill">Account Preview</span>
            <h2 className="profile-display-name">{savedProfile.name}</h2>
            <p className="profile-display-email">{savedProfile.email}</p>
            <span className="profile-role-badge">{savedProfile.role}</span>
          </div>

          <dl className="profile-meta-list">
            <div className="profile-meta-row">
              <dt>Workspace Status</dt>
              <dd>UI Preview Active</dd>
            </div>
            <div className="profile-meta-row">
              <dt>Assigned Role</dt>
              <dd>{savedProfile.role}</dd>
            </div>
            <div className="profile-meta-row">
              <dt>Storage Mode</dt>
              <dd>Local Browser State</dd>
            </div>
          </dl>
        </section>

        <section className="profile-form-card" aria-labelledby="edit-profile-heading">
          <div className="profile-form-header">
            <div>
              <h2 id="edit-profile-heading" className="section-heading">
                Edit Profile
              </h2>
              <p className="section-subheading">
                Update your display name, email address, and workspace role.
              </p>
            </div>
            {hasUnsavedChanges && (
              <span className="unsaved-pill">Unsaved Changes</span>
            )}
          </div>

          <form className="profile-form" onSubmit={handleSave} noValidate>
            <div className="profile-field-group">
              <label htmlFor="profile-name" className="profile-label">
                Full Name
              </label>
              <input
                id="profile-name"
                name="name"
                type="text"
                className={`profile-input ${errors.name ? 'has-error' : ''}`}
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter full name"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'profile-name-error' : undefined}
              />
              {errors.name && (
                <p id="profile-name-error" className="profile-error" role="alert">
                  {errors.name}
                </p>
              )}
            </div>

            <div className="profile-field-group">
              <label htmlFor="profile-email" className="profile-label">
                Email Address
              </label>
              <input
                id="profile-email"
                name="email"
                type="email"
                className={`profile-input ${errors.email ? 'has-error' : ''}`}
                value={formData.email}
                onChange={handleChange}
                placeholder="name@organization.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'profile-email-error' : undefined}
              />
              {errors.email && (
                <p id="profile-email-error" className="profile-error" role="alert">
                  {errors.email}
                </p>
              )}
            </div>

            <div className="profile-field-group">
              <label htmlFor="profile-role" className="profile-label">
                Role
              </label>
              <select
                id="profile-role"
                name="role"
                className={`profile-input ${errors.role ? 'has-error' : ''}`}
                value={formData.role}
                onChange={handleChange}
                aria-invalid={Boolean(errors.role)}
                aria-describedby={errors.role ? 'profile-role-error' : undefined}
              >
                {ROLE_OPTIONS.map((roleOption) => (
                  <option key={roleOption} value={roleOption}>
                    {roleOption}
                  </option>
                ))}
              </select>
              {errors.role && (
                <p id="profile-role-error" className="profile-error" role="alert">
                  {errors.role}
                </p>
              )}
            </div>

            {statusMessage && (
              <div className="profile-status-banner" role="status">
                {statusMessage}
              </div>
            )}

            <div className="profile-form-actions">
              <button
                type="button"
                className="action-btn action-btn--secondary"
                onClick={handleCancel}
              >
                Cancel
              </button>
              <button type="submit" className="action-btn action-btn--primary">
                Save Changes
              </button>
            </div>
          </form>
        </section>
      </div>
    </DashboardShell>
  )
}

export default UserProfile
