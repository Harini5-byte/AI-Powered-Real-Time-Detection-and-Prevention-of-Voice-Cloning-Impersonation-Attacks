const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/**
 * Validates an email string against a standard email format.
 * @param {string} email
 * @returns {boolean}
 */
export function isValidEmail(email) {
  return EMAIL_PATTERN.test(email.trim())
}

/**
 * Validates login form inputs and returns a field-keyed error map.
 * @param {{ email: string, password: string }} values
 * @returns {Record<string, string>}
 */
export function validateLoginForm(values) {
  const errors = {}
  const trimmedEmail = values.email.trim()

  if (!trimmedEmail) {
    errors.email = 'Email address is required.'
  } else if (!isValidEmail(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!values.password) {
    errors.password = 'Password is required.'
  }

  return errors
}

/**
 * Validates registration form inputs and returns a field-keyed error map.
 * @param {{ fullName: string, email: string, password: string, confirmPassword: string }} values
 * @returns {Record<string, string>}
 */
export function validateRegisterForm(values) {
  const errors = {}
  const trimmedName = values.fullName.trim()
  const trimmedEmail = values.email.trim()

  if (!trimmedName) {
    errors.fullName = 'Full name is required.'
  } else if (trimmedName.length < 2) {
    errors.fullName = 'Full name must be at least 2 characters.'
  }

  if (!trimmedEmail) {
    errors.email = 'Email address is required.'
  } else if (!isValidEmail(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.'
  }

  if (!values.password) {
    errors.password = 'Password is required.'
  } else if (values.password.length < 8) {
    errors.password = 'Password must be at least 8 characters.'
  }

  if (!values.confirmPassword) {
    errors.confirmPassword = 'Please confirm your password.'
  } else if (values.confirmPassword !== values.password) {
    errors.confirmPassword = 'Passwords do not match.'
  }

  return errors
}
