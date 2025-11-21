import { Suspense } from 'react'
import Sidebar from '../shared/Sidebar'
import ErrorBoundary from '../ui/ErrorBoundary'
import LoadingSpinner from '../ui/LoadingSpinner'

const sidebarItems = [
  { path: '/seller/dashboard', icon: '📊', label: 'Dashboard' },
  { path: '/seller/products', icon: '📦', label: 'Products' },
  { path: '/seller/orders', icon: '📋', label: 'Orders' },
  { path: '/seller/analytics', icon: '📈', label: 'Analytics' },
  { path: '/seller/payouts', icon: '💰', label: 'Payouts' },
  { path: '/seller/profile', icon: '⚙️', label: 'Settings' }
]

export default function SellerLayout({ children }) {
  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-gray-50 flex">
        <Sidebar items={sidebarItems} title="Seller Panel" />
        <div className="flex-1 p-8">
          <Suspense fallback={
            <div className="flex items-center justify-center h-64">
              <LoadingSpinner size="lg" />
            </div>
          }>
            {children}
          </Suspense>
        </div>
      </div>
    </ErrorBoundary>
  )
}