import { Suspense } from 'react'
import LoadingSpinner from './LoadingSpinner'

export default function LazyRoute({ children, fallback }) {
  return (
    <Suspense fallback={fallback || <LoadingSpinner fullPage />}>
      {children}
    </Suspense>
  )
}