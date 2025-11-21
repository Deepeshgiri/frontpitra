import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { addToCart } from '../store/slices/cartSlice'

export default function SmallProductCard({ product }) {
  const dispatch = useDispatch()

  const handleAddToCart = (e) => {
    e.preventDefault()
    e.stopPropagation()
    
    dispatch(addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.ProductImages?.[0]?.imageUrl,
      qty: 1
    }))
  }

  return (
    <div className="bg-white rounded-lg shadow hover:shadow-md transition-shadow border">
      <Link to={`/product/${product.id}`}>
        <div className="aspect-square bg-gray-100 rounded-t-lg overflow-hidden">
          {product.ProductImages?.[0]?.imageUrl ? (
            <img 
              src={product.ProductImages[0].imageUrl} 
              alt={product.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
          )}
        </div>
      </Link>
      
      <div className="p-3">
        <Link to={`/product/${product.id}`}>
          <h3 className="font-medium text-gray-900 mb-1 text-sm line-clamp-2">
            {product.name}
          </h3>
        </Link>
        
        <div className="flex items-center justify-between">
          <span className="text-lg font-bold text-green-600">
            ${Number(product.price).toFixed(2)}
          </span>
          <button 
            onClick={handleAddToCart}
            className="text-xs bg-blue-600 text-white px-2 py-1 rounded hover:bg-blue-700 transition-colors"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  )
}