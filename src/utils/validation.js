export const validators = {
  required: (value) => value?.toString().trim() ? null : 'This field is required',
  email: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? null : 'Invalid email format',
  minLength: (min) => (value) => value?.length >= min ? null : `Minimum ${min} characters required`,
  maxLength: (max) => (value) => value?.length <= max ? null : `Maximum ${max} characters allowed`,
  number: (value) => !isNaN(value) && !isNaN(parseFloat(value)) ? null : 'Must be a valid number',
  positive: (value) => parseFloat(value) > 0 ? null : 'Must be a positive number',
  url: (value) => {
    try {
      new URL(value)
      return null
    } catch {
      return 'Invalid URL format'
    }
  }
}

export function validateForm(data, rules) {
  const errors = {}
  
  Object.keys(rules).forEach(field => {
    const fieldRules = Array.isArray(rules[field]) ? rules[field] : [rules[field]]
    const value = data[field]
    
    for (const rule of fieldRules) {
      const error = rule(value)
      if (error) {
        errors[field] = error
        break
      }
    }
  })
  
  return {
    isValid: Object.keys(errors).length === 0,
    errors
  }
}