import { useState, useEffect } from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import api from '../api/axios'
import { API_ENDPOINTS } from '../utils/constants'

export default function Wishlist() {
  const { user } = useSelector(state => state.auth)
  const [wishlist, setWishlist] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user) {
      fetchWishlist()
    } else {
      setLoading(false)
    }
  }, [user])

  const fetchWishlist = async () => {
    try {
      const res = await api.get(API_ENDPOINTS.WISHLIST.LIST)
      setWishlist(res.data)
    } catch (err) {
      console.error('Failed to fetch wishlist:', err)
    } finally {
      setLoading(false)
    }
  }

  const removeFromWishlist = async (productId) => {
    try {
      await api.delete(`/wishlist/${productId}`)
      setWishlist(wishlist.filter(item => item.Product.id !== productId))
    } catch (err) {
      console.error('Failed to remove from wishlist:', err)
    }
  }

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold mb-4">Please login to view your wishlist</h1>
        <Link to="/login" className="bg-blue-600 text-white px-6 py-2 rounded">
          Login
        </Link>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600 mx-auto"></div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">My Wishlist</h1>
      
      {wishlist.length === 0 ? (
        <div className="text-center py-16">
          <h2 className="text-xl text-gray-600 mb-4">Your wishlist is empty</h2>
          <Link to="/products" className="bg-blue-600 text-white px-6 py-2 rounded">
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {wishlist.map(item => (
            <div key={item.id} className="bg-white rounded-lg shadow border">
              <Link to={`/product/${item.Product.id}`}>
                <div className="aspect-square bg-gray-100 rounded-t-lg overflow-hidden">
                  {item.Product.ProductImages?.[0]?.imageUrl ? (
                    <img 
                      src={item.Product.ProductImages[0].imageUrl} 
                      alt={item.Product.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                      <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                  )}
                </div>
              </Link>
              
              <div className="p-4">
                <Link to={`/product/${item.Product.id}`}>
                  <h3 className="font-medium text-gray-900 mb-2 line-clamp-2">
                    {item.Product.name}
                  </h3>
                </Link>
                
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xl font-bold text-green-600">
                    ${Number(item.Product.price).toFixed(2)}
                  </span>
                  {item.Product.originalPrice && item.Product.originalPrice > item.Product.price && (
                    <span className="text-sm text-gray-400 line-through">
                      ${Number(item.Product.originalPrice).toFixed(2)}
                    </span>
                  )}
                </div>
                
                <button 
                  onClick={() => removeFromWishlist(item.Product.id)}
                  className="w-full py-2 px-4 rounded font-medium bg-red-600 text-white hover:bg-red-700 transition-colors"
                >
                  Remove from Wishlist
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
