import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Sidebar({ items, title }) {
  const location = useLocation()
  const [expandedItems, setExpandedItems] = useState({})

  const toggleExpanded = (index) => {
    setExpandedItems(prev => ({
      ...prev,
      [index]: !prev[index]
    }))
  }

  const renderItem = (item, index, level = 0) => {
    const hasChildren = item.children && item.children.length > 0
    const isExpanded = expandedItems[index]
    const isActive = location.pathname === item.path || 
      (hasChildren && item.children.some(child => location.pathname === child.path))

    return (
      <div key={index}>
        {hasChildren ? (
          <button
            onClick={() => toggleExpanded(index)}
            className={`w-full flex items-center justify-between px-4 sm:px-6 py-3 text-sm lg:text-base font-medium transition-colors ${
              isActive
                ? 'bg-blue-50 text-blue-700'
                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
            }`}
            style={{ paddingLeft: `${1 + level * 0.75}rem` }}
          >
            <div className="flex items-center">
              <span className="mr-3">{item.icon}</span>
              {item.label}
            </div>
            <span className={`transform transition-transform ${isExpanded ? 'rotate-90' : ''}`}>
              ▶
            </span>
          </button>
        ) : (
          <Link
            to={item.path}
            className={`flex items-center px-4 sm:px-6 py-3 text-sm lg:text-base font-medium transition-colors ${
              location.pathname === item.path
                ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700'
                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
            }`}
            style={{ paddingLeft: `${1 + level * 0.75}rem` }}
          >
            <span className="mr-3">{item.icon}</span>
            {item.label}
          </Link>
        )}
        
        {hasChildren && isExpanded && (
          <div>
            {item.children.map((child, childIndex) => 
              renderItem(child, `${index}-${childIndex}`, level + 1)
            )}
          </div>
        )}
      </div>
    )
  }

  return (
    <>
      {/* Mobile Sidebar Overlay */}
      <div className={`fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden transition-opacity ${
        expandedItems.mobileOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`} onClick={() => setExpandedItems(prev => ({ ...prev, mobileOpen: false }))} />
      
      {/* Sidebar */}
      <div className={`fixed lg:sticky top-0 left-0 z-50 lg:z-auto w-64 sm:w-72 lg:w-64 xl:w-72 bg-white shadow-lg min-h-screen overflow-y-auto transform transition-transform lg:transform-none ${
        expandedItems.mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      }`}>
        {/* Mobile Close Button */}
        <div className="lg:hidden flex justify-between items-center p-4 border-b">
          <h2 className="text-lg font-bold text-gray-900">{title}</h2>
          <button
            onClick={() => setExpandedItems(prev => ({ ...prev, mobileOpen: false }))}
            className="p-2 rounded-md text-gray-500 hover:text-gray-700"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        {/* Desktop Header */}
        <div className="hidden lg:block p-4 xl:p-6 border-b">
          <h2 className="text-lg xl:text-xl font-bold text-gray-900">{title}</h2>
        </div>
        
        <nav className="mt-4 lg:mt-6 pb-20">
          {items.map((item, index) => renderItem(item, index))}
        </nav>
      </div>
      
      {/* Mobile Menu Toggle Button */}
      <button
        onClick={() => setExpandedItems(prev => ({ ...prev, mobileOpen: true }))}
        className="lg:hidden fixed top-4 left-4 z-30 p-2 bg-white rounded-md shadow-md border"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
    </>
  )
}