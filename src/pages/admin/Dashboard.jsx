import { useEffect, useState } from 'react'
import api from '../../api/axios'
import AdminLayout from '../../components/layouts/AdminLayout'
import { API_ENDPOINTS } from '../../utils/constants'

export default function AdminDashboard() {
	const [stats, setStats] = useState({})
	const [sellers, setSellers] = useState([])
	const [orders, setOrders] = useState([])
	const [activeTab, setActiveTab] = useState('overview')
	const [loading, setLoading] = useState(true)

	useEffect(() => {
		Promise.all([
			api.get(API_ENDPOINTS.ADMIN.STATS),
			api.get(API_ENDPOINTS.SELLERS.LIST),
			api.get(API_ENDPOINTS.ADMIN.ORDERS)
		]).then(([statsRes, sellersRes, ordersRes]) => {
			setStats(statsRes.data || {})
			setSellers(Array.isArray(sellersRes.data) ? sellersRes.data : [])
			setOrders(Array.isArray(ordersRes.data) ? ordersRes.data : [])
			setLoading(false)
		}).catch(err => {
			console.error('Admin dashboard error:', err)
			setStats({ users: 0, sellers: 0, orders: 0, products: 0, revenue: 0 })
			setSellers([])
			setOrders([])
			setLoading(false)
		})
	}, [])

	const handleSellerStatusUpdate = async (sellerId, kycStatus) => {
		try {
			await api.put(API_ENDPOINTS.SELLERS.STATUS(sellerId), { kycStatus })
			setSellers(sellers.map(s => s.id === sellerId ? { ...s, kycStatus } : s))
		} catch (err) {
			console.error('Seller status update error:', err)
		}
	}

	if (loading) return (
		<AdminLayout>
			<div className="p-8 text-center">Loading...</div>
		</AdminLayout>
	)

	return (
		<AdminLayout>
			<div className="p-8">
				{/* Stats Cards */}
				<div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
					<div className="bg-white p-6 rounded-lg shadow">
						<h3 className="text-sm font-medium text-gray-500">Total Users</h3>
						<p className="text-3xl font-bold text-blue-600">{stats.users || 0}</p>
					</div>
					<div className="bg-white p-6 rounded-lg shadow">
						<h3 className="text-sm font-medium text-gray-500">Total Sellers</h3>
						<p className="text-3xl font-bold text-green-600">{stats.sellers || 0}</p>
					</div>
					<div className="bg-white p-6 rounded-lg shadow">
						<h3 className="text-sm font-medium text-gray-500">Total Orders</h3>
						<p className="text-3xl font-bold text-purple-600">{stats.orders || 0}</p>
					</div>
					<div className="bg-white p-6 rounded-lg shadow">
						<h3 className="text-sm font-medium text-gray-500">Total Revenue</h3>
						<p className="text-3xl font-bold text-orange-600">${(stats.revenue || 0).toFixed(2)}</p>
					</div>
				</div>

				{/* Tabs */}
				<div className="bg-white rounded-lg shadow">
					<div className="border-b">
						<nav className="flex space-x-8 px-6">
							{['overview', 'sellers', 'orders'].map(tab => (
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
								<h3 className="text-lg font-medium mb-4">Recent Activity</h3>
								<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
									<div>
										<h4 className="font-medium mb-2">Pending Seller Approvals</h4>
										<div className="space-y-2">
											{sellers.filter(s => s.kycStatus === 'pending').slice(0, 5).map(seller => (
												<div key={seller.id} className="flex justify-between items-center p-2 bg-gray-50 rounded">
													<span>{seller.storeName}</span>
													<div className="space-x-2">
														<button 
															onClick={() => handleSellerStatusUpdate(seller.id, 'approved')}
															className="text-green-600 text-sm hover:underline"
														>
															Approve
														</button>
														<button 
															onClick={() => handleSellerStatusUpdate(seller.id, 'rejected')}
															className="text-red-600 text-sm hover:underline"
														>
															Reject
														</button>
													</div>
												</div>
											))}
										</div>
									</div>
									<div>
										<h4 className="font-medium mb-2">Recent Orders</h4>
										<div className="space-y-2">
											{orders.slice(0, 5).map(order => (
												<div key={order.id} className="flex justify-between items-center p-2 bg-gray-50 rounded">
													<span>Order #{order.id}</span>
													<span className="text-sm">${order.total}</span>
												</div>
											))}
										</div>
									</div>
								</div>
							</div>
						)}

						{activeTab === 'sellers' && (
							<div>
								<h3 className="text-lg font-medium mb-4">Seller Management</h3>
								<div className="overflow-x-auto">
									<table className="min-w-full divide-y divide-gray-200">
										<thead className="bg-gray-50">
											<tr>
												<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Store Name</th>
												<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Owner</th>
												<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">KYC Status</th>
												<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Commission</th>
												<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
											</tr>
										</thead>
										<tbody className="bg-white divide-y divide-gray-200">
											{sellers.map(seller => (
												<tr key={seller.id}>
													<td className="px-6 py-4 whitespace-nowrap font-medium">{seller.storeName}</td>
													<td className="px-6 py-4 whitespace-nowrap">{seller.User?.name}</td>
													<td className="px-6 py-4 whitespace-nowrap">
														<span className={`px-2 py-1 text-xs rounded-full ${
															seller.kycStatus === 'approved' ? 'bg-green-100 text-green-800' :
															seller.kycStatus === 'pending' ? 'bg-yellow-100 text-yellow-800' :
															'bg-red-100 text-red-800'
														}`}>
															{seller.kycStatus}
														</span>
													</td>
													<td className="px-6 py-4 whitespace-nowrap">{seller.commissionRate}%</td>
													<td className="px-6 py-4 whitespace-nowrap text-sm space-x-2">
														{seller.kycStatus === 'pending' && (
															<>
																<button 
																	onClick={() => handleSellerStatusUpdate(seller.id, 'approved')}
																	className="text-green-600 hover:underline"
																>
																	Approve
																</button>
																<button 
																	onClick={() => handleSellerStatusUpdate(seller.id, 'rejected')}
																	className="text-red-600 hover:underline"
																>
																	Reject
																</button>
															</>
														)}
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
								<h3 className="text-lg font-medium mb-4">Order Management</h3>
								<div className="overflow-x-auto">
									<table className="min-w-full divide-y divide-gray-200">
										<thead className="bg-gray-50">
											<tr>
												<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Order ID</th>
												<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Customer</th>
												<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Seller</th>
												<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total</th>
												<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
												<th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
											</tr>
										</thead>
										<tbody className="bg-white divide-y divide-gray-200">
											{orders.map(order => (
												<tr key={order.id}>
													<td className="px-6 py-4 whitespace-nowrap font-medium">#{order.id}</td>
													<td className="px-6 py-4 whitespace-nowrap">{order.User?.name}</td>
													<td className="px-6 py-4 whitespace-nowrap">{order.Seller?.storeName}</td>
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
														{new Date(order.createdAt).toLocaleDateString()}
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
			</div>
		</AdminLayout>
	)
}


