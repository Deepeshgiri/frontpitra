import { useState, useEffect } from 'react'
import api from '../../api/axios'
import { API_ENDPOINTS } from '../../utils/constants'
import AdminLayout from '../../components/layouts/AdminLayout'
import Modal from '../../components/Modal'
import Toast from '../../components/Toast'
import ImageUpload from '../../components/ImageUpload'
import LazyImage from '../../components/LazyImage'

export default function AdminCategories() {
  const [categories, setCategories] = useState([])
  const [newCategory, setNewCategory] = useState({ name: '', description: '', parentId: '', isActive: true, images: [] })
  const [editingCategory, setEditingCategory] = useState(null)
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isAddModalOpen, setIsAddModalOpen] = useState(false)



  useEffect(() => {
    api.get(API_ENDPOINTS.CATEGORIES.LIST).then(r => {
      setCategories(r.data || [])
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const formData = new FormData()
      formData.append('name', newCategory.name)
      formData.append('description', newCategory.description)
      formData.append('parentId', newCategory.parentId)
      formData.append('isActive', newCategory.isActive)
      
      // Add images
      newCategory.images?.forEach((image) => {
        if (image.file) {
          formData.append('images', image.file)
        }
      })
      
      const res = await api.post(API_ENDPOINTS.CATEGORIES.LIST, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      setCategories([...categories, res.data])
      setNewCategory({ name: '', description: '', parentId: '', isActive: true, images: [] })
      setIsAddModalOpen(false)
      setToast({ message: 'Category created successfully', type: 'success' })
    } catch (err) {
      setToast({ message: 'Failed to create category', type: 'error' })
    }
  }

  const deleteCategory = async (id) => {
    if (confirm('Delete this category? This action cannot be undone.')) {
      try {
        await api.delete(API_ENDPOINTS.CATEGORIES.DELETE(id))
        setCategories(categories.filter(c => c.id !== id))
        setToast({ message: 'Category deleted successfully', type: 'success' })
      } catch (err) {
        setToast({ message: 'Failed to delete category', type: 'error' })
      }
    }
  }

  const handleEdit = (category) => {
    setEditingCategory({ 
      ...category, 
      images: category.imageUrl ? [{ imageUrl: category.imageUrl }] : [] 
    })
    setIsModalOpen(true)
  }

  const handleUpdate = async (e) => {
    e.preventDefault()
    try {
      const formData = new FormData()
      formData.append('name', editingCategory.name)
      formData.append('description', editingCategory.description || '')
      formData.append('parentId', editingCategory.parentId || '')
      formData.append('isActive', editingCategory.isActive)
      
      // Add new images
      editingCategory.images?.forEach((image) => {
        if (image.file) {
          formData.append('images', image.file)
        }
      })
      
      const res = await api.put(API_ENDPOINTS.CATEGORIES.UPDATE(editingCategory.id), formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      setCategories(categories.map(c => c.id === editingCategory.id ? res.data : c))
      setEditingCategory(null)
      setIsModalOpen(false)
      setToast({ message: 'Category updated successfully', type: 'success' })
    } catch (err) {
      setToast({ message: 'Failed to update category', type: 'error' })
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
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold serif-heading text-charcoal">Category Management</h1>
            <p className="text-neutral-600 mt-2">Organize your products with categories and subcategories</p>
          </div>
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="btn-nature px-6 py-3 flex items-center space-x-2"
          >
            <span>+</span>
            <span>Add Category</span>
          </button>
        </div>
        
        {/* Categories Grid */}
        <div className="nature-card overflow-hidden">
          <div className="px-8 py-6 border-b border-sand bg-gradient-to-r from-sand/30 to-beige/30">
            <h2 className="text-xl font-semibold serif-heading text-charcoal flex items-center">
              <span className="w-8 h-8 bg-gradient-to-r from-purple-400 to-purple-500 rounded-full flex items-center justify-center text-white mr-3 text-sm">📁</span>
              Categories ({categories.length})
            </h2>
          </div>
          
          {categories.length > 0 ? (
            <div className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {categories.map(category => (
                  <div key={category.id} className="bg-white border-2 border-sand rounded-2xl p-6 hover:shadow-lg transition-all hover:border-gold/30">
                    {/* Category Image */}
                    <div className="aspect-video bg-sand rounded-xl overflow-hidden mb-4">
                      {category.imageUrl ? (
                        <LazyImage
                          src={category.imageUrl}
                          alt={category.name}
                          className="hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-6xl text-neutral-400">
                          📁
                        </div>
                      )}
                    </div>
                    
                    {/* Category Info */}
                    <div className="space-y-3">
                      <div>
                        <h3 className="font-semibold text-charcoal text-lg">{category.name}</h3>
                        {category.description && (
                          <p className="text-neutral-600 text-sm line-clamp-2">{category.description}</p>
                        )}
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <span className={`px-3 py-1 text-xs rounded-full font-medium ${
                          category.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                        }`}>
                          {category.isActive ? 'Active' : 'Inactive'}
                        </span>
                        <div className="text-sm text-neutral-600">
                          ID: {category.id}
                        </div>
                      </div>
                      
                      {/* Actions */}
                      <div className="flex space-x-2 pt-4">
                        <button
                          onClick={() => handleEdit(category)}
                          className="flex-1 px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors text-sm font-medium"
                        >
                          ✏️ Edit
                        </button>
                        <button
                          onClick={() => deleteCategory(category.id)}
                          className="flex-1 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors text-sm font-medium"
                        >
                          🗑️ Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="p-16 text-center">
              <div className="text-6xl mb-6">📁</div>
              <h3 className="text-xl font-semibold text-charcoal mb-4">No categories yet</h3>
              <p className="text-neutral-600 mb-8">Create your first category to organize products</p>
              <button
                onClick={() => setIsAddModalOpen(true)}
                className="btn-nature px-8 py-3"
              >
                Add First Category
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Add Category Modal */}
      <Modal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
        title="Add New Category"
        size="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-charcoal mb-3">Category Name</label>
              <input
                type="text"
                value={newCategory.name}
                onChange={(e) => setNewCategory({...newCategory, name: e.target.value})}
                className="w-full px-4 py-3 border-2 border-sand rounded-xl focus:ring-2 focus:ring-gold focus:border-gold transition-all"
                placeholder="e.g., Necklaces, Earrings"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-charcoal mb-3">Parent Category</label>
              <select
                value={newCategory.parentId}
                onChange={(e) => setNewCategory({...newCategory, parentId: e.target.value})}
                className="w-full px-4 py-3 border-2 border-sand rounded-xl focus:ring-2 focus:ring-gold focus:border-gold transition-all"
              >
                <option value="">None (Top Level)</option>
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-charcoal mb-3">Description</label>
            <textarea
              value={newCategory.description}
              onChange={(e) => setNewCategory({...newCategory, description: e.target.value})}
              rows={3}
              className="w-full px-4 py-3 border-2 border-sand rounded-xl focus:ring-2 focus:ring-gold focus:border-gold transition-all"
              placeholder="Describe this category..."
            />
          </div>
          
          <ImageUpload
            images={newCategory.images}
            onImagesChange={(images) => setNewCategory({...newCategory, images})}
            maxImages={1}
            label="Category Image"
          />
          
          <div className="flex items-center space-x-3">
            <input
              type="checkbox"
              checked={newCategory.isActive}
              onChange={(e) => setNewCategory({...newCategory, isActive: e.target.checked})}
              className="w-5 h-5 text-gold focus:ring-gold border-sand rounded"
            />
            <label className="text-sm font-medium text-charcoal">Category is Active</label>
          </div>
          
          <div className="flex space-x-4 pt-6">
            <button
              type="submit"
              className="flex-1 btn-nature py-3"
            >
              Create Category
            </button>
            <button
              type="button"
              onClick={() => setIsAddModalOpen(false)}
              className="flex-1 px-6 py-3 border-2 border-sand text-charcoal rounded-xl hover:bg-sand transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </Modal>

      {/* Edit Category Modal */}
      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="Edit Category"
        size="lg"
      >
        {editingCategory && (
          <form onSubmit={handleUpdate} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-charcoal mb-3">Category Name</label>
                <input
                  type="text"
                  value={editingCategory.name || ''}
                  onChange={(e) => setEditingCategory({...editingCategory, name: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-sand rounded-xl focus:ring-2 focus:ring-gold focus:border-gold transition-all"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-charcoal mb-3">Parent Category</label>
                <select
                  value={editingCategory.parentId || ''}
                  onChange={(e) => setEditingCategory({...editingCategory, parentId: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-sand rounded-xl focus:ring-2 focus:ring-gold focus:border-gold transition-all"
                >
                  <option value="">None (Top Level)</option>
                  {categories.filter(cat => cat.id !== editingCategory.id).map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-charcoal mb-3">Description</label>
              <textarea
                value={editingCategory.description || ''}
                onChange={(e) => setEditingCategory({...editingCategory, description: e.target.value})}
                rows={3}
                className="w-full px-4 py-3 border-2 border-sand rounded-xl focus:ring-2 focus:ring-gold focus:border-gold transition-all"
                placeholder="Describe this category..."
              />
            </div>
            
            <ImageUpload
              images={editingCategory.images || []}
              onImagesChange={(images) => setEditingCategory({...editingCategory, images})}
              maxImages={1}
              label="Category Image"
            />
            
            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                checked={editingCategory.isActive || false}
                onChange={(e) => setEditingCategory({...editingCategory, isActive: e.target.checked})}
                className="w-5 h-5 text-gold focus:ring-gold border-sand rounded"
              />
              <label className="text-sm font-medium text-charcoal">Category is Active</label>
            </div>
            
            <div className="flex space-x-4 pt-6">
              <button
                type="submit"
                className="flex-1 btn-nature py-3"
              >
                Update Category
              </button>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="flex-1 px-6 py-3 border-2 border-sand text-charcoal rounded-xl hover:bg-sand transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </Modal>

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
