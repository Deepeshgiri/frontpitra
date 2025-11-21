import { useState, useEffect } from 'react'
import ProductCard from '../../components/ProductCard'
import api from '../../api/axios'
import { API_ENDPOINTS } from '../../utils/constants'

export default function Products() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [sortBy, setSortBy] = useState('newest')
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    Promise.all([
      api.get(API_ENDPOINTS.PRODUCTS.LIST),
      api.get(API_ENDPOINTS.CATEGORIES.LIST)
    ]).then(([productsRes, categoriesRes]) => {
      setProducts(productsRes.data.products || [])
      setCategories(categoriesRes.data || [])
      setLoading(false)
    }).catch(() => {
      setLoading(false)
    })
  }, [])

  const filteredProducts = products
    .filter(product => 
      selectedCategory === 'all' || product.Category?.name.toLowerCase() === selectedCategory
    )
    .filter(product =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      switch (sortBy) {
        case 'price-low': return a.price - b.price
        case 'price-high': return b.price - a.price
        case 'rating': return (b.rating || 0) - (a.rating || 0)
        default: return b.id - a.id
      }
    })

  return (
    <div className="min-h-screen bg-beige">
      {/* Luxurious Header */}
      <div className="hero-nature-short texture-overlay">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <div className="fade-in">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 serif-heading">
              Artisan Collection
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto">
              Discover handcrafted treasures inspired by nature's timeless beauty
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Elegant Sidebar */}
          <div className="lg:w-80 flex-shrink-0">
            <div className="nature-card p-8 sticky top-24">
              {/* Search */}
              <div className="mb-8">
                <label className="block text-lg font-semibold text-charcoal mb-4 serif-heading">Discover</label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search treasures..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 border-2 border-sand rounded-full focus:ring-2 focus:ring-gold focus:border-gold transition-all bg-white shadow-sm"
                  />
                  <svg className="absolute left-4 top-4 h-6 w-6 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
              </div>

              {/* Categories */}
              <div className="mb-8">
                <label className="block text-lg font-semibold text-charcoal mb-4 serif-heading">Collections</label>
                <div className="space-y-3">
                  <button
                    onClick={() => setSelectedCategory('all')}
                    className={`w-full text-left px-6 py-4 rounded-2xl transition-all font-medium ${
                      selectedCategory === 'all' 
                        ? 'element-gold text-white shadow-luxury' 
                        : 'hover:bg-sand hover:shadow-sm text-charcoal'
                    }`}
                  >
                    <span className="flex items-center">
                      <span className="mr-3 text-xl">✨</span>
                      All Collections
                    </span>
                  </button>
                  {categories.map((category, index) => {
                    const icons = ['👂', '💍', '🔗', '📿', '💎', '🌿']
                    return (
                      <button
                        key={category.id}
                        onClick={() => setSelectedCategory(category.name.toLowerCase())}
                        className={`w-full text-left px-6 py-4 rounded-2xl transition-all font-medium ${
                          selectedCategory === category.name.toLowerCase() 
                            ? 'element-gold text-white shadow-luxury' 
                            : 'hover:bg-sand hover:shadow-sm text-charcoal'
                        }`}
                      >
                        <span className="flex items-center justify-between">
                          <span className="flex items-center">
                            <span className="mr-3 text-xl">{icons[index] || '💎'}</span>
                            {category.name}
                          </span>
                          {category.count && (
                            <span className="text-sm opacity-70">{category.count}</span>
                          )}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Sort */}
              <div>
                <label className="block text-lg font-semibold text-charcoal mb-4 serif-heading">Arrange By</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-6 py-4 border-2 border-sand rounded-2xl focus:ring-2 focus:ring-gold focus:border-gold transition-all bg-white shadow-sm font-medium"
                >
                  <option value="newest">Newest Creations</option>
                  <option value="price-low">Price: Accessible First</option>
                  <option value="price-high">Price: Premium First</option>
                  <option value="rating">Most Cherished</option>
                </select>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="flex-1">
            <div className="flex justify-between items-center mb-12">
              <div className="fade-in">
                <p className="text-lg text-neutral-600 serif-heading">
                  <span className="font-semibold text-charcoal">{filteredProducts.length}</span> handcrafted pieces
                  {products.length !== filteredProducts.length && (
                    <span className="text-neutral-500"> of {products.length} total</span>
                  )}
                </p>
              </div>
            </div>

            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {[...Array(6)].map((_, i) => (
                  <div key={i} className="nature-card p-6 animate-pulse">
                    <div className="aspect-square bg-sand rounded-2xl mb-6"></div>
                    <div className="h-4 bg-sand rounded mb-3"></div>
                    <div className="h-4 bg-sand rounded w-2/3"></div>
                  </div>
                ))}
              </div>
            ) : filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProducts.map((product, index) => (
                  <div 
                    key={product.id} 
                    className="fade-in hover-glow"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-24 fade-in">
                <div className="text-8xl mb-8">🌿</div>
                <h3 className="text-3xl font-bold text-charcoal mb-4 serif-heading">No treasures found</h3>
                <p className="text-xl text-neutral-600 mb-12 max-w-md mx-auto">
                  Our artisans are crafting new pieces. Try exploring different collections.
                </p>
                <button
                  onClick={() => {
                    setSearchTerm('')
                    setSelectedCategory('all')
                  }}
                  className="btn-nature px-8 py-4 text-lg"
                >
                  Explore All Collections
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
