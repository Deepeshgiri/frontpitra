import { useState, useEffect, useRef, useCallback } from 'react'

export function useAdvancedLazyLoad(options = {}) {
  const [isInView, setIsInView] = useState(false)
  const [hasLoaded, setHasLoaded] = useState(false)
  const elementRef = useRef()
  const observerRef = useRef()

  const {
    threshold = 0.1,
    rootMargin = '50px',
    once = true,
    onIntersect,
    delay = 0
  } = options

  const handleIntersection = useCallback((entries) => {
    const [entry] = entries
    
    if (entry.isIntersecting && (!once || !hasLoaded)) {
      if (delay > 0) {
        setTimeout(() => {
          setIsInView(true)
          setHasLoaded(true)
          onIntersect?.()
        }, delay)
      } else {
        setIsInView(true)
        setHasLoaded(true)
        onIntersect?.()
      }
      
      if (once && observerRef.current) {
        observerRef.current.disconnect()
      }
    }
  }, [once, hasLoaded, onIntersect, delay])

  useEffect(() => {
    if (!elementRef.current) return

    observerRef.current = new IntersectionObserver(handleIntersection, {
      threshold,
      rootMargin
    })

    observerRef.current.observe(elementRef.current)

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect()
      }
    }
  }, [handleIntersection, threshold, rootMargin])

  return [elementRef, isInView, hasLoaded]
}