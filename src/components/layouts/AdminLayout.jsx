import Sidebar from '../shared/Sidebar'

const sidebarItems = [
  { path: '/admin/dashboard', icon: '📊', label: 'Dashboard' },
  { path: '/admin/products', icon: '📦', label: 'Products' },
  { path: '/admin/categories', icon: '📂', label: 'Categories' },
  { path: '/admin/orders', icon: '📋', label: 'Orders' },
  { path: '/admin/users', icon: '👥', label: 'Users' },
  { path: '/admin/sellers', icon: '🏪', label: 'Sellers' },
  { path: '/admin/cms', icon: '📝', label: 'CMS' },
  { path: '/admin/settings', icon: '⚙️', label: 'Settings' }
]

export default function AdminLayout({ children }) {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      <Sidebar items={sidebarItems} title="Admin Panel" />
      <div className="flex-1 p-8">
        {children}
      </div>
    </div>
  )
}