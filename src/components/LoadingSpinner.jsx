export default function LoadingSpinner({ size = 'md', color = 'gold', fullPage = false }) {
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-8 w-8', 
    lg: 'h-12 w-12',
    xl: 'h-16 w-16'
  }
  
  const colorClasses = {
    blue: 'border-blue-600',
    purple: 'border-purple-600',
    green: 'border-green-600',
    red: 'border-red-600',
    gold: 'border-gold'
  }

  const spinner = (
    <div className={`animate-spin rounded-full border-2 border-gray-200 ${colorClasses[color]} ${sizeClasses[size]}`} style={{ borderTopColor: 'transparent' }}></div>
  )

  if (fullPage) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-cream-50 via-cream-100 to-gold-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-gold mx-auto mb-4"></div>
          <p className="text-gray-600 serif-heading">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex items-center justify-center">
      {spinner}
    </div>
  )
}