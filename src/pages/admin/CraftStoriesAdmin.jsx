import { useState, useEffect } from 'react'
import api from '../../api/axios'
import AdminLayout from '../../components/layouts/AdminLayout'
import { API_ENDPOINTS } from '../../utils/constants'

export default function CraftStoriesAdmin() {
  const [stories, setStories] = useState([])
  const [newStory, setNewStory] = useState({ 
    title: '', subtitle: '', description: '', imageUrl: '', icon: '', step: '', isActive: true, sortOrder: 0 
  })
  const [editingStory, setEditingStory] = useState(null)
  const [loading, setLoading] = useState(true)



  useEffect(() => {
    api.get(API_ENDPOINTS.CRAFT_STORIES.ADMIN).then(r => {
      setStories(r.data || [])
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const res = await api.post(API_ENDPOINTS.CRAFT_STORIES.LIST, newStory)
      setStories([...stories, res.data])
      setNewStory({ title: '', subtitle: '', description: '', imageUrl: '', icon: '', step: '', isActive: true, sortOrder: 0 })
    } catch (err) {
      alert('Failed to create story')
    }
  }

  const deleteStory = async (id) => {
    if (confirm('Delete this story?')) {
      try {
        await api.delete(API_ENDPOINTS.CRAFT_STORIES.DELETE(id))
        setStories(stories.filter(s => s.id !== id))
      } catch (err) {
        alert('Failed to delete story')
      }
    }
  }

  const handleEdit = (story) => {
    setEditingStory({ ...story })
  }

  const handleUpdate = async (e) => {
    e.preventDefault()
    try {
      const res = await api.put(API_ENDPOINTS.CRAFT_STORIES.UPDATE(editingStory.id), editingStory)
      setStories(stories.map(s => s.id === editingStory.id ? res.data : s))
      setEditingStory(null)
    } catch (err) {
      alert('Failed to update story')
    }
  }

  if (loading) return (
    <AdminLayout>
      <div className="p-8 text-center">Loading...</div>
    </AdminLayout>
  )

  return (
    <AdminLayout>
      <div className="p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Craft Stories Management</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold mb-4">Add New Story</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Step</label>
                  <input
                    type="text"
                    value={newStory.step}
                    onChange={(e) => setNewStory({...newStory, step: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="01"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                  <input
                    type="text"
                    value={newStory.title}
                    onChange={(e) => setNewStory({...newStory, title: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Subtitle</label>
                  <input
                    type="text"
                    value={newStory.subtitle}
                    onChange={(e) => setNewStory({...newStory, subtitle: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                  <textarea
                    value={newStory.description}
                    onChange={(e) => setNewStory({...newStory, description: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    rows="3"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Icon (Emoji)</label>
                  <input
                    type="text"
                    value={newStory.icon}
                    onChange={(e) => setNewStory({...newStory, icon: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    placeholder="🌿"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Image URL</label>
                  <input
                    type="text"
                    value={newStory.imageUrl}
                    onChange={(e) => setNewStory({...newStory, imageUrl: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Sort Order</label>
                  <input
                    type="number"
                    value={newStory.sortOrder}
                    onChange={(e) => setNewStory({...newStory, sortOrder: parseInt(e.target.value)})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="flex items-center">
                  <input
                    type="checkbox"
                    checked={newStory.isActive}
                    onChange={(e) => setNewStory({...newStory, isActive: e.target.checked})}
                    className="mr-2"
                  />
                  <label className="text-sm font-medium text-gray-700">Active</label>
                </div>
                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700"
                >
                  Add Story
                </button>
              </form>
            </div>
          </div>

          <div>
            <div className="bg-white rounded-lg shadow">
              <div className="px-6 py-4 border-b">
                <h2 className="text-lg font-semibold">Current Stories</h2>
              </div>
              <div className="p-6 space-y-4">
                {stories.map(story => (
                  <div key={story.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-2xl">{story.icon}</span>
                          <span className="text-sm font-bold text-blue-600">{story.step}</span>
                        </div>
                        <h3 className="font-medium">{story.title}</h3>
                        {story.subtitle && <p className="text-sm text-gray-500">{story.subtitle}</p>}
                        <div className="flex items-center space-x-2 mt-1">
                          <span className={`px-2 py-1 text-xs rounded-full ${story.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                            {story.isActive ? 'Active' : 'Inactive'}
                          </span>
                          <span className="text-xs text-gray-500">Order: {story.sortOrder}</span>
                        </div>
                      </div>
                      <div className="space-x-2">
                        <button onClick={() => handleEdit(story)} className="text-blue-600 hover:underline text-sm">Edit</button>
                        <button onClick={() => deleteStory(story.id)} className="text-red-600 hover:underline text-sm">Delete</button>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{story.description}</p>
                    {story.imageUrl && (
                      <img src={story.imageUrl} alt={story.title} className="w-full h-32 object-cover rounded" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Modal */}
      {editingStory && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-96 max-h-screen overflow-y-auto">
            <h3 className="text-lg font-semibold mb-4">Edit Story</h3>
            <form onSubmit={handleUpdate} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Step</label>
                <input
                  type="text"
                  value={editingStory.step || ''}
                  onChange={(e) => setEditingStory({...editingStory, step: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                <input
                  type="text"
                  value={editingStory.title || ''}
                  onChange={(e) => setEditingStory({...editingStory, title: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Subtitle</label>
                <input
                  type="text"
                  value={editingStory.subtitle || ''}
                  onChange={(e) => setEditingStory({...editingStory, subtitle: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  value={editingStory.description || ''}
                  onChange={(e) => setEditingStory({...editingStory, description: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  rows="3"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Icon</label>
                <input
                  type="text"
                  value={editingStory.icon || ''}
                  onChange={(e) => setEditingStory({...editingStory, icon: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Image URL</label>
                <input
                  type="text"
                  value={editingStory.imageUrl || ''}
                  onChange={(e) => setEditingStory({...editingStory, imageUrl: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Sort Order</label>
                <input
                  type="number"
                  value={editingStory.sortOrder || 0}
                  onChange={(e) => setEditingStory({...editingStory, sortOrder: parseInt(e.target.value)})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="flex items-center">
                <input
                  type="checkbox"
                  checked={editingStory.isActive || false}
                  onChange={(e) => setEditingStory({...editingStory, isActive: e.target.checked})}
                  className="mr-2"
                />
                <label className="text-sm font-medium text-gray-700">Active</label>
              </div>
              <div className="flex space-x-4">
                <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                  Update
                </button>
                <button type="button" onClick={() => setEditingStory(null)} className="bg-gray-300 px-4 py-2 rounded-lg hover:bg-gray-400">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </AdminLayout>
  )
}
