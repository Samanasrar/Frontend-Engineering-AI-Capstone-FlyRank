const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const SETTINGS_LIMITS = {
  displayNameMin: 2,
  displayNameMax: 50,
  bioMax: 280,
}

/**
 * @param {Record<string, string | boolean>} values
 * @returns {Record<string, string>} Field keys to error messages (empty object if valid)
 */
export function validateSettings(values) {
  const errors = {}

  const displayName = String(values.displayName ?? '').trim()
  if (!displayName) {
    errors.displayName = 'Display name is required.'
  } else if (displayName.length < SETTINGS_LIMITS.displayNameMin) {
    errors.displayName = `Display name must be at least ${SETTINGS_LIMITS.displayNameMin} characters.`
  } else if (displayName.length > SETTINGS_LIMITS.displayNameMax) {
    errors.displayName = `Display name must be at most ${SETTINGS_LIMITS.displayNameMax} characters.`
  }

  const email = String(values.email ?? '').trim()
  if (!email) {
    errors.email = 'Email is required.'
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Enter a valid email address.'
  }

  const theme = String(values.theme ?? '')
  if (!['system', 'light', 'dark'].includes(theme)) {
    errors.theme = 'Choose a theme preference.'
  }

  const bio = String(values.bio ?? '')
  if (bio.length > SETTINGS_LIMITS.bioMax) {
    errors.bio = `Bio must be at most ${SETTINGS_LIMITS.bioMax} characters.`
  }

  return errors
}

/**
 * @param {string} field
 * @param {string | boolean} value
 * @param {Record<string, string | boolean>} allValues
 * @returns {string | undefined}
 */
export function validateSettingsField(field, value, allValues) {
  const errors = validateSettings({ ...allValues, [field]: value })
  return errors[field]
}
