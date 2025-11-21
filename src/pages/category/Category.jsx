import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import axios from '../../api/axios'
import ProductCard from '../../components/ProductCard'
import api from '../../api/axios'

export default function Category() {
	const { slug } = useParams()
	const [category, setCategory] = useState(null)
	const [products, setProducts] = useState([])
	const [loading, setLoading] = useState(true)

	useEffect(() => {
		fetchCategoryData()
	}, [slug])

	const fetchCategoryData = async () => {
		try {
			// First get category details
			const categoryRes = await api.get(`/categories/${slug}`)
			const categoryData = categoryRes.data
			setCategory(categoryData)
			
			// Then get products for this category using category ID
			const productsRes = await api.get(`/products?categoryId=${categoryData.id}`)
			setProducts(productsRes.data.products)
		} catch (error) {
			console.error('Error fetching category:', error)
		} finally {
			setLoading(false)
		}
	}

	if (loading) return <div className="p-8 text-center">Loading...</div>
	if (!category) return <div className="p-8 text-center">Category not found</div>

	return (
		<div className="min-h-screen">
			{/* Category Header */}
			<div className="bg-gradient-to-br from-space-600 via-water-600 to-air-500 relative overflow-hidden">
				<div className="absolute inset-0 bg-black/20"></div>
				<div className="relative max-w-7xl mx-auto px-4 py-20">
					<div className="text-center text-white">
						<h1 className="text-5xl font-bold mb-6">{category.name}</h1>
						{category.description && (
							<p className="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
								{category.description}
							</p>
						)}
					</div>
				</div>
			</div>

			{/* Products Grid */}
			<div className="max-w-7xl mx-auto px-4 py-12">
				{products.length > 0 ? (
					<>
						<div className="flex justify-between items-center mb-8">
							<h2 className="text-3xl font-bold text-neutral-900">
								Products ({products.length})
							</h2>
						</div>
						<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
							{products.map(product => (
								<ProductCard key={product.id} product={product} />
							))}
						</div>
					</>
				) : (
					<div className="text-center py-12">
						<div className="text-gray-400 mb-4">
							<svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
								<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2 2v-5m16 0H4" />
							</svg>
						</div>
						<h3 className="text-lg font-medium text-gray-900 mb-2">No products found</h3>
						<p className="text-gray-500">Check back later for new products in this category.</p>
					</div>
				)}
			</div>
		</div>
	)
}
