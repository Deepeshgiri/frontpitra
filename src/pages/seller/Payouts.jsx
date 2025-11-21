import { useState, useEffect } from 'react'
import api from '../../api/axios'
import Sidebar from '../../components/shared/Sidebar'
import { API_ENDPOINTS } from '../../utils/constants'

export default function SellerPayouts() {
  const [payouts, setPayouts] = useState([])
  const [balance, setBalance] = useState(0)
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
    Promise.all([
      api.get(API_ENDPOINTS.SELLERS.PAYOUTS),
      api.get(API_ENDPOINTS.SELLERS.DASHBOARD)
    ]).then(([payoutsRes, dashRes]) => {
      setPayouts(payoutsRes.data || [])
      setBalance(dashRes.data.stats?.earnings || 0)
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  const requestPayout = async () => {
    try {
      await api.post(API_ENDPOINTS.SELLERS.PAYOUTS, { amount: balance })
      alert('Payout requested successfully')
      window.location.reload()
    } catch (err) {
      alert('Failed to request payout')
    }
  }

  if (loading) return <div className="p-8 text-center">Loading...</div>

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar items={sidebarItems} title="Seller Panel" />
      <div className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Payouts</h1>
        
        <div className="bg-white p-6 rounded-lg shadow mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-lg font-semibold">Available Balance</h3>
              <p className="text-3xl font-bold text-green-600">${balance.toFixed(2)}</p>
            </div>
            <button
              onClick={requestPayout}
              disabled={balance < 10}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Request Payout
            </button>
          </div>
          <p className="text-sm text-gray-500 mt-2">Minimum payout amount: $10</p>
        </div>

        <div className="bg-white rounded-lg shadow overflow-hidden">
          <div className="px-6 py-4 border-b">
            <h3 className="text-lg font-semibold">Payout History</h3>
          </div>
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {payouts.map(payout => (
                <tr key={payout.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {new Date(payout.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${payout.amount}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      payout.status === 'paid' ? 'bg-green-100 text-green-800' :
                      payout.status === 'approved' ? 'bg-blue-100 text-blue-800' :
                      payout.status === 'requested' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {payout.status}
                    </span>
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
