import { lazy } from 'react'

// Enhanced lazy loading with retry mechanism
export const lazyWithRetry = (importFunc, retries = 3) => {
  return lazy(() => 
    importFunc().catch(error => {
      if (retries > 0) {
        return new Promise(resolve => {
          setTimeout(() => resolve(lazyWithRetry(importFunc, retries - 1)), 1000)
        })
      }
      throw error
    })
  )
}

// Preload component for better UX
export const preloadComponent = (importFunc) => {
  importFunc()
}

// Batch preload multiple components
export const preloadComponents = (importFuncs) => {
  importFuncs.forEach(importFunc => preloadComponent(importFunc))
}