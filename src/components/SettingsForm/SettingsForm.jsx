import { useId } from 'react';
import { useSettingsForm } from '../../hooks/useSettingsForm.js';

export function SettingsForm() {
  const formId = useId();
  const {
    values,
    errors,
    submitSuccess,
    isFormValid,
    handleChange,
    handleBlur,
    handleSubmit,
  } = useSettingsForm();

  const fullNameId = `${formId}-fullName`;
  const emailId = `${formId}-email`;
  const themeId = `${formId}-theme`;
  const notificationsId = `${formId}-notifications`;
  const fullNameErrorId = `${formId}-fullName-error`;
  const emailErrorId = `${formId}-email-error`;
  const successId = `${formId}-success`;

  return (
    <form
      className="mx-auto w-full max-w-md space-y-5 rounded-lg border border-[var(--border)] bg-[var(--bg)] p-6 text-left shadow-[var(--shadow)]"
      onSubmit={handleSubmit}
      noValidate
    >
      <header>
        <h2 className="text-2xl font-medium text-[var(--text-h)]">Settings</h2>
        <p className="mt-1 text-sm text-[var(--text)]">
          Update your profile and preferences.
        </p>
      </header>

      {submitSuccess && (
        <p
          id={successId}
          role="status"
          aria-live="polite"
          className="rounded-md border border-green-600/40 bg-green-600/10 px-3 py-2 text-sm text-green-800 dark:text-green-300"
        >
          Settings Saved Successfully
        </p>
      )}

      <div className="space-y-1">
        <label htmlFor={fullNameId} className="block text-sm font-medium text-[var(--text-h)]">
          Full Name
        </label>
        <input
          id={fullNameId}
          name="fullName"
          type="text"
          autoComplete="name"
          value={values.fullName}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={errors.fullName ? 'true' : 'false'}
          aria-describedby={
            errors.fullName ? fullNameErrorId : undefined
          }
          className="w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-[var(--text-h)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-border)]"
        />
        {errors.fullName && (
          <span
            id={fullNameErrorId}
            role="alert"
            className="block text-sm text-red-600 dark:text-red-400"
          >
            {errors.fullName}
          </span>
        )}
      </div>

      <div className="space-y-1">
        <label htmlFor={emailId} className="block text-sm font-medium text-[var(--text-h)]">
          Email
        </label>
        <input
          id={emailId}
          name="email"
          type="email"
          autoComplete="email"
          value={values.email}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={errors.email ? 'true' : 'false'}
          aria-describedby={errors.email ? emailErrorId : undefined}
          className="w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-[var(--text-h)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-border)]"
        />
        {errors.email && (
          <span
            id={emailErrorId}
            role="alert"
            className="block text-sm text-red-600 dark:text-red-400"
          >
            {errors.email}
          </span>
        )}
      </div>

      <div className="space-y-1">
        <label htmlFor={themeId} className="block text-sm font-medium text-[var(--text-h)]">
          Theme
        </label>
        <select
          id={themeId}
          name="theme"
          value={values.theme}
          onChange={handleChange}
          className="w-full rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2 text-[var(--text-h)] outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-border)]"
        >
          <option value="light">Light</option>
          <option value="dark">Dark</option>
        </select>
      </div>

      <div className="flex items-center gap-2">
        <input
          id={notificationsId}
          name="notifications"
          type="checkbox"
          checked={values.notifications}
          onChange={handleChange}
          className="size-4 rounded border-[var(--border)] accent-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-border)]"
        />
        <label htmlFor={notificationsId} className="text-sm text-[var(--text-h)]">
          Notifications
        </label>
      </div>

      <button
        type="submit"
        disabled={!isFormValid}
        className="w-full rounded-md bg-[var(--accent)] px-4 py-2.5 text-sm font-medium text-white transition-opacity disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-border)]"
      >
        Save settings
      </button>
    </form>
  );
}
