import { useState, useEffect } from 'react'
import api from '../../api/axios'
import Sidebar from '../../components/shared/Sidebar'
import { API_ENDPOINTS } from '../../utils/constants'

export default function SellerOrders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  const sidebarItems = [
    { path: '/seller/dashboard', icon: '📊', label: 'Dashboard' },
    { path: '/seller/products', icon: '📦', label: 'Products' },
    { path: '/seller/orders', icon: '📋', label: 'Orders' },
    { path: '/seller/analytics', icon: '📈', label: 'Analytics' },
    { path: '/seller/payouts', icon: '💰', label: 'Payouts' },
    { path: '/seller/profile', icon: '⚙️', label: 'Settings' }
  ]

  useEffect(() => {
    api.get(API_ENDPOINTS.ORDERS.ME).then(r => {
      setOrders(r.data.orders || [])
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  const updateStatus = async (orderId, status) => {
    try {
      await api.put(`/orders/${orderId}/status`, { status })
      setOrders(orders.map(o => o.id === orderId ? { ...o, status } : o))
    } catch (err) {
      alert('Failed to update status')
    }
  }

  if (loading) return <div className="p-8 text-center">Loading...</div>

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar items={sidebarItems} title="Seller Panel" />
      <div className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Orders</h1>
        
        <div className="bg-white rounded-lg shadow overflow-hidden">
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
                  <td className="px-6 py-4 whitespace-nowrap text-sm space-x-2">
                    {order.status === 'pending' && (
                      <button 
                        onClick={() => updateStatus(order.id, 'shipped')}
                        className="text-blue-600 hover:underline"
                      >
                        Ship
                      </button>
                    )}
                    {order.status === 'shipped' && (
                      <button 
                        onClick={() => updateStatus(order.id, 'completed')}
                        className="text-green-600 hover:underline"
                      >
                        Complete
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
