export default function SkeletonLoader({ type = 'card', count = 1 }) {
  const CardSkeleton = () => (
    <div className="nature-card p-6 animate-pulse">
      <div className="aspect-square bg-gradient-to-r from-sand to-beige rounded-2xl mb-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer"></div>
      </div>
      <div className="space-y-3">
        <div className="h-4 bg-gradient-to-r from-sand to-beige rounded-full"></div>
        <div className="h-4 bg-gradient-to-r from-sand to-beige rounded-full w-2/3"></div>
        <div className="h-6 bg-gradient-to-r from-sand to-beige rounded-full w-1/2"></div>
      </div>
    </div>
  )

  const ListSkeleton = () => (
    <div className="bg-white rounded-lg p-4 animate-pulse border border-sand">
      <div className="flex space-x-4">
        <div className="w-16 h-16 bg-gradient-to-r from-sand to-beige rounded-lg"></div>
        <div className="flex-1 space-y-2">
          <div className="h-4 bg-gradient-to-r from-sand to-beige rounded w-3/4"></div>
          <div className="h-3 bg-gradient-to-r from-sand to-beige rounded w-1/2"></div>
        </div>
      </div>
    </div>
  )

  return (
    <div className="space-y-6">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} style={{ animationDelay: `${i * 100}ms` }}>
          {type === 'card' ? <CardSkeleton /> : <ListSkeleton />}
        </div>
      ))}
    </div>
  )
}