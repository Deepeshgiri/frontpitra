import { useState, useEffect } from 'react'
import api from '../../api/axios'
import AdminLayout from '../../components/layouts/AdminLayout'
import { API_ENDPOINTS } from '../../utils/constants'

export default function PagesAdmin() {
  const [pages, setPages] = useState([])
  const [editingPage, setEditingPage] = useState(null)
  const [formData, setFormData] = useState({
    slug: '', title: '', content: '', metaTitle: '', metaDescription: '', isActive: true
  })

  useEffect(() => {
    loadPages()
  }, [])

  const loadPages = () => {
    api.get(API_ENDPOINTS.PAGES.LIST)
      .then(r => setPages(r.data || []))
      .catch(() => {})
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const request = editingPage 
      ? api.put(`/pages/${editingPage}`, formData)
      : api.post(API_ENDPOINTS.PAGES.LIST, formData)
    
    request.then(() => {
      loadPages()
      setEditingPage(null)
      setFormData({ slug: '', title: '', content: '', metaTitle: '', metaDescription: '', isActive: true })
    }).catch(() => {})
  }

  const handleEdit = (page) => {
    setEditingPage(page.id)
    setFormData(page)
  }

  const handleDelete = (id) => {
    if (confirm('Delete this page?')) {
      api.delete(`/pages/${id}`)
        .then(() => loadPages())
        .catch(() => {})
    }
  }

  return (
    <AdminLayout>
      <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Manage Pages</h1>
      
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow mb-6">
        <div className="grid grid-cols-2 gap-4 mb-4">
          <input
            type="text"
            placeholder="Slug (e.g., terms-conditions)"
            value={formData.slug}
            onChange={(e) => setFormData({...formData, slug: e.target.value})}
            className="border rounded px-3 py-2"
            required
          />
          <input
            type="text"
            placeholder="Title"
            value={formData.title}
            onChange={(e) => setFormData({...formData, title: e.target.value})}
            className="border rounded px-3 py-2"
            required
          />
        </div>
        <textarea
          placeholder="Content (HTML allowed)"
          value={formData.content}
          onChange={(e) => setFormData({...formData, content: e.target.value})}
          className="w-full border rounded px-3 py-2 mb-4"
          rows="10"
        />
        <div className="grid grid-cols-2 gap-4 mb-4">
          <input
            type="text"
            placeholder="Meta Title"
            value={formData.metaTitle}
            onChange={(e) => setFormData({...formData, metaTitle: e.target.value})}
            className="border rounded px-3 py-2"
          />
          <input
            type="text"
            placeholder="Meta Description"
            value={formData.metaDescription}
            onChange={(e) => setFormData({...formData, metaDescription: e.target.value})}
            className="border rounded px-3 py-2"
          />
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
          {editingPage ? 'Update' : 'Create'} Page
        </button>
        {editingPage && (
          <button 
            type="button" 
            onClick={() => {
              setEditingPage(null)
              setFormData({ slug: '', title: '', content: '', metaTitle: '', metaDescription: '', isActive: true })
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
              <th className="px-6 py-3 text-left">Title</th>
              <th className="px-6 py-3 text-left">Slug</th>
              <th className="px-6 py-3 text-left">Status</th>
              <th className="px-6 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {pages.map(page => (
              <tr key={page.id} className="border-t">
                <td className="px-6 py-4">{page.title}</td>
                <td className="px-6 py-4">{page.slug}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded text-xs ${page.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    {page.isActive ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <button onClick={() => handleEdit(page)} className="text-blue-600 mr-2">Edit</button>
                  <button onClick={() => handleDelete(page.id)} className="text-red-600">Delete</button>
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
