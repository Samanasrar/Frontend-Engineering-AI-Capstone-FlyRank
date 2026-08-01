import { useCallback, useMemo, useState } from 'react';
import { validateSettingsFields } from '../utils/validateSettings.js';

const initialValues = {
  fullName: '',
  email: '',
  theme: 'light',
  notifications: false,
};

const initialTouched = {
  fullName: false,
  email: false,
};

/**
 * Controlled settings form state, validation, and submit handling.
 */
export function useSettingsForm() {
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState(initialTouched);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitAttempted, setSubmitAttempted] = useState(false);

  const validation = useMemo(
    () => validateSettingsFields(values),
    [values],
  );

  const errors = useMemo(() => {
    if (submitSuccess) {
      return {};
    }

    if (!submitAttempted && !touched.fullName && !touched.email) {
      return {};
    }

    const visible = {};
    if ((touched.fullName || submitAttempted) && validation.errors.fullName) {
      visible.fullName = validation.errors.fullName;
    }
    if ((touched.email || submitAttempted) && validation.errors.email) {
      visible.email = validation.errors.email;
    }
    return visible;
  }, [submitSuccess, submitAttempted, touched, validation.errors]);

  const updateField = useCallback((name, value) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    setSubmitSuccess(false);
  }, []);

  const handleChange = useCallback(
    (event) => {
      const { name, value, type, checked } = event.target;
      updateField(name, type === 'checkbox' ? checked : value);
    },
    [updateField],
  );

  const handleBlur = useCallback((event) => {
    const { name } = event.target;
    if (name === 'fullName' || name === 'email') {
      setTouched((prev) => ({ ...prev, [name]: true }));
    }
  }, []);

  const handleSubmit = useCallback(
    (event) => {
      event.preventDefault();
      setSubmitAttempted(true);
      setTouched({ fullName: true, email: true });

      const result = validateSettingsFields(values);

      if (!result.isValid) {
        setSubmitSuccess(false);
        return;
      }

      setSubmitSuccess(true);
      setSubmitAttempted(false);
      setTouched(initialTouched);
    },
    [values],
  );

  return {
    values,
    errors,
    submitSuccess,
    isFormValid: validation.isValid,
    handleChange,
    handleBlur,
    handleSubmit,
  };
}
