import { useCallback, useState } from 'react'
import { validateSettings, validateSettingsField } from '../utils/validateSettings.js'

const initialValues = {
  displayName: '',
  email: '',
  notifications: true,
  theme: 'system',
  bio: '',
}

/**
 * @param {Partial<typeof initialValues>} [defaults]
 */
export function useSettingsForm(defaults = {}) {
  const [values, setValues] = useState({ ...initialValues, ...defaults })
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [submitStatus, setSubmitStatus] = useState(null)

  const setFieldValue = useCallback((name, value) => {
    setValues((prev) => ({ ...prev, [name]: value }))
    setSubmitStatus(null)
  }, [])

  const handleChange = useCallback((event) => {
    const { name, type, value, checked } = event.target
    const nextValue = type === 'checkbox' ? checked : value
    setFieldValue(name, nextValue)

    setErrors((prev) => {
      if (!touched[name]) return prev
      const message = validateSettingsField(name, nextValue, {
        ...values,
        [name]: nextValue,
      })
      if (!message) {
        const { [name]: _, ...rest } = prev
        return rest
      }
      return { ...prev, [name]: message }
    })
  }, [setFieldValue, touched, values])

  const handleBlur = useCallback((event) => {
    const { name, type, value, checked } = event.target
    const fieldValue = type === 'checkbox' ? checked : value

    setTouched((prev) => ({ ...prev, [name]: true }))

    const message = validateSettingsField(name, fieldValue, {
      ...values,
      [name]: fieldValue,
    })

    setErrors((prev) => {
      if (!message) {
        const { [name]: _, ...rest } = prev
        return rest
      }
      return { ...prev, [name]: message }
    })
  }, [values])

  const handleSubmit = useCallback(
    (event) => {
      event.preventDefault()
      setSubmitStatus(null)

      const nextErrors = validateSettings(values)
      setErrors(nextErrors)
      setTouched({
        displayName: true,
        email: true,
        theme: true,
        bio: true,
      })

      if (Object.keys(nextErrors).length > 0) {
        setSubmitStatus({ type: 'error', message: 'Fix the errors below before saving.' })
        return false
      }

      setSubmitStatus({ type: 'success', message: 'Settings saved successfully.' })
      return true
    },
    [values],
  )

  const resetForm = useCallback(() => {
    setValues({ ...initialValues, ...defaults })
    setErrors({})
    setTouched({})
    setSubmitStatus(null)
  }, [defaults])

  return {
    values,
    errors,
    touched,
    submitStatus,
    handleChange,
    handleBlur,
    handleSubmit,
    resetForm,
  }
}
