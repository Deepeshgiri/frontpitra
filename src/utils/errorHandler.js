export function getErrorMessage(error) {
  if (error.response?.data?.error) {
    return error.response.data.error
  }
  
  if (error.response?.data?.message) {
    return error.response.data.message
  }
  
  if (error.message) {
    return error.message
  }
  
  return 'An unexpected error occurred'
}

export function handleApiError(error, toast) {
  const message = getErrorMessage(error)
  
  if (error.response?.status === 401) {
    toast.error('Please log in to continue')
    // Redirect to login
    window.location.href = '/login'
    return
  }
  
  if (error.response?.status === 403) {
    toast.error('You do not have permission to perform this action')
    return
  }
  
  if (error.response?.status === 404) {
    toast.error('The requested resource was not found')
    return
  }
  
  if (error.response?.status >= 500) {
    toast.error('Server error. Please try again later.')
    return
  }
  
  toast.error(message)
}

export function logError(error, context = '') {
  console.error(`Error ${context}:`, {
    message: error.message,
    stack: error.stack,
    response: error.response?.data,
    status: error.response?.status
  })
}