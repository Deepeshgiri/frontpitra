import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addToCart } from '../store/slices/cartSlice'
import Modal from './Modal'
import LazyImage from './LazyImage'

export default function QuickViewModal({ product, isOpen, onClose }) {
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const dispatch = useDispatch()

  if (!product) return null

  const handleAddToCart = () => {
    dispatch(addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.ProductImages?.[0]?.imageUrl || '/placeholder.jpg',
      quantity
    }))
    onClose()
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Quick View" size="xl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Images */}
        <div className="space-y-4">
          <div className="aspect-square overflow-hidden rounded-2xl bg-sand">
            <LazyImage
              src={product.ProductImages?.[selectedImage]?.imageUrl || '/placeholder.jpg'}
              alt={product.name}
              className="hover:scale-105 transition-transform duration-500"
            />
          </div>
          {product.ProductImages?.length > 1 && (
            <div className="flex space-x-2">
              {product.ProductImages.slice(0, 4).map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-all ${
                    selectedImage === idx ? 'border-gold' : 'border-sand hover:border-gold/50'
                  }`}
                >
                  <LazyImage src={img.imageUrl} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold serif-heading text-charcoal mb-2">{product.name}</h2>
            <div className="flex items-center space-x-4 mb-4">
              <span className="text-3xl font-bold text-charcoal">${product.price}</span>
              {product.originalPrice && (
                <span className="text-lg text-neutral-500 line-through">${product.originalPrice}</span>
              )}
            </div>
            {product.avgRating && (
              <div className="flex items-center space-x-2 mb-4">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className={`text-lg ${i < Math.floor(product.avgRating) ? 'text-gold-400' : 'text-gray-300'}`}>
                      ★
                    </span>
                  ))}
                </div>
                <span className="text-sm text-neutral-600">({product.avgRating})</span>
              </div>
            )}
          </div>

          <p className="text-neutral-700 leading-relaxed">{product.description}</p>

          {/* Quantity & Add to Cart */}
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <label className="text-sm font-medium text-charcoal">Quantity:</label>
              <div className="flex items-center border-2 border-sand rounded-lg">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2 hover:bg-sand transition-colors"
                >
                  -
                </button>
                <span className="px-4 py-2 font-medium">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-2 hover:bg-sand transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            <div className="flex space-x-4">
              <button
                onClick={handleAddToCart}
                className="flex-1 btn-nature py-3 text-lg"
              >
                Add to Cart
              </button>
              <button className="px-6 py-3 border-2 border-sand text-charcoal rounded-xl hover:bg-sand transition-colors">
                ♡
              </button>
            </div>
          </div>

          {/* Product Details */}
          <div className="border-t border-sand pt-6 space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-neutral-600">Category:</span>
              <span className="font-medium text-charcoal">{product.Category?.name}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-neutral-600">Stock:</span>
              <span className="font-medium text-green-600">In Stock</span>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  )
}