import { useState, useEffect } from 'react'
import api from '../../api/axios'
import { API_ENDPOINTS } from '../../utils/constants'
import AdminLayout from '../../components/layouts/AdminLayout'
import Toast from '../../components/Toast'

export default function AdminSellers() {
  const [sellers, setSellers] = useState([])
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState(null)

  useEffect(() => {
    loadSellers()
  }, [])

  const loadSellers = async () => {
    try {
      const response = await api.get(API_ENDPOINTS.SELLERS.LIST)
      setSellers(response.data || [])
    } catch (err) {
      setToast({ message: 'Failed to load sellers', type: 'error' })
    } finally {
      setLoading(false)
    }
  }

  const updateSellerStatus = async (sellerId, action) => {
    try {
      let kycStatus, isApproved
      
      switch(action) {
        case 'approve':
          kycStatus = 'approved'
          isApproved = true
          break
        case 'reject':
          kycStatus = 'rejected'
          isApproved = false
          break
        case 'pending':
          kycStatus = 'pending'
          isApproved = false
          break
        default:
          return
      }
      
      await api.put(API_ENDPOINTS.SELLERS.STATUS(sellerId), { kycStatus, isApproved })
      
      setSellers(sellers.map(s => 
        s.id === sellerId 
          ? { ...s, kycStatus, isApproved }
          : s
      ))
      
      const actionText = action === 'pending' ? 'reopened' : `${action}d`
      setToast({ 
        message: `Seller ${actionText} successfully`, 
        type: 'success' 
      })
    } catch (err) {
      setToast({ message: `Failed to ${action} seller`, type: 'error' })
    }
  }

  if (loading) return (
    <AdminLayout>
      <div className="p-8">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-sand rounded w-64"></div>
          <div className="h-64 bg-sand rounded"></div>
        </div>
      </div>
    </AdminLayout>
  )

  return (
    <AdminLayout>
      <div className="p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold serif-heading text-charcoal">Seller Management</h1>
            <p className="text-neutral-600 mt-2">Manage seller applications and approvals</p>
          </div>
          <div className="flex items-center space-x-2 text-sm text-neutral-500">
            <span className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></span>
            <span>{sellers.length} sellers</span>
          </div>
        </div>
        
        <div className="nature-card overflow-hidden">
          <div className="px-8 py-6 border-b border-sand bg-gradient-to-r from-sand/30 to-beige/30">
            <h2 className="text-xl font-semibold serif-heading text-charcoal flex items-center">
              <span className="w-8 h-8 bg-gradient-to-r from-purple-400 to-purple-500 rounded-full flex items-center justify-center text-white mr-3 text-sm">🏪</span>
              All Sellers ({sellers.length})
            </h2>
          </div>
          
          {sellers.length > 0 ? (
            <div className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sellers.map(seller => (
                  <div key={seller.id} className="bg-white border-2 border-sand rounded-2xl p-6 hover:shadow-lg transition-all hover:border-gold/30">
                    <div className="space-y-4">
                      <div>
                        <h3 className="font-semibold text-charcoal text-lg">{seller.storeName}</h3>
                        <p className="text-neutral-600 text-sm">Owner: {seller.User?.name || 'Unknown'}</p>
                        <p className="text-neutral-600 text-sm">Email: {seller.contactEmail || seller.User?.email}</p>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <span className={`px-3 py-1 text-xs rounded-full font-medium ${
                          seller.isApproved ? 'bg-green-100 text-green-800' :
                          seller.kycStatus === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {seller.isApproved ? '✅ Approved' : 
                           seller.kycStatus === 'pending' ? '⏳ Pending' : 
                           '❌ Rejected'}
                        </span>
                        <span className="text-sm text-neutral-600">
                          Commission: {seller.commissionRate}%
                        </span>
                      </div>
                      
                      {seller.address && (
                        <p className="text-sm text-neutral-600">📍 {seller.address}</p>
                      )}
                      
                      <div className="flex space-x-2 pt-4">
                        {!seller.isApproved && (
                          <button
                            onClick={() => updateSellerStatus(seller.id, 'approve')}
                            className="flex-1 px-4 py-2 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition-colors text-sm font-medium"
                          >
                            ✅ Approve
                          </button>
                        )}
                        
                        {seller.isApproved && (
                          <button
                            onClick={() => updateSellerStatus(seller.id, 'reject')}
                            className="flex-1 px-4 py-2 bg-orange-50 text-orange-600 rounded-lg hover:bg-orange-100 transition-colors text-sm font-medium"
                          >
                            🚫 Suspend
                          </button>
                        )}
                        
                        {seller.kycStatus === 'rejected' && (
                          <button
                            onClick={() => updateSellerStatus(seller.id, 'pending')}
                            className="flex-1 px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors text-sm font-medium"
                          >
                            🔄 Reopen
                          </button>
                        )}
                        
                        {seller.kycStatus !== 'rejected' && (
                          <button
                            onClick={() => updateSellerStatus(seller.id, 'reject')}
                            className="flex-1 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors text-sm font-medium"
                          >
                            ❌ Reject
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="p-16 text-center">
              <div className="text-6xl mb-6">🏪</div>
              <h3 className="text-xl font-semibold text-charcoal mb-4">No sellers yet</h3>
              <p className="text-neutral-600">Seller applications will appear here for approval</p>
            </div>
          )}
        </div>
      </div>
      
      {toast && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast(null)} 
        />
      )}
    </AdminLayout>
  )
}
