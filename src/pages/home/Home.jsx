import { useEffect, useState } from 'react'
import api from '../../api/axios'
import { Link } from 'react-router-dom'
import { API_ENDPOINTS } from '../../utils/constants'
import ProductCard from '../../components/ProductCard'
import BannerCarousel from '../../components/BannerCarousel'
import PremiumSeparator from '../../components/PremiumSeparator'
import CraftStories from '../../components/CraftStories'
import LazySection from '../../components/LazySection'
import LazyImage from '../../components/LazyImage'
import HeroSection from '../../components/HeroSection'

export default function Home() {
	const [banners, setBanners] = useState([])
	const [heroData, setHeroData] = useState(null)
	const [products, setProducts] = useState([])
	const [categories, setCategories] = useState([])
	const [loading, setLoading] = useState(true)

	useEffect(() => { 
		Promise.all([
			api.get(API_ENDPOINTS.CMS.BANNERS).catch((err) => {
				console.error('Failed to fetch banners:', err)
				return { data: { banners: [] } }
			}),
			api.get(API_ENDPOINTS.CMS.HERO).catch(() => ({ data: null })),
			api.get(`${API_ENDPOINTS.PRODUCTS.LIST}?limit=8`).catch(() => ({ data: { products: [] } })),
			api.get(API_ENDPOINTS.CATEGORIES.LIST).catch(() => ({ data: [] }))
		]).then(([bannersRes, heroRes, productsRes, categoriesRes]) => {
			console.log('Banners response:', bannersRes.data)
			const activeBanners = (bannersRes.data.banners || bannersRes.data || [])
				.filter(banner => banner.isActive)
				.sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0))
			setBanners(activeBanners)
			setHeroData(heroRes.data)
			setProducts(productsRes.data.products || [])
			setCategories(categoriesRes.data || [])
			setLoading(false)
		})
	}, [])

	if (loading) {
		return (
			<div className="min-h-screen flex items-center justify-center">
				<div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gold"></div>
			</div>
		)
	}

	return (
		<div className="min-h-screen">
			{/* Hero Section */}
			<div className="relative">
				<HeroSection heroData={heroData} />
			</div>

			{/* Banner Carousel */}
			{banners.length > 0 && (
				<>
					<PremiumSeparator />
					<BannerCarousel banners={banners} />
				</>
			)}

			<PremiumSeparator />
			
			{/* About Section */}
			<LazySection className="section-nature bg-white">
				<div className="container mx-auto px-4">
					<div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center">
						<div className="fade-in order-2 lg:order-1">
							<LazyImage 
								src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&h=400&fit=crop" 
								alt="Artisan crafting jewelry" 
								className="rounded-2xl shadow-lg hover-glow w-full h-auto"
							/>
						</div>
						<div className="fade-in order-1 lg:order-2 text-center lg:text-left">
							<h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6 serif-heading gold-accent">
								Crafted by Hand. Inspired by Nature.
							</h2>
							<p className="text-base md:text-lg text-gray-600 mb-4 md:mb-6 leading-relaxed">
								Each piece in our collection is a story of craft and nature blended in timeless beauty. 
								We source natural stones, shells, and wood from sustainable origins, transforming them 
								into wearable art that connects you to the earth's essence.
							</p>
							<p className="text-base md:text-lg text-gray-600 mb-6 md:mb-8 leading-relaxed">
								Our artisans spend hours perfecting every detail, ensuring that each piece carries 
								the soul of its natural materials and the passion of its creator.
							</p>
							<Link to="/about" className="btn-nature inline-block">
								Our Story
							</Link>
						</div>
					</div>
				</div>
			</LazySection>

			<PremiumSeparator />

			{/* Craftsmanship Process */}
			<LazySection>
				<CraftStories />
			</LazySection>

			<PremiumSeparator />

			{/* Hero Section */}
			<div className="hero-nature texture-overlay">
				<div className="container mx-auto px-4 text-center text-white">
					<div className="fade-in max-w-4xl mx-auto">
						<h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 md:mb-6 serif-heading">
							Handcrafted Elegance from Nature
						</h1>
						<p className="text-lg sm:text-xl md:text-2xl mb-6 md:mb-8 text-gray-200 max-w-3xl mx-auto px-4">
							Each piece tells a story of earth, sea, and sky - crafted by hand with love and natural materials
						</p>
						<div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center">
							<Link to="/products" className="btn-nature px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg w-full sm:w-auto">
								Shop the Collection
							</Link>
							<Link to="/categories" className="btn-outline px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg w-full sm:w-auto">
								Discover Stories
							</Link>
						</div>
					</div>
				</div>
			</div>

			<PremiumSeparator />

			{/* Collections with Products */}
			{categories.length > 0 && (
				<div className="section-nature bg-white">
					<div className="container mx-auto px-4">
						<div className="text-center mb-12 md:mb-16 fade-in">
							<h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6 serif-heading">
								Jewelry Collections
							</h2>
							<p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto px-4">
								Explore our handcrafted jewelry organized by type
							</p>
						</div>
						{categories.slice(0, 4).map((cat, index) => {
							const icons = ['👂', '✨', '🔗', '📿']
							const categoryProducts = products.filter(p => p.categoryId === cat.id).slice(0, 3)
							return (
								<div key={cat.id}>
									<div className="mb-12 md:mb-20 fade-in">
										<div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 md:mb-8 gap-4">
											<div className="flex items-center gap-3 md:gap-4 text-center sm:text-left">
												<div className="text-3xl md:text-4xl">{icons[index]}</div>
												<div>
													<h3 className="text-xl md:text-2xl font-bold serif-heading">{cat.name}</h3>
													<p className="text-sm md:text-base text-gray-600 max-w-2xl">{cat.description}</p>
												</div>
											</div>
											<Link to={`/category/${cat.slug}`} className="btn-nature inline-block">
												View All {cat.name}
											</Link>
										</div>
										{categoryProducts.length > 0 && (
											<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-6 md:mb-8">
												{categoryProducts.map((product) => (
													<ProductCard key={product.id} product={product} />
												))}
											</div>
										)}
									</div>
									{index < categories.slice(0, 4).length - 1 && <PremiumSeparator />}
								</div>
							)
						})}
					</div>
				</div>
			)}

			<PremiumSeparator />

			{/* Featured Products */}
			<div className="section-nature bg-beige texture-overlay">
				<div className="container mx-auto px-4">
					<div className="text-center mb-12 md:mb-16 fade-in">
						<h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6 serif-heading">
							Artisan Favorites
						</h2>
						<p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto px-4">
							Handpicked pieces that showcase the beauty of natural craftsmanship
						</p>
					</div>
					
					{products.length > 0 ? (
						<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
							{products.map((product) => (
								<div key={product.id} className="fade-in">
									<ProductCard product={product} />
								</div>
							))}
						</div>
					) : (
						<div className="text-center py-12 md:py-16 fade-in">
							<div className="text-4xl md:text-6xl mb-4 md:mb-6">🌿</div>
							<h3 className="text-xl md:text-2xl font-semibold mb-3 md:mb-4 serif-heading">New Creations Coming Soon</h3>
							<p className="text-gray-600 mb-6 md:mb-8 px-4">Our artisans are crafting beautiful new pieces inspired by nature</p>
						</div>
					)}
				</div>
			</div>

			<PremiumSeparator />

			{/* Newsletter */}
			<div className="section-nature bg-charcoal text-white">
				<div className="container mx-auto px-4 text-center">
					<div className="fade-in max-w-2xl mx-auto">
						<h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6 serif-heading">
							Join Our Craft Circle
						</h2>
						<p className="text-lg md:text-xl mb-6 md:mb-8 text-gray-300 px-4">
							Be the first to discover new collections and hear stories from our artisans
						</p>
						<div className="flex flex-col sm:flex-row gap-3 sm:gap-4 max-w-lg mx-auto">
							<input 
								type="email" 
								placeholder="Your email address" 
								className="flex-1 px-4 sm:px-6 py-3 sm:py-4 rounded-full text-charcoal focus:outline-none focus:ring-2 focus:ring-gold bg-white text-sm sm:text-base"
							/>
							<button className="btn-nature px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base">
								Subscribe
							</button>
						</div>
					</div>
				</div>
			</div>
		</div>
	)
}