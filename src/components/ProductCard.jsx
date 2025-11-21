import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { addToCart } from '../store/slices/cartSlice'
import { API_ENDPOINTS } from '../utils/constants'
import LazyImage from './LazyImage'
import axios from '../api/axios'

export default function ProductCard({ product }) {
	const { user } = useSelector(s => s.auth)
	const dispatch = useDispatch()
	const [isInWishlist, setIsInWishlist] = useState(false)
	const [isWishlistLoading, setIsWishlistLoading] = useState(false)

	const handleAddToCart = () => {
		dispatch(addToCart({
			id: product.id,
			name: product.name,
			price: product.price,
			image: product.ProductImages?.[0]?.imageUrl || '/placeholder.jpg'
		}))
	}

	const toggleWishlist = async (e) => {
		e.preventDefault()
		if (!user) return
		
		setIsWishlistLoading(true)
		try {
			if (isInWishlist) {
				await axios.delete(API_ENDPOINTS.WISHLIST.DELETE(product.id))
				setIsInWishlist(false)
			} else {
				await axios.post(API_ENDPOINTS.WISHLIST.LIST, { productId: product.id })
				setIsInWishlist(true)
			}
		} catch (error) {
			console.error('Wishlist error:', error)
		} finally {
			setIsWishlistLoading(false)
		}
	}

	const discount = product.originalPrice ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 0

	return (
		<div className="group relative nature-card h-full flex flex-col">
			{discount > 0 && (
				<div className="absolute top-2 sm:top-4 left-2 sm:left-4 z-10 maroon-accent text-white px-2 sm:px-4 py-1 sm:py-2 rounded-full text-xs sm:text-sm font-bold shadow-luxury border border-yellow-400">
					-{discount}%
				</div>
			)}
			
			{user && (
				<button
					onClick={toggleWishlist}
					disabled={isWishlistLoading}
					className={`absolute top-2 sm:top-4 right-2 sm:right-4 z-10 p-1.5 sm:p-2 rounded-full transition-all ${
						isInWishlist 
							? 'element-fire text-white' 
							: 'bg-white text-neutral-600 hover:text-fire-500 shadow-sm'
					}`}
				>
					<svg className="w-4 h-4 sm:w-5 sm:h-5" fill={isInWishlist ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
						<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
					</svg>
				</button>
			)}

			<Link to={`/product/${product.id}`} className="block flex-1 flex flex-col">
				<div className="aspect-square overflow-hidden bg-gradient-to-br from-neutral-100 to-neutral-200 rounded-t-2xl">
					<LazyImage
						src={product.ProductImages?.[0]?.imageUrl || '/placeholder.jpg'}
						alt={product.name}
						className="group-hover:scale-110 transition-transform duration-500 w-full h-full object-cover"
					/>
				</div>
				
				<div className="p-3 sm:p-4 lg:p-6 flex-1 flex flex-col">
					<div className="flex items-center gap-1 sm:gap-2 mb-2 flex-wrap">
						{product.avgRating && (
							<div className="flex items-center gap-1">
								<div className="flex">
									{[...Array(5)].map((_, i) => (
										<svg key={i} className={`w-3 h-3 sm:w-4 sm:h-4 ${i < Math.floor(product.avgRating) ? 'text-gold-400' : 'text-charcoal-300'}`} fill="currentColor" viewBox="0 0 20 20">
											<path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
										</svg>
									))}
								</div>
								<span className="text-xs sm:text-sm text-neutral-600">({product.avgRating})</span>
							</div>
						)}
						{product.totalSold > 0 && (
							<span className="text-xs text-neutral-500">{product.totalSold} sold</span>
						)}
					</div>
					
					<h3 className="font-semibold text-sm sm:text-base lg:text-lg text-neutral-900 mb-2 line-clamp-2 group-hover:text-water-600 transition-colors flex-1">
						{product.name}
					</h3>
					
					<div className="flex items-center gap-2 mb-3 sm:mb-4 mt-auto">
						<span className="text-lg sm:text-xl font-bold text-neutral-900">${product.price}</span>
						{product.originalPrice && (
							<span className="text-xs sm:text-sm text-neutral-500 line-through">${product.originalPrice}</span>
						)}
					</div>
				</div>
			</Link>
			
			<div className="px-3 sm:px-4 lg:px-6 pb-3 sm:pb-4 lg:pb-6">
				<button
					onClick={handleAddToCart}
					className="btn-nature w-full text-sm sm:text-base py-2 sm:py-3"
				>
					Add to Cart
				</button>
			</div>
		</div>
	)
}
