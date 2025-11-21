import { useState } from 'react'

export default function SearchFilters({ onFiltersChange, categories }) {
  const [filters, setFilters] = useState({
    priceRange: [0, 1000],
    category: 'all',
    rating: 0,
    inStock: false
  })

  const handleFilterChange = (key, value) => {
    const newFilters = { ...filters, [key]: value }
    setFilters(newFilters)
    onFiltersChange(newFilters)
  }

  return (
    <div className="nature-card p-6 space-y-6">
      <h3 className="text-lg font-semibold serif-heading text-charcoal">Refine Search</h3>
      
      {/* Price Range */}
      <div>
        <label className="block text-sm font-medium text-charcoal mb-3">Price Range</label>
        <div className="space-y-2">
          <input
            type="range"
            min="0"
            max="1000"
            value={filters.priceRange[1]}
            onChange={(e) => handleFilterChange('priceRange', [0, parseInt(e.target.value)])}
            className="w-full accent-gold"
          />
          <div className="flex justify-between text-sm text-neutral-600">
            <span>$0</span>
            <span>${filters.priceRange[1]}</span>
          </div>
        </div>
      </div>

      {/* Rating Filter */}
      <div>
        <label className="block text-sm font-medium text-charcoal mb-3">Minimum Rating</label>
        <div className="flex space-x-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              onClick={() => handleFilterChange('rating', star)}
              className={`text-2xl transition-colors ${
                star <= filters.rating ? 'text-gold-400' : 'text-gray-300'
              }`}
            >
              ★
            </button>
          ))}
        </div>
      </div>

      {/* In Stock */}
      <div className="flex items-center space-x-3">
        <input
          type="checkbox"
          checked={filters.inStock}
          onChange={(e) => handleFilterChange('inStock', e.target.checked)}
          className="w-4 h-4 text-gold focus:ring-gold border-sand rounded"
        />
        <label className="text-sm font-medium text-charcoal">In Stock Only</label>
      </div>

      {/* Clear Filters */}
      <button
        onClick={() => {
          const resetFilters = { priceRange: [0, 1000], category: 'all', rating: 0, inStock: false }
          setFilters(resetFilters)
          onFiltersChange(resetFilters)
        }}
        className="w-full py-2 text-sm text-neutral-600 hover:text-charcoal transition-colors border border-sand rounded-lg hover:bg-sand"
      >
        Clear All Filters
      </button>
    </div>
  )
}