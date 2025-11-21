import { useLazyLoad } from '../hooks/useLazyLoad'

export default function LazySection({ children, className = '', onLoad, threshold = 0.1 }) {
  const [ref, isInView] = useLazyLoad(() => {
    if (onLoad) onLoad()
  }, { threshold })

  return (
    <div ref={ref} className={className}>
      {isInView ? children : <div className="h-32 bg-gray-100 animate-pulse rounded"></div>}
    </div>
  )
}