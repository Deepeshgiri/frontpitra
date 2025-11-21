import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { addToCart } from '../../store/slices/cartSlice'
import api from '../../api/axios'
import { API_ENDPOINTS } from '../../utils/constants'
import ProductCard from '../../components/ProductCard'
import { getImageUrl } from '../../utils/imageUtils'

function RelatedProducts({ categoryId, currentProductId }) {
	const [products, setProducts] = useState([])

	useEffect(() => {
		if (categoryId) {
			api.get(`${API_ENDPOINTS.PRODUCTS.LIST}?categoryId=${categoryId}&limit=4`)
				.then(r => {
					const filtered = r.data.products?.filter(p => p.id !== currentProductId) || []
					setProducts(filtered.slice(0, 4))
				})
				.catch(() => setProducts([]))
		}
	}, [categoryId, currentProductId])

	if (products.length === 0) return null

	return (
		<div className="section-nature bg-sand texture-overlay">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="text-center mb-16 fade-in">
					<h2 className="text-4xl font-bold mb-6 serif-heading text-charcoal">Similar Treasures</h2>
					<p className="text-xl text-neutral-600">Discover more pieces from this collection</p>
				</div>
				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
					{products.map((product, index) => (
						<div key={product.id} className="fade-in" style={{ animationDelay: `${index * 100}ms` }}>
							<ProductCard product={product} />
						</div>
					))}
				</div>
			</div>
		</div>
	)
}

function RecentProducts() {
	const [products, setProducts] = useState([])

	useEffect(() => {
		api.get(`${API_ENDPOINTS.PRODUCTS.LIST}?limit=6`)
			.then(r => setProducts(r.data.products?.slice(0, 6) || []))
			.catch(() => setProducts([]))
	}, [])

	if (products.length === 0) return null

	return (
		<div className="section-nature bg-white">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="text-center mb-16 fade-in">
					<h2 className="text-4xl font-bold mb-6 serif-heading text-charcoal">Latest Creations</h2>
					<p className="text-xl text-neutral-600">Fresh from our artisan workshops</p>
				</div>
				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
					{products.map((product, index) => (
						<div key={product.id} className="fade-in" style={{ animationDelay: `${index * 100}ms` }}>
							<ProductCard product={product} />
						</div>
					))}
				</div>
			</div>
		</div>
	)
}

export default function ProductDetail() {
	const { slug: id } = useParams()
	const [product, setProduct] = useState(null)
	const [loading, setLoading] = useState(true)
	const [quantity, setQuantity] = useState(1)
	const [selectedImageIndex, setSelectedImageIndex] = useState(0)
	const dispatch = useDispatch()

	useEffect(() => {
		console.log('Fetching product with id:', id)
		api.get(API_ENDPOINTS.PRODUCTS.GET(id))
			.then(r => {
				console.log('Product data:', r.data)
				setProduct(r.data)
				setLoading(false)
			})
			.catch(err => {
				console.error('Error fetching product:', err)
				setLoading(false)
			})
	}, [id])

	const handleAddToCart = () => {
		dispatch(addToCart({
			id: product.id,
			name: product.name,
			price: product.price,
			image: product.ProductImages?.[0]?.imageUrl,
			qty: quantity
		}))
	}

	if (loading) {
		return (
			<div className="min-h-screen flex items-center justify-center">
				<div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
			</div>
		)
	}

	if (!product) {
		return (
			<div className="min-h-screen flex items-center justify-center">
				<div className="text-center">
					<h2 className="text-2xl font-bold text-gray-900 mb-4">Product not found</h2>
					<Link to="/products" className="text-blue-600 hover:underline">Back to products</Link>
				</div>
			</div>
		)
	}

	return (
		<div className="min-h-screen bg-beige">
			{/* Breadcrumb Navigation */}
			<div className="bg-white border-b border-sand">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
					<nav className="flex items-center space-x-2 text-sm">
						<Link to="/products" className="text-neutral-600 hover:text-charcoal transition-colors font-medium">
							Collection
						</Link>
						<span className="text-neutral-400">•</span>
						{product.Category && (
							<>
								<span className="text-neutral-600">{product.Category.name}</span>
								<span className="text-neutral-400">•</span>
							</>
						)}
						<span className="text-charcoal font-medium">{product.name}</span>
					</nav>
				</div>
			</div>

			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
				<div className="nature-card overflow-hidden">
					<div className="grid grid-cols-1 lg:grid-cols-2 gap-16 p-12">
						{/* Product Images */}
						<div className="fade-in">
							<div className="aspect-square bg-gradient-to-br from-sand to-beige rounded-3xl overflow-hidden shadow-luxury hover-glow">
								{product.ProductImages?.[selectedImageIndex]?.imageUrl ? (
									<img 
										src={getImageUrl(product.ProductImages[selectedImageIndex].imageUrl)} 
										alt={product.name}
										className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
									/>
								) : (
									<div className="w-full h-full flex items-center justify-center">
										<div className="text-center">
											<div className="text-8xl mb-4">🌿</div>
											<p className="text-neutral-500 serif-heading">Artisan Image Coming Soon</p>
										</div>
									</div>
								)}
							</div>
							
							{/* Image Thumbnails */}
							{product.ProductImages && product.ProductImages.length > 1 && (
								<div className="grid grid-cols-4 gap-4 mt-6">
									{product.ProductImages.map((img, index) => (
										<div 
											key={index} 
											onClick={() => setSelectedImageIndex(index)}
											className={`aspect-square rounded-xl overflow-hidden cursor-pointer transition-all ${
												selectedImageIndex === index 
													? 'ring-4 ring-gold shadow-luxury' 
													: 'bg-sand hover-glow hover:ring-2 hover:ring-gold-200'
											}`}
										>
											<img 
												src={getImageUrl(img.imageUrl)} 
												alt={`${product.name} ${index + 1}`} 
												className="w-full h-full object-cover" 
											/>
										</div>
									))}
								</div>
							)}
						</div>

						{/* Product Info */}
						<div className="fade-in">
							{product.Category && (
								<div className="element-gold text-white px-6 py-3 rounded-full inline-block mb-6 shadow-luxury">
									<span className="font-medium">{product.Category.name} Collection</span>
								</div>
							)}

							<h1 className="text-4xl md:text-5xl font-bold text-charcoal mb-6 serif-heading leading-tight">
								{product.name}
							</h1>

							<div className="flex items-center mb-8">
								<div className="flex items-center mr-6">
									{[...Array(5)].map((_, i) => (
										<svg key={i} className={`w-6 h-6 ${i < 4 ? 'text-gold-400' : 'text-neutral-300'}`} fill="currentColor" viewBox="0 0 20 20">
											<path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
										</svg>
									))}
									<span className="ml-3 text-lg text-neutral-600 font-medium">(4.0)</span>
								</div>
								<span className="text-neutral-500">•</span>
								<span className="ml-6 text-lg text-neutral-600">Handcrafted</span>
							</div>

							<div className="mb-8">
								<div className="flex items-baseline gap-4">
									<span className="text-5xl font-bold text-charcoal serif-heading">
										${Number(product.price).toFixed(2)}
									</span>
									{product.originalPrice && (
										<span className="text-2xl text-neutral-500 line-through">
											${Number(product.originalPrice).toFixed(2)}
										</span>
									)}
								</div>
								<p className="text-neutral-600 mt-2">Crafted with sustainable materials</p>
							</div>

							{product.description && (
								<div className="mb-8">
									<h3 className="text-xl font-semibold mb-4 serif-heading text-charcoal">The Story</h3>
									<p className="text-lg text-neutral-700 leading-relaxed">{product.description}</p>
								</div>
							)}

							{product.Seller && (
								<div className="mb-8 p-6 bg-sand rounded-2xl border border-gold-200">
									<h3 className="font-semibold mb-2 serif-heading text-charcoal">Artisan</h3>
									<p className="text-lg font-medium text-neutral-800">{product.Seller.storeName}</p>
									<p className="text-neutral-600 mt-1">Master craftsperson</p>
								</div>
							)}

							<div className="mb-8">
								<label className="block text-lg font-semibold text-charcoal mb-4 serif-heading">Quantity</label>
								<div className="flex items-center space-x-4">
									<button
										onClick={() => setQuantity(Math.max(1, quantity - 1))}
										className="w-12 h-12 rounded-full bg-sand border-2 border-gold-200 flex items-center justify-center hover:bg-gold-100 hover:border-gold-300 transition-all shadow-sm"
									>
										<svg className="w-5 h-5 text-charcoal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
											<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
										</svg>
									</button>
									<span className="w-20 text-center font-bold text-2xl text-charcoal serif-heading">{quantity}</span>
									<button
										onClick={() => setQuantity(quantity + 1)}
										className="w-12 h-12 rounded-full bg-sand border-2 border-gold-200 flex items-center justify-center hover:bg-gold-100 hover:border-gold-300 transition-all shadow-sm"
									>
										<svg className="w-5 h-5 text-charcoal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
											<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
										</svg>
									</button>
								</div>
							</div>

							<div className="flex space-x-4 mb-8">
								<button
									onClick={handleAddToCart}
									className="flex-1 btn-nature py-4 px-8 text-lg font-semibold"
								>
									Add to Collection
								</button>
								<button className="px-6 py-4 border-2 border-gold-300 rounded-2xl hover:bg-gold-50 transition-all shadow-sm hover-glow">
									<svg className="w-6 h-6 text-charcoal" fill="none" stroke="currentColor" viewBox="0 0 24 24">
										<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
									</svg>
								</button>
							</div>

							<div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-neutral-600">
								<div className="flex items-center">
									<span className="text-green-500 mr-2">✓</span>
									<span>Free shipping over $50</span>
								</div>
								<div className="flex items-center">
									<span className="text-green-500 mr-2">✓</span>
									<span>30-day returns</span>
								</div>
								<div className="flex items-center">
									<span className="text-green-500 mr-2">✓</span>
									<span>Lifetime care guide</span>
								</div>
							</div>
						</div>
					</div>
				</div>

				{/* Related Products */}
				<RelatedProducts categoryId={product.categoryId} currentProductId={product.id} />

				{/* Recent Products */}
				<RecentProducts />
			</div>
		</div>
	)
}

