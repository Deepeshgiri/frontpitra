import { useState, useCallback } from 'react'
import { validateForm } from '../utils/validation'

export function useForm(initialValues = {}, validationRules = {}) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const setValue = useCallback((name, value) => {
    setValues(prev => ({ ...prev, [name]: value }))
    
    if (touched[name] && validationRules[name]) {
      const fieldRules = Array.isArray(validationRules[name]) ? validationRules[name] : [validationRules[name]]
      let error = null
      for (const rule of fieldRules) {
        error = rule(value)
        if (error) break
      }
      setErrors(prev => ({ ...prev, [name]: error }))
    }
  }, [touched, validationRules])

  const setFieldTouched = useCallback((name) => {
    setTouched(prev => ({ ...prev, [name]: true }))
  }, [])

  const handleChange = useCallback((e) => {
    const { name, value, type, checked } = e.target
    setValue(name, type === 'checkbox' ? checked : value)
  }, [setValue])

  const handleBlur = useCallback((e) => {
    const { name } = e.target
    setFieldTouched(name)
  }, [setFieldTouched])

  const validate = useCallback(() => {
    const validation = validateForm(values, validationRules)
    setErrors(validation.errors)
    return validation.isValid
  }, [values, validationRules])

  const handleSubmit = useCallback((onSubmit) => {
    return async (e) => {
      e.preventDefault()
      setIsSubmitting(true)
      
      const isValid = validate()
      if (isValid) {
        try {
          await onSubmit(values)
        } catch (error) {
          console.error('Form submission error:', error)
        }
      }
      
      setIsSubmitting(false)
    }
  }, [values, validate])

  const reset = useCallback(() => {
    setValues(initialValues)
    setErrors({})
    setTouched({})
    setIsSubmitting(false)
  }, [initialValues])

  return {
    values,
    errors,
    touched,
    isSubmitting,
    handleChange,
    handleBlur,
    handleSubmit,
    setValue,
    setFieldTouched,
    validate,
    reset
  }
}