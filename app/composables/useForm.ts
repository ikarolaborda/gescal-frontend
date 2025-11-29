/**
 * Form Composable
 *
 * Composable for managing form state, validation, and submission
 */

import type { Ref } from 'vue'
import type { ValidationRule, ValidationRules } from '~/types/global'
import { getValidationErrors, getFieldError } from '~/utils/api/error-handler'

export interface UseFormOptions<T extends Record<string, unknown>> {
  initialValues: T
  validationRules?: ValidationRules<T>
  onSubmit: (values: T) => Promise<void> | void
  validateOnChange?: boolean
  validateOnBlur?: boolean
}

export interface UseFormReturn<T extends Record<string, unknown>> {
  values: Ref<T>
  errors: Ref<Partial<Record<keyof T, string>>>
  touched: Ref<Partial<Record<keyof T, boolean>>>
  isValid: Ref<boolean>
  isSubmitting: Ref<boolean>
  isDirty: Ref<boolean>

  setFieldValue: <K extends keyof T>(field: K, value: T[K]) => void
  setFieldError: <K extends keyof T>(field: K, error: string) => void
  setFieldTouched: <K extends keyof T>(field: K, touched?: boolean) => void
  setErrors: (errors: Partial<Record<keyof T, string>>) => void
  setValues: (values: Partial<T>) => void
  validateField: <K extends keyof T>(field: K) => Promise<boolean>
  validateForm: () => Promise<boolean>
  handleSubmit: () => Promise<void>
  handleReset: () => void
  clearErrors: () => void
}

/**
 * Form state and validation management
 */
export function useForm<T extends Record<string, unknown>>(
  options: UseFormOptions<T>
): UseFormReturn<T> {
  const {
    initialValues,
    validationRules = {},
    onSubmit,
    validateOnChange = false,
    validateOnBlur = true,
  } = options

  // Form state
  const values = ref<T>({ ...initialValues }) as Ref<T>
  const errors = ref<Partial<Record<keyof T, string>>>({}) as Ref<
    Partial<Record<keyof T, string>>
  >
  const touched = ref<Partial<Record<keyof T, boolean>>>({}) as Ref<
    Partial<Record<keyof T, boolean>>
  >
  const isSubmitting = ref(false)

  // Computed properties
  const isValid = computed(() => Object.keys(errors.value).length === 0)
  const isDirty = computed(() => {
    return Object.keys(touched.value).some((key) => touched.value[key as keyof T])
  })

  /**
   * Set field value
   */
  const setFieldValue = <K extends keyof T>(field: K, value: T[K]) => {
    values.value[field] = value

    if (validateOnChange) {
      validateField(field)
    }
  }

  /**
   * Set field error
   */
  const setFieldError = <K extends keyof T>(field: K, error: string) => {
    errors.value[field] = error
  }

  /**
   * Set field touched state
   */
  const setFieldTouched = <K extends keyof T>(field: K, isTouched: boolean = true) => {
    touched.value[field] = isTouched

    if (validateOnBlur && isTouched) {
      validateField(field)
    }
  }

  /**
   * Set multiple errors at once
   */
  const setErrors = (newErrors: Partial<Record<keyof T, string>>) => {
    errors.value = { ...errors.value, ...newErrors }
  }

  /**
   * Set multiple values at once
   */
  const setValues = (newValues: Partial<T>) => {
    values.value = { ...values.value, ...newValues }
  }

  /**
   * Validate a single field
   */
  const validateField = async <K extends keyof T>(field: K): Promise<boolean> => {
    const rules = validationRules[field]

    if (!rules) {
      // No validation rules, field is valid
      delete errors.value[field]
      return true
    }

    const fieldRules = Array.isArray(rules) ? rules : [rules]
    const value = values.value[field]

    for (const rule of fieldRules) {
      try {
        const result = await rule(value)

        if (result === false) {
          setFieldError(field, 'Campo inválido')
          return false
        }

        if (typeof result === 'string') {
          setFieldError(field, result)
          return false
        }
      } catch (error) {
        setFieldError(field, 'Erro ao validar campo')
        return false
      }
    }

    // Field is valid, clear error
    delete errors.value[field]
    return true
  }

  /**
   * Validate all form fields
   */
  const validateForm = async (): Promise<boolean> => {
    const fields = Object.keys(validationRules) as Array<keyof T>
    const validationPromises = fields.map((field) => validateField(field))
    const results = await Promise.all(validationPromises)

    return results.every((result) => result)
  }

  /**
   * Handle form submission
   */
  const handleSubmit = async () => {
    // Mark all fields as touched
    const allFields = Object.keys(values.value) as Array<keyof T>
    allFields.forEach((field) => {
      touched.value[field] = true
    })

    // Validate form
    const isFormValid = await validateForm()

    if (!isFormValid) {
      return
    }

    // Submit form
    isSubmitting.value = true
    errors.value = {}

    try {
      await onSubmit(values.value)
    } catch (error) {
      // Handle validation errors from API
      const validationErrors = getValidationErrors(error)

      if (validationErrors) {
        const formErrors: Partial<Record<keyof T, string>> = {}

        Object.keys(validationErrors).forEach((key) => {
          const fieldError = getFieldError(validationErrors, key)
          if (fieldError) {
            formErrors[key as keyof T] = fieldError
          }
        })

        setErrors(formErrors)
      }

      throw error
    } finally {
      isSubmitting.value = false
    }
  }

  /**
   * Reset form to initial values
   */
  const handleReset = () => {
    values.value = { ...initialValues }
    errors.value = {}
    touched.value = {}
  }

  /**
   * Clear all errors
   */
  const clearErrors = () => {
    errors.value = {}
  }

  return {
    values,
    errors,
    touched,
    isValid,
    isSubmitting,
    isDirty,

    setFieldValue,
    setFieldError,
    setFieldTouched,
    setErrors,
    setValues,
    validateField,
    validateForm,
    handleSubmit,
    handleReset,
    clearErrors,
  }
}
