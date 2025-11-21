import { useState, useEffect } from 'react'
import api from '../../api/axios'
import Sidebar from '../../components/shared/Sidebar'
import { API_ENDPOINTS } from '../../utils/constants'

export default function SellerProfile() {
  const [profile, setProfile] = useState({})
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
    api.get(API_ENDPOINTS.SELLERS.ME).then(r => {
      setProfile(r.data.store || {})
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await api.put(API_ENDPOINTS.SELLERS.PROFILE, profile)
      alert('Profile updated successfully')
    } catch (err) {
      alert('Failed to update profile')
    }
  }

  if (loading) return <div className="p-8 text-center">Loading...</div>

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar items={sidebarItems} title="Seller Panel" />
      <div className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Store Settings</h1>
        
        <div className="bg-white rounded-lg shadow p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Store Name</label>
              <input
                type="text"
                value={profile.storeName || ''}
                onChange={(e) => setProfile({...profile, storeName: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
              <textarea
                value={profile.address || ''}
                onChange={(e) => setProfile({...profile, address: e.target.value})}
                rows={3}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Contact Email</label>
                <input
                  type="email"
                  value={profile.contactEmail || ''}
                  onChange={(e) => setProfile({...profile, contactEmail: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Contact Phone</label>
                <input
                  type="tel"
                  value={profile.contactPhone || ''}
                  onChange={(e) => setProfile({...profile, contactPhone: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="bg-gray-50 p-4 rounded-xl">
              <h3 className="font-semibold mb-2">KYC Status</h3>
              <span className={`px-3 py-1 text-sm rounded-full ${
                profile.kycStatus === 'approved' ? 'bg-green-100 text-green-800' :
                profile.kycStatus === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                'bg-red-100 text-red-800'
              }`}>
                {profile.kycStatus || 'pending'}
              </span>
            </div>

            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors"
            >
              Update Profile
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
