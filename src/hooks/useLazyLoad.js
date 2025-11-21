import { useState, useEffect, useRef } from 'react'

export function useLazyLoad(callback, options = {}) {
  const [isInView, setIsInView] = useState(false)
  const [hasLoaded, setHasLoaded] = useState(false)
  const elementRef = useRef()

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasLoaded) {
          setIsInView(true)
          setHasLoaded(true)
          callback()
          if (options.once !== false) {
            observer.disconnect()
          }
        }
      },
      {
        threshold: options.threshold || 0.1,
        rootMargin: options.rootMargin || '50px'
      }
    )

    if (elementRef.current) {
      observer.observe(elementRef.current)
    }

    return () => observer.disconnect()
  }, [callback, hasLoaded, options.threshold, options.rootMargin, options.once])

  return [elementRef, isInView, hasLoaded]
}