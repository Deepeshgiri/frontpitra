import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from '../../api/axios'
import { API_ENDPOINTS } from '../../utils/constants'

export default function Categories() {
	const [categories, setCategories] = useState([])
	const [loading, setLoading] = useState(true)

	useEffect(() => {
		fetchCategories()
	}, [])

	const fetchCategories = async () => {
		try {
			const response = await axios.get(API_ENDPOINTS.CATEGORIES.LIST)
			setCategories(response.data)
		} catch (error) {
			console.error('Error fetching categories:', error)
		} finally {
			setLoading(false)
		}
	}

	if (loading) return <div className="p-8 text-center">Loading...</div>

	return (
		<div className="min-h-screen bg-gray-50">
			<div className="max-w-7xl mx-auto px-4 py-8">
				<h1 className="text-3xl font-bold text-gray-900 mb-8">Shop by Category</h1>
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
					{categories.map(category => (
						<Link 
							key={category.id} 
							to={`/category/${category.slug}`}
							className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6 group"
						>
							<h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-blue-600">
								{category.name}
							</h3>
							{category.description && (
								<p className="text-gray-600 text-sm line-clamp-3">
									{category.description}
								</p>
							)}
						</Link>
					))}
				</div>
			</div>
		</div>
	)
}
