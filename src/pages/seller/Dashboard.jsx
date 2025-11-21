import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../../api/axios'
import SellerLayout from '../../components/layouts/SellerLayout'
import { API_ENDPOINTS } from '../../utils/constants'


export default function SellerDashboard() {
	const [dashboardData, setDashboardData] = useState(null)
	const [products, setProducts] = useState([])
	const [orders, setOrders] = useState([])
	const [loading, setLoading] = useState(true)
	const [activeTab, setActiveTab] = useState('overview')

	useEffect(() => {
		Promise.all([
			api.get(API_ENDPOINTS.SELLERS.DASHBOARD),
			api.get(API_ENDPOINTS.PRODUCTS.LIST),
			api.get(API_ENDPOINTS.ORDERS.ME)
		]).then(([dashRes, prodRes, ordRes]) => {
			setDashboardData(dashRes.data)
			// Filter products by current seller
			const sellerProducts = prodRes.data.products?.filter(p => 
				p.sellerId === dashRes.data.seller?.id
			) || []
			setProducts(sellerProducts)
			setOrders(ordRes.data.orders || [])
			setLoading(false)
		}).catch(err => {
			console.error('Dashboard error:', err)
			setLoading(false)
		})
	}, [])

	const handleStatusUpdate = async (orderId, status) => {
		try {
			await api.put(`/orders/${orderId}/status`, { status })
			setOrders(orders.map(o => o.id === orderId ? { ...o, status } : o))
		} catch (err) {
			console.error('Status update error:', err)
		}
	}

	if (loading) return <div className="p-8 text-center">Loading...</div>

	// Handle different seller states
	if (!dashboardData?.seller) {
		return (
			<div className="p-8 text-center">
				<h2 className="text-2xl font-bold mb-4">Become a Seller</h2>
				<p className="text-gray-600 mb-6">Register your store to start selling</p>
				<Link to="/seller/register" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
					Register Store
				</Link>
			</div>
		)
	}

	// Handle pending approval state
	if (dashboardData?.pending) {
		return (
			<div className="p-8 text-center">
				<div className="max-w-md mx-auto">
					<div className="text-6xl mb-6">⏳</div>
					<h2 className="text-2xl font-bold mb-4 text-yellow-600">Application Under Review</h2>
					<p className="text-gray-600 mb-6">{dashboardData.message}</p>
					<div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
						<p className="text-sm text-yellow-800">
							Your seller application is being reviewed by our admin team. 
							You'll receive an email notification once approved.
						</p>
					</div>
				</div>
			</div>
		)
	}

	const { seller, stats } = dashboardData



	return (
		<SellerLayout>
				{/* Stats Cards */}
				<div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
					<div className="bg-white p-6 rounded-lg shadow">
						<h3 className="text-sm font-medium text-gray-500">Total Products</h3>
						<p className="text-3xl font-bold text-blue-600">{stats.products}</p>
					</div>
					<div className="bg-white p-6 rounded-lg shadow">
						<h3 className="text-sm font-medium text-gray-500">Total Orders</h3>
						<p className="text-3xl font-bold text-green-600">{stats.orders}</p>
					</div>
					<div className="bg-white p-6 rounded-lg shadow">
						<h3 className="text-sm font-medium text-gray-500">Revenue</h3>
						<p className="text-3xl font-bold text-purple-600">${stats.revenue?.toFixed(2) || '0.00'}</p>
					</div>
					<div className="bg-white p-6 rounded-lg shadow">
						<h3 className="text-sm font-medium text-gray-500">Earnings</h3>
						<p className="text-3xl font-bold text-orange-600">${stats.earnings?.toFixed(2) || '0.00'}</p>
					</div>
				</div>

				{/* Tabs */}
				<div className="bg-white rounded-lg shadow">
					<div className="border-b">
						<nav className="flex space-x-8 px-6">
							{['overview', 'products', 'orders'].map(tab => (
								<button
									key={tab}
									onClick={() => setActiveTab(tab)}
									className={`py-4 px-1 border-b-2 font-medium text-sm capitalize ${
										activeTab === tab
											? 'border-blue-500 text-blue-600'
											: 'border-transparent text-gray-500 hover:text-gray-700'
									}`}
								>
									{tab}
								</button>
							))}
						</nav>
					</div>

					<div className="p-6">
						{activeTab === 'overview' && (
							<div>
								<h3 className="text-lg font-medium mb-4">Quick Actions</h3>
								<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
									<Link to="/seller/products/new" className="p-4 border-2 border-dashed border-gray-300 rounded-lg text-center hover:border-blue-500">
										<div className="text-2xl mb-2">+</div>
										<div>Add New Product</div>
									</Link>
									<Link to="/seller/profile" className="p-4 border rounded-lg hover:shadow">
										<div className="font-medium">Store Profile</div>
										<div className="text-sm text-gray-500">Update store info</div>
									</Link>
									<Link to="/seller/analytics" className="p-4 border rounded-lg hover:shadow">
										<div className="font-medium">Analytics</div>
										<div className="text-sm text-gray-500">View detailed stats</div>
									</Link>
								</div>
							</div>
						)}

						{activeTab === 'products' && (
							<div>
								<div className="flex justify-between items-center mb-4">
									<h3 className="text-lg font-medium">My Products</h3>
									<Link to="/seller/products/new" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
										Add Product
									</Link>
								</div>
								<div className="overflow-x-auto">
									<table className="min-w-full divide-y divide-gray-200">
										<thead className="bg-gray-50">
											<tr>
												<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Product</th>
												<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Price</th>
												<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Stock</th>
												<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
											</tr>
										</thead>
										<tbody className="bg-white divide-y divide-gray-200">
											{products.map(product => (
												<tr key={product.id}>
													<td className="px-6 py-4 whitespace-nowrap">
														<div className="font-medium">{product.name}</div>
													</td>
													<td className="px-6 py-4 whitespace-nowrap">${product.price}</td>
													<td className="px-6 py-4 whitespace-nowrap">{product.stock}</td>
													<td className="px-6 py-4 whitespace-nowrap text-sm">
														<Link to={`/seller/products/${product.id}/edit`} className="text-blue-600 hover:underline mr-3">
															Edit
														</Link>
														<button className="text-red-600 hover:underline">
															Delete
														</button>
													</td>
												</tr>
											))}
										</tbody>
									</table>
								</div>
							</div>
						)}

						{activeTab === 'orders' && (
							<div>
								<h3 className="text-lg font-medium mb-4">Recent Orders</h3>
								<div className="overflow-x-auto">
									<table className="min-w-full divide-y divide-gray-200">
										<thead className="bg-gray-50">
											<tr>
												<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Order ID</th>
												<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Customer</th>
												<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total</th>
												<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
												<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
											</tr>
										</thead>
										<tbody className="bg-white divide-y divide-gray-200">
											{orders.map(order => (
												<tr key={order.id}>
													<td className="px-6 py-4 whitespace-nowrap font-medium">#{order.id}</td>
													<td className="px-6 py-4 whitespace-nowrap">{order.User?.name}</td>
													<td className="px-6 py-4 whitespace-nowrap">${order.total}</td>
													<td className="px-6 py-4 whitespace-nowrap">
														<span className={`px-2 py-1 text-xs rounded-full ${
															order.status === 'completed' ? 'bg-green-100 text-green-800' :
															order.status === 'shipped' ? 'bg-blue-100 text-blue-800' :
															order.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
															'bg-red-100 text-red-800'
														}`}>
															{order.status}
														</span>
													</td>
													<td className="px-6 py-4 whitespace-nowrap text-sm">
														{order.status === 'pending' && (
															<button 
																onClick={() => handleStatusUpdate(order.id, 'shipped')}
																className="text-blue-600 hover:underline mr-3"
															>
																Mark Shipped
															</button>
														)}
														{order.status === 'shipped' && (
															<button 
																onClick={() => handleStatusUpdate(order.id, 'completed')}
																className="text-green-600 hover:underline mr-3"
															>
																Mark Completed
															</button>
														)}
														<Link to={`/orders/${order.id}`} className="text-gray-600 hover:underline">
															View
														</Link>
													</td>
												</tr>
											))}
										</tbody>
									</table>
								</div>
							</div>
						)}
					</div>
				</div>
		</SellerLayout>
	)
}


