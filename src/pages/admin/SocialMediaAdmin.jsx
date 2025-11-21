import { useState, useEffect } from 'react'
import api from '../../api/axios'
import AdminLayout from '../../components/layouts/AdminLayout'

export default function SocialMediaAdmin() {
  const [socialMedia, setSocialMedia] = useState([])
  const [editingItem, setEditingItem] = useState(null)
  const [formData, setFormData] = useState({
    platform: '', url: '', icon: '', sortOrder: 0, isActive: true
  })



  useEffect(() => {
    loadSocialMedia()
  }, [])

  const loadSocialMedia = () => {
    api.get('/social/admin')
      .then(r => setSocialMedia(r.data || []))
      .catch(() => {})
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const request = editingItem 
      ? api.put(`/social/${editingItem}`, formData)
      : api.post('/social', formData)
    
    request.then(() => {
      loadSocialMedia()
      setEditingItem(null)
      setFormData({ platform: '', url: '', icon: '', sortOrder: 0, isActive: true })
    }).catch(() => {})
  }

  const handleEdit = (item) => {
    setEditingItem(item.id)
    setFormData(item)
  }

  const handleDelete = (id) => {
    if (confirm('Delete this social media link?')) {
      api.delete(`/social/${id}`)
        .then(() => loadSocialMedia())
        .catch(() => {})
    }
  }

  const platforms = [
    { name: 'Facebook', icon: '📘' },
    { name: 'Instagram', icon: '📷' },
    { name: 'Twitter', icon: '🐦' },
    { name: 'Pinterest', icon: '📌' },
    { name: 'YouTube', icon: '📺' },
    { name: 'TikTok', icon: '🎵' },
    { name: 'LinkedIn', icon: '💼' }
  ]

  return (
    <AdminLayout>
      <div className="p-8">
        <h1 className="text-2xl font-bold mb-6">Social Media Management</h1>
        
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow mb-6">
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium mb-1">Platform</label>
              <select
                value={formData.platform}
                onChange={(e) => {
                  const platform = platforms.find(p => p.name === e.target.value)
                  setFormData({
                    ...formData, 
                    platform: e.target.value,
                    icon: platform?.icon || ''
                  })
                }}
                className="w-full border rounded px-3 py-2"
                required
              >
                <option value="">Select Platform</option>
                {platforms.map(platform => (
                  <option key={platform.name} value={platform.name}>
                    {platform.icon} {platform.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">URL</label>
              <input
                type="url"
                placeholder="https://..."
                value={formData.url}
                onChange={(e) => setFormData({...formData, url: e.target.value})}
                className="w-full border rounded px-3 py-2"
                required
              />
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium mb-1">Icon</label>
              <input
                type="text"
                placeholder="📘 or emoji"
                value={formData.icon}
                onChange={(e) => setFormData({...formData, icon: e.target.value})}
                className="w-full border rounded px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Sort Order</label>
              <input
                type="number"
                value={formData.sortOrder}
                onChange={(e) => setFormData({...formData, sortOrder: parseInt(e.target.value)})}
                className="w-full border rounded px-3 py-2"
              />
            </div>
          </div>
          
          <label className="flex items-center mb-4">
            <input
              type="checkbox"
              checked={formData.isActive}
              onChange={(e) => setFormData({...formData, isActive: e.target.checked})}
              className="mr-2"
            />
            Active
          </label>
          
          <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
            {editingItem ? 'Update' : 'Add'} Social Media
          </button>
          {editingItem && (
            <button 
              type="button" 
              onClick={() => {
                setEditingItem(null)
                setFormData({ platform: '', url: '', icon: '', sortOrder: 0, isActive: true })
              }}
              className="ml-2 bg-gray-500 text-white px-4 py-2 rounded"
            >
              Cancel
            </button>
          )}
        </form>

        <div className="bg-white rounded-lg shadow">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left">Platform</th>
                <th className="px-6 py-3 text-left">URL</th>
                <th className="px-6 py-3 text-left">Order</th>
                <th className="px-6 py-3 text-left">Status</th>
                <th className="px-6 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {socialMedia.map(item => (
                <tr key={item.id} className="border-t">
                  <td className="px-6 py-4">
                    <span className="mr-2">{item.icon}</span>
                    {item.platform}
                  </td>
                  <td className="px-6 py-4">
                    <a href={item.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                      {item.url}
                    </a>
                  </td>
                  <td className="px-6 py-4">{item.sortOrder}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-xs ${item.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                      {item.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button onClick={() => handleEdit(item)} className="text-blue-600 mr-2">Edit</button>
                    <button onClick={() => handleDelete(item.id)} className="text-red-600">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  )
}
