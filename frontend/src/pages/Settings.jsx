import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import DashboardShell from '../components/DashboardShell'
import PasswordField from '../components/PasswordField'
import './Settings.css'

const INITIAL_NOTIFICATIONS = {
  impersonationAlerts: true,
  analysisCompleted: true,
  weeklyDigest: false,
}

const INITIAL_ACCOUNT_PREFS = {
  alertSensitivity: 'Standard',
  compactView: false,
  autoClearPreview: true,
}

const INITIAL_PASSWORD_FORM = {
  currentPassword: '',
  newPassword: '',
  confirmPassword: '',
}

function validatePasswordChange(values) {
  const errors = {}

  if (!values.currentPassword) {
    errors.currentPassword = 'Current password is required.'
  }

  if (!values.newPassword) {
    errors.newPassword = 'New password is required.'
  } else if (values.newPassword.length < 8) {
    errors.newPassword = 'New password must be at least 8 characters.'
  } else if (values.currentPassword && values.newPassword === values.currentPassword) {
    errors.newPassword = 'New password must be different from your current password.'
  }

  if (!values.confirmPassword) {
    errors.confirmPassword = 'Please confirm your new password.'
  } else if (values.confirmPassword !== values.newPassword) {
    errors.confirmPassword = 'Passwords do not match.'
  }

  return errors
}

function Settings() {
  const navigate = useNavigate()

  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS)
  const [notificationNotice, setNotificationNotice] = useState('')

  const [accountPrefs, setAccountPrefs] = useState(INITIAL_ACCOUNT_PREFS)
  const [accountNotice, setAccountNotice] = useState('')

  const [passwordForm, setPasswordForm] = useState(INITIAL_PASSWORD_FORM)
  const [passwordErrors, setPasswordErrors] = useState({})
  const [passwordNotice, setPasswordNotice] = useState('')

  const [isLogoutModalOpen, setIsLogoutModalOpen] = useState(false)

  useEffect(() => {
    if (!isLogoutModalOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsLogoutModalOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isLogoutModalOpen])

  const handleNotificationToggle = (key) => {
    setNotifications((prev) => ({
      ...prev,
      [key]: !prev[key],
    }))
    if (notificationNotice) {
      setNotificationNotice('')
    }
  }

  const handleSaveNotifications = (event) => {
    event.preventDefault()
    setNotificationNotice(
      'Notification preferences updated in local UI state (backend persistence pending).',
    )
  }

  const handleAccountPrefChange = (key, value) => {
    setAccountPrefs((prev) => ({
      ...prev,
      [key]: value,
    }))
    if (accountNotice) {
      setAccountNotice('')
    }
  }

  const handleSaveAccountPrefs = (event) => {
    event.preventDefault()
    setAccountNotice(
      'Account preferences updated in local UI state (backend persistence pending).',
    )
  }

  const handlePasswordInputChange = (event) => {
    const { name, value } = event.target

    setPasswordForm((prev) => ({
      ...prev,
      [name]: value,
    }))

    if (passwordErrors[name]) {
      setPasswordErrors((prev) => ({ ...prev, [name]: '' }))
    }

    if (passwordNotice) {
      setPasswordNotice('')
    }
  }

  const handlePasswordSubmit = (event) => {
    event.preventDefault()

    const errors = validatePasswordChange(passwordForm)
    if (Object.keys(errors).length > 0) {
      setPasswordErrors(errors)
      setPasswordNotice('')
      return
    }

    setPasswordErrors({})
    setPasswordForm(INITIAL_PASSWORD_FORM)
    setPasswordNotice(
      'Password validation passed. Password updates require backend authentication (not connected yet).',
    )
  }

  const handleConfirmLogout = () => {
    setIsLogoutModalOpen(false)
    navigate('/login')
  }

  return (
    <DashboardShell pageTitle="Settings">
      <section className="demo-banner" aria-label="Settings UI preview notice">
        <div className="demo-banner-content">
          <span className="demo-pill">UI Preview Mode</span>
          <p>
            Preferences and security controls below operate on local frontend state only. Backend
            authentication and preference persistence are not connected yet.
          </p>
        </div>
      </section>

      <div className="settings-grid">
        {/* Notification Preferences */}
        <section className="settings-card" aria-labelledby="notifications-heading">
          <div className="settings-card-header">
            <h2 id="notifications-heading" className="section-heading">
              Notification Preferences
            </h2>
            <p className="section-subheading">
              Choose which voice security alerts and status summaries appear in your workspace.
            </p>
          </div>

          <form className="settings-form" onSubmit={handleSaveNotifications}>
            <label className="toggle-row">
              <div>
                <strong>Real-Time Impersonation Risk Alerts</strong>
                <span>Highlight high-risk synthetic voice warnings during active monitoring</span>
              </div>
              <input
                type="checkbox"
                className="settings-checkbox"
                checked={notifications.impersonationAlerts}
                onChange={() => handleNotificationToggle('impersonationAlerts')}
              />
            </label>

            <label className="toggle-row">
              <div>
                <strong>Analysis Completion Notifications</strong>
                <span>Notify when submitted audio screening finishes processing</span>
              </div>
              <input
                type="checkbox"
                className="settings-checkbox"
                checked={notifications.analysisCompleted}
                onChange={() => handleNotificationToggle('analysisCompleted')}
              />
            </label>

            <label className="toggle-row">
              <div>
                <strong>Weekly Security Digest</strong>
                <span>Receive a periodic summary of flagged voice screening sessions</span>
              </div>
              <input
                type="checkbox"
                className="settings-checkbox"
                checked={notifications.weeklyDigest}
                onChange={() => handleNotificationToggle('weeklyDigest')}
              />
            </label>

            {notificationNotice && (
              <div className="settings-notice" role="status">
                {notificationNotice}
              </div>
            )}

            <div className="settings-actions">
              <button type="submit" className="action-btn action-btn--primary">
                Save Notification Preferences
              </button>
            </div>
          </form>
        </section>

        {/* Account Preferences */}
        <section className="settings-card" aria-labelledby="account-prefs-heading">
          <div className="settings-card-header">
            <h2 id="account-prefs-heading" className="section-heading">
              Account Preferences
            </h2>
            <p className="section-subheading">
              Configure workspace defaults and local preview behavior.
            </p>
          </div>

          <form className="settings-form" onSubmit={handleSaveAccountPrefs}>
            <div className="settings-field-group">
              <label htmlFor="alert-sensitivity" className="form-label">
                Preferred Alert Sensitivity (UI Preview)
              </label>
              <select
                id="alert-sensitivity"
                className="form-input"
                value={accountPrefs.alertSensitivity}
                onChange={(event) =>
                  handleAccountPrefChange('alertSensitivity', event.target.value)
                }
              >
                <option value="Standard">Standard (Balanced false-alarm control)</option>
                <option value="Strict">Strict (Earlier caution prompts)</option>
                <option value="Conservative">Conservative (High-confidence warnings only)</option>
              </select>
            </div>

            <label className="toggle-row">
              <div>
                <strong>Compact History Table Layout</strong>
                <span>Prefer denser spacing when reviewing screening records</span>
              </div>
              <input
                type="checkbox"
                className="settings-checkbox"
                checked={accountPrefs.compactView}
                onChange={() =>
                  handleAccountPrefChange('compactView', !accountPrefs.compactView)
                }
              />
            </label>

            <label className="toggle-row">
              <div>
                <strong>Auto-Clear Temporary Upload Previews</strong>
                <span>Clear local file selection metadata when leaving the upload screen</span>
              </div>
              <input
                type="checkbox"
                className="settings-checkbox"
                checked={accountPrefs.autoClearPreview}
                onChange={() =>
                  handleAccountPrefChange(
                    'autoClearPreview',
                    !accountPrefs.autoClearPreview,
                  )
                }
              />
            </label>

            {accountNotice && (
              <div className="settings-notice" role="status">
                {accountNotice}
              </div>
            )}

            <div className="settings-actions">
              <button type="submit" className="action-btn action-btn--primary">
                Save Account Preferences
              </button>
            </div>
          </form>
        </section>

        {/* Change Password */}
        <section className="settings-card" aria-labelledby="change-password-heading">
          <div className="settings-card-header">
            <h2 id="change-password-heading" className="section-heading">
              Change Password
            </h2>
            <p className="section-subheading">
              Client-side password validation preview (requires backend auth to persist).
            </p>
          </div>

          <form className="settings-form" onSubmit={handlePasswordSubmit} noValidate>
            <PasswordField
              id="current-password"
              name="currentPassword"
              label="Current Password"
              value={passwordForm.currentPassword}
              onChange={handlePasswordInputChange}
              placeholder="Enter current password"
              autoComplete="current-password"
              error={passwordErrors.currentPassword}
            />

            <PasswordField
              id="new-password"
              name="newPassword"
              label="New Password"
              value={passwordForm.newPassword}
              onChange={handlePasswordInputChange}
              placeholder="Minimum 8 characters"
              autoComplete="new-password"
              error={passwordErrors.newPassword}
            />

            <PasswordField
              id="confirm-new-password"
              name="confirmPassword"
              label="Confirm New Password"
              value={passwordForm.confirmPassword}
              onChange={handlePasswordInputChange}
              placeholder="Re-enter new password"
              autoComplete="new-password"
              error={passwordErrors.confirmPassword}
            />

            {passwordNotice && (
              <div className="settings-notice" role="status">
                {passwordNotice}
              </div>
            )}

            <div className="settings-actions">
              <button type="submit" className="action-btn action-btn--primary">
                Update Password
              </button>
            </div>
          </form>
        </section>

        {/* Session & Logout */}
        <section className="settings-card settings-card--session" aria-labelledby="session-heading">
          <div className="settings-card-header">
            <h2 id="session-heading" className="section-heading">
              Session Management
            </h2>
            <p className="section-subheading">
              Sign out of the VoxGuard AI frontend preview and return to the login screen.
            </p>
          </div>

          <div className="session-box">
            <div>
              <strong>Current Preview Session</strong>
              <span>Signed in as Security Analyst (UI preview mode)</span>
            </div>
            <button
              type="button"
              className="logout-trigger-btn"
              onClick={() => setIsLogoutModalOpen(true)}
            >
              Logout
            </button>
          </div>
        </section>
      </div>

      {isLogoutModalOpen && (
        <div
          className="modal-overlay"
          role="presentation"
          onClick={() => setIsLogoutModalOpen(false)}
        >
          <div
            className="logout-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="logout-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <span className="demo-pill">Session Confirmation</span>
            <h2 id="logout-modal-title" className="logout-modal-title">
              Confirm Logout
            </h2>
            <p className="logout-modal-text">
              Are you sure you want to leave the VoxGuard AI workspace preview and return to the
              Login page?
            </p>

            <div className="logout-modal-actions">
              <button
                type="button"
                className="action-btn action-btn--secondary"
                onClick={() => setIsLogoutModalOpen(false)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="logout-confirm-btn"
                onClick={handleConfirmLogout}
              >
                Confirm Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </DashboardShell>
  )
}

export default Settings
