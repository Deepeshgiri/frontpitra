import { useState, useEffect } from 'react'
import api from '../../api/axios'
import AdminLayout from '../../components/layouts/AdminLayout'
import { API_ENDPOINTS } from '../../utils/constants'

export default function FooterAdmin() {
  const [footerContent, setFooterContent] = useState([])
  const [editingContent, setEditingContent] = useState(null)
  const [formData, setFormData] = useState({
    section: '', title: '', content: '', links: [], sortOrder: 0, isActive: true
  })
  const [linkInput, setLinkInput] = useState({ text: '', url: '' })

  useEffect(() => {
    loadFooterContent()
  }, [])

  const loadFooterContent = () => {
    api.get(API_ENDPOINTS.FOOTER.ADMIN)
      .then(r => setFooterContent(r.data || []))
      .catch(() => {})
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const request = editingContent 
      ? api.put(`/footer/${editingContent}`, formData)
      : api.post('/footer', formData)
    
    request.then(() => {
      loadFooterContent()
      setEditingContent(null)
      setFormData({ section: '', title: '', content: '', links: [], sortOrder: 0, isActive: true })
    }).catch(() => {})
  }

  const handleEdit = (content) => {
    setEditingContent(content.id)
    setFormData({
      ...content,
      links: Array.isArray(content.links) ? content.links : []
    })
  }

  const handleDelete = (id) => {
    if (confirm('Delete this footer section?')) {
      api.delete(`/footer/${id}`)
        .then(() => loadFooterContent())
        .catch(() => {})
    }
  }

  const addLink = () => {
    if (linkInput.text && linkInput.url) {
      setFormData({
        ...formData,
        links: [...formData.links, linkInput]
      })
      setLinkInput({ text: '', url: '' })
    }
  }

  const removeLink = (index) => {
    setFormData({
      ...formData,
      links: formData.links.filter((_, i) => i !== index)
    })
  }

  return (
    <AdminLayout>
      <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">Manage Footer</h1>
      
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow mb-6">
        <div className="grid grid-cols-2 gap-4 mb-4">
          <input
            type="text"
            placeholder="Section (e.g., company, support)"
            value={formData.section}
            onChange={(e) => setFormData({...formData, section: e.target.value})}
            className="border rounded px-3 py-2"
            required
          />
          <input
            type="text"
            placeholder="Title"
            value={formData.title}
            onChange={(e) => setFormData({...formData, title: e.target.value})}
            className="border rounded px-3 py-2"
          />
        </div>
        <textarea
          placeholder="Content"
          value={formData.content}
          onChange={(e) => setFormData({...formData, content: e.target.value})}
          className="w-full border rounded px-3 py-2 mb-4"
          rows="3"
        />
        
        <div className="mb-4">
          <h3 className="font-semibold mb-2">Links</h3>
          <div className="flex gap-2 mb-2">
            <input
              type="text"
              placeholder="Link text"
              value={linkInput.text}
              onChange={(e) => setLinkInput({...linkInput, text: e.target.value})}
              className="border rounded px-3 py-2"
            />
            <input
              type="text"
              placeholder="URL"
              value={linkInput.url}
              onChange={(e) => setLinkInput({...linkInput, url: e.target.value})}
              className="border rounded px-3 py-2"
            />
            <button type="button" onClick={addLink} className="bg-green-600 text-white px-3 py-2 rounded">
              Add
            </button>
          </div>
          {(formData.links || []).map((link, index) => (
            <div key={index} className="flex items-center gap-2 mb-1">
              <span>{link.text} → {link.url}</span>
              <button type="button" onClick={() => removeLink(index)} className="text-red-600 text-sm">
                Remove
              </button>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <input
            type="number"
            placeholder="Sort Order"
            value={formData.sortOrder}
            onChange={(e) => setFormData({...formData, sortOrder: parseInt(e.target.value)})}
            className="border rounded px-3 py-2"
          />
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={formData.isActive}
              onChange={(e) => setFormData({...formData, isActive: e.target.checked})}
              className="mr-2"
            />
            Active
          </label>
        </div>
        
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
          {editingContent ? 'Update' : 'Create'} Section
        </button>
        {editingContent && (
          <button 
            type="button" 
            onClick={() => {
              setEditingContent(null)
              setFormData({ section: '', title: '', content: '', links: [], sortOrder: 0, isActive: true })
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
              <th className="px-6 py-3 text-left">Section</th>
              <th className="px-6 py-3 text-left">Title</th>
              <th className="px-6 py-3 text-left">Order</th>
              <th className="px-6 py-3 text-left">Status</th>
              <th className="px-6 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {footerContent.map(content => (
              <tr key={content.id} className="border-t">
                <td className="px-6 py-4">{content.section}</td>
                <td className="px-6 py-4">{content.title}</td>
                <td className="px-6 py-4">{content.sortOrder}</td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded text-xs ${content.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    {content.isActive ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <button onClick={() => handleEdit(content)} className="text-blue-600 mr-2">Edit</button>
                  <button onClick={() => handleDelete(content.id)} className="text-red-600">Delete</button>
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
