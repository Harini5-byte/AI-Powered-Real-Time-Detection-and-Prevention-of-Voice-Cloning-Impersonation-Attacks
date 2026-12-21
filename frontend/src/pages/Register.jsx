import { useState } from 'react'
import { Link } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'
import PasswordField from '../components/PasswordField'
import { validateRegisterForm } from '../utils/validation'

function Register() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
  })
  const [errors, setErrors] = useState({})
  const [uiNotice, setUiNotice] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }

    if (uiNotice) {
      setUiNotice('')
    }
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const validationErrors = validateRegisterForm(formData)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      setUiNotice('')
      return
    }

    setErrors({})
    setUiNotice(
      'Validation passed. Backend account registration is not connected yet (UI-only phase).',
    )
  }

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Register to set up voice impersonation defense access."
    >
      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label htmlFor="register-full-name" className="form-label">
            Full Name
          </label>
          <input
            id="register-full-name"
            name="fullName"
            type="text"
            className={`form-input ${errors.fullName ? 'has-error' : ''}`}
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Alex Morgan"
            autoComplete="name"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'register-full-name-error' : undefined}
          />
          {errors.fullName && (
            <p id="register-full-name-error" className="field-error" role="alert">
              {errors.fullName}
            </p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="register-email" className="form-label">
            Email Address
          </label>
          <input
            id="register-email"
            name="email"
            type="email"
            className={`form-input ${errors.email ? 'has-error' : ''}`}
            value={formData.email}
            onChange={handleChange}
            placeholder="analyst@organization.com"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'register-email-error' : undefined}
          />
          {errors.email && (
            <p id="register-email-error" className="field-error" role="alert">
              {errors.email}
            </p>
          )}
        </div>

        <PasswordField
          id="register-password"
          name="password"
          label="Password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Minimum 8 characters"
          autoComplete="new-password"
          error={errors.password}
        />

        <PasswordField
          id="register-confirm-password"
          name="confirmPassword"
          label="Confirm Password"
          value={formData.confirmPassword}
          onChange={handleChange}
          placeholder="Re-enter your password"
          autoComplete="new-password"
          error={errors.confirmPassword}
        />

        {uiNotice && (
          <div className="auth-notice" role="status">
            {uiNotice}
          </div>
        )}

        <button type="submit" className="auth-submit-btn">
          Register
        </button>
      </form>

      <footer className="auth-footer">
        <span>Already have an account?</span>
        <Link to="/login" className="auth-switch-link">
          Sign in
        </Link>
      </footer>
    </AuthLayout>
  )
}

export default Register
