import { useSettingsForm } from '../../hooks/useSettingsForm.js'
import { SETTINGS_LIMITS } from '../../utils/validateSettings.js'
import './SettingsForm.css'

function FieldError({ id, message }) {
  if (!message) return null
  return (
    <p id={id} className="settings-form__error" role="alert">
      {message}
    </p>
  )
}

export function SettingsForm({ defaultValues, onSave }) {
  const {
    values,
    errors,
    touched,
    submitStatus,
    handleChange,
    handleBlur,
    handleSubmit,
    resetForm,
  } = useSettingsForm(defaultValues)

  const onSubmit = (event) => {
    const ok = handleSubmit(event)
    if (ok && onSave) {
      onSave(values)
    }
  }

  const showError = (name) => touched[name] && errors[name]

  return (
    <form
      className="settings-form"
      onSubmit={onSubmit}
      noValidate
      aria-labelledby="settings-form-title"
    >
      <h2 id="settings-form-title" className="settings-form__title">
        Account settings
      </h2>
      <p className="settings-form__intro">
        Update your profile. Required fields are marked with an asterisk.
      </p>

      <fieldset className="settings-form__fieldset">
        <legend className="settings-form__legend">Profile</legend>

        <div className="settings-form__field">
          <label className="settings-form__label" htmlFor="displayName">
            Display name <span aria-hidden="true">*</span>
          </label>
          <input
            id="displayName"
            name="displayName"
            type="text"
            className={`settings-form__input${showError('displayName') ? ' settings-form__input--invalid' : ''}`}
            value={values.displayName}
            onChange={handleChange}
            onBlur={handleBlur}
            autoComplete="name"
            required
            aria-required="true"
            aria-invalid={showError('displayName') ? 'true' : undefined}
            aria-describedby={
              showError('displayName') ? 'displayName-error' : undefined
            }
          />
          <FieldError id="displayName-error" message={showError('displayName') && errors.displayName} />
        </div>

        <div className="settings-form__field">
          <label className="settings-form__label" htmlFor="email">
            Email <span aria-hidden="true">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            className={`settings-form__input${showError('email') ? ' settings-form__input--invalid' : ''}`}
            value={values.email}
            onChange={handleChange}
            onBlur={handleBlur}
            autoComplete="email"
            required
            aria-required="true"
            aria-invalid={showError('email') ? 'true' : undefined}
            aria-describedby={showError('email') ? 'email-error' : undefined}
          />
          <FieldError id="email-error" message={showError('email') && errors.email} />
        </div>

        <div className="settings-form__field">
          <label className="settings-form__label" htmlFor="theme">
            Theme
          </label>
          <select
            id="theme"
            name="theme"
            className={`settings-form__select${showError('theme') ? ' settings-form__select--invalid' : ''}`}
            value={values.theme}
            onChange={handleChange}
            onBlur={handleBlur}
            aria-invalid={showError('theme') ? 'true' : undefined}
            aria-describedby={showError('theme') ? 'theme-error' : undefined}
          >
            <option value="system">System default</option>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
          <FieldError id="theme-error" message={showError('theme') && errors.theme} />
        </div>

        <div className="settings-form__field">
          <div className="settings-form__checkbox-row">
            <input
              id="notifications"
              name="notifications"
              type="checkbox"
              checked={values.notifications}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            <label className="settings-form__label" htmlFor="notifications">
              Email me product updates and tips
            </label>
          </div>
        </div>

        <div className="settings-form__field">
          <label className="settings-form__label" htmlFor="bio">
            Bio
          </label>
          <textarea
            id="bio"
            name="bio"
            className={`settings-form__textarea${showError('bio') ? ' settings-form__textarea--invalid' : ''}`}
            value={values.bio}
            onChange={handleChange}
            onBlur={handleBlur}
            maxLength={SETTINGS_LIMITS.bioMax}
            aria-invalid={showError('bio') ? 'true' : undefined}
            aria-describedby="bio-hint bio-error"
          />
          <span id="bio-hint" className="settings-form__hint">
            {values.bio.length}/{SETTINGS_LIMITS.bioMax} characters
          </span>
          <FieldError id="bio-error" message={showError('bio') && errors.bio} />
        </div>
      </fieldset>

      <div className="settings-form__actions">
        <button type="submit" className="settings-form__submit">
          Save settings
        </button>
        <button type="button" className="settings-form__reset" onClick={resetForm}>
          Reset
        </button>
      </div>

      {submitStatus && (
        <p
          className={`settings-form__status settings-form__status--${submitStatus.type}`}
          role="status"
          aria-live="polite"
        >
          {submitStatus.message}
        </p>
      )}
    </form>
  )
}
