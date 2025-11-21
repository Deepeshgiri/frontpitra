import { useAdvancedLazyLoad } from '../hooks/useAdvancedLazyLoad'
import ProductCard from './ProductCard'

export default function LazyProductGrid({ products, className = '', delay = 100 }) {
  const [ref, isInView] = useAdvancedLazyLoad({ 
    threshold: 0.1, 
    delay,
    rootMargin: '100px'
  })

  return (
    <div ref={ref} className={className}>
      {isInView ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <div 
              key={product.id} 
              className="fade-in"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {Array.from({ length: products.length }).map((_, i) => (
            <div key={i} className="h-96 bg-gray-200 animate-pulse rounded-lg"></div>
          ))}
        </div>
      )}
    </div>
  )
}