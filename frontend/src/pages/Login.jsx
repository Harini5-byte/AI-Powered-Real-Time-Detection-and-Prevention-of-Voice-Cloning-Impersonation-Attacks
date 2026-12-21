import { useState } from 'react'
import { Link } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'
import PasswordField from '../components/PasswordField'
import { validateLoginForm } from '../utils/validation'

function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false,
  })
  const [errors, setErrors] = useState({})
  const [uiNotice, setUiNotice] = useState('')

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target
    const nextValue = type === 'checkbox' ? checked : value

    setFormData((prev) => ({
      ...prev,
      [name]: nextValue,
    }))

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }

    if (uiNotice) {
      setUiNotice('')
    }
  }

  const handleForgotPasswordClick = () => {
    setUiNotice(
      'Forgot Password is a UI-only placeholder. Backend password recovery will be connected later.',
    )
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const validationErrors = validateLoginForm(formData)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      setUiNotice('')
      return
    }

    setErrors({})
    setUiNotice(
      'Validation passed. Backend authentication is not connected yet (UI-only phase).',
    )
  }

  return (
    <AuthLayout
      title="Sign in to VoxGuard AI"
      subtitle="Access the voice cloning impersonation monitoring workspace."
    >
      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="login-email" className="form-label">
            Email Address
          </label>
          <input
            id="login-email"
            name="email"
            type="email"
            className={`form-input ${errors.email ? 'has-error' : ''}`}
            value={formData.email}
            onChange={handleChange}
            placeholder="analyst@organization.com"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'login-email-error' : undefined}
          />
          {errors.email && (
            <p id="login-email-error" className="field-error" role="alert">
              {errors.email}
            </p>
          )}
        </div>

        <PasswordField
          id="login-password"
          name="password"
          label="Password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Enter your password"
          autoComplete="current-password"
          error={errors.password}
        />

        <div className="form-options">
          <label className="checkbox-label">
            <input
              type="checkbox"
              name="rememberMe"
              className="checkbox-input"
              checked={formData.rememberMe}
              onChange={handleChange}
            />
            <span>Remember me</span>
          </label>

          <button
            type="button"
            className="text-link-btn"
            onClick={handleForgotPasswordClick}
          >
            Forgot password?
          </button>
        </div>

        {uiNotice && (
          <div className="auth-notice" role="status">
            {uiNotice}
          </div>
        )}

        <button type="submit" className="auth-submit-btn">
          Login
        </button>
      </form>

      <footer className="auth-footer">
        <span>Don&apos;t have an account?</span>
        <Link to="/register" className="auth-switch-link">
          Create an account
        </Link>
      </footer>
    </AuthLayout>
  )
}

export default Login
