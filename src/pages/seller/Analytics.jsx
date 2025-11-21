import { useState, useEffect } from 'react'
import api from '../../api/axios'
import Sidebar from '../../components/shared/Sidebar'
import { API_ENDPOINTS } from '../../utils/constants'

export default function SellerAnalytics() {
  const [analytics, setAnalytics] = useState({})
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
    api.get(API_ENDPOINTS.SELLERS.DASHBOARD).then(r => {
      setAnalytics(r.data.stats || {})
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  if (loading) return <div className="p-8 text-center">Loading...</div>

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar items={sidebarItems} title="Seller Panel" />
      <div className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Analytics</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-sm font-medium text-gray-500">Total Revenue</h3>
            <p className="text-3xl font-bold text-green-600">${(analytics.revenue || 0).toFixed(2)}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-sm font-medium text-gray-500">Total Orders</h3>
            <p className="text-3xl font-bold text-blue-600">{analytics.orders || 0}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-sm font-medium text-gray-500">Products Sold</h3>
            <p className="text-3xl font-bold text-purple-600">{analytics.products || 0}</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-sm font-medium text-gray-500">Net Earnings</h3>
            <p className="text-3xl font-bold text-orange-600">${(analytics.earnings || 0).toFixed(2)}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold mb-4">Sales Trend</h3>
            <div className="h-64 flex items-center justify-center text-gray-500">
              Chart placeholder - Integrate with Chart.js
            </div>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-lg font-semibold mb-4">Top Products</h3>
            <div className="space-y-3">
              {[1,2,3].map(i => (
                <div key={i} className="flex justify-between items-center p-3 bg-gray-50 rounded">
                  <span>Product {i}</span>
                  <span className="font-semibold">${(Math.random() * 100).toFixed(2)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
