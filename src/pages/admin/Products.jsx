import { useState, useEffect } from 'react'
import api from '../../api/axios'
import AdminLayout from '../../components/layouts/AdminLayout'
import Modal from '../../components/Modal'
import Toast from '../../components/Toast'
import ImageUpload from '../../components/ImageUpload'
import LazyImage from '../../components/LazyImage'
import { API_ENDPOINTS } from '../../utils/constants'

export default function AdminProducts() {
  const [products, setProducts] = useState([])
  const [editingProduct, setEditingProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [categories, setCategories] = useState([])
  const [searchTerm, setSearchTerm] = useState('')
  const [filterCategory, setFilterCategory] = useState('all')
  const [filterStatus, setFilterStatus] = useState('all')



  useEffect(() => {
    Promise.all([
      api.get(`${API_ENDPOINTS.PRODUCTS.LIST}?includeInactive=true`),
      api.get(API_ENDPOINTS.CATEGORIES.LIST)
    ]).then(([productsRes, categoriesRes]) => {
      setProducts(productsRes.data.products || [])
      setCategories(categoriesRes.data || [])
      setLoading(false)
    }).catch(() => setLoading(false))
  }, [])

  const deleteProduct = async (id) => {
    if (confirm('Delete this product? This action cannot be undone.')) {
      try {
        await api.delete(API_ENDPOINTS.PRODUCTS.DELETE(id))
        setProducts(products.filter(p => p.id !== id))
        setToast({ message: 'Product deleted successfully', type: 'success' })
      } catch (err) {
        setToast({ message: 'Failed to delete product', type: 'error' })
      }
    }
  }

  const handleEdit = (product) => {
    setEditingProduct({ 
      ...product, 
      images: product.ProductImages?.map(img => ({ 
        imageUrl: img.imageUrl, 
        id: img.id 
      })) || [] 
    })
    setIsModalOpen(true)
  }

  const handleUpdate = async (e) => {
    e.preventDefault()
    try {
      const formData = new FormData()
      
      // Add basic product data
      Object.keys(editingProduct).forEach(key => {
        if (key !== 'images' && key !== 'ProductImages') {
          formData.append(key, editingProduct[key])
        }
      })
      
      // Add new images
      editingProduct.images?.forEach((image, index) => {
        if (image.file) {
          formData.append('images', image.file)
        }
      })
      
      // Add existing image IDs to keep
      const existingImageIds = editingProduct.images?.filter(img => img.id).map(img => img.id)
      if (existingImageIds?.length) {
        formData.append('existingImages', JSON.stringify(existingImageIds))
      }
      
      const res = await api.put(API_ENDPOINTS.PRODUCTS.UPDATE(editingProduct.id), formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      
      setProducts(products.map(p => p.id === editingProduct.id ? res.data : p))
      setEditingProduct(null)
      setIsModalOpen(false)
      setToast({ message: 'Product updated successfully', type: 'success' })
    } catch (err) {
      setToast({ message: 'Failed to update product', type: 'error' })
    }
  }
  
  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = filterCategory === 'all' || product.categoryId === parseInt(filterCategory)
    const matchesStatus = filterStatus === 'all' || 
      (filterStatus === 'active' && product.isActive) || 
      (filterStatus === 'inactive' && !product.isActive)
    return matchesSearch && matchesCategory && matchesStatus
  })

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
            <h1 className="text-3xl font-bold serif-heading text-charcoal">Product Management</h1>
            <p className="text-neutral-600 mt-2">Manage your product catalog with images and details</p>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm text-neutral-500">
              <span className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></span>
              <span>{filteredProducts.length} products</span>
            </div>
            <a
              href="/seller/products/new"
              className="btn-nature px-6 py-3 flex items-center space-x-2"
            >
              <span>+</span>
              <span>Add Product</span>
            </a>
          </div>
        </div>

        {/* Filters */}
        <div className="nature-card p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-charcoal mb-2">Search Products</label>
              <input
                type="text"
                placeholder="Search by name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 border-2 border-sand rounded-xl focus:ring-2 focus:ring-gold focus:border-gold transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-charcoal mb-2">Category</label>
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="w-full px-4 py-2 border-2 border-sand rounded-xl focus:ring-2 focus:ring-gold focus:border-gold transition-all"
              >
                <option value="all">All Categories</option>
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-charcoal mb-2">Status</label>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="w-full px-4 py-2 border-2 border-sand rounded-xl focus:ring-2 focus:ring-gold focus:border-gold transition-all"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
            <div className="flex items-end">
              <button
                onClick={() => {
                  setSearchTerm('')
                  setFilterCategory('all')
                  setFilterStatus('all')
                }}
                className="w-full px-4 py-2 border-2 border-sand text-charcoal rounded-xl hover:bg-sand transition-colors"
              >
                Clear Filters
              </button>
            </div>
          </div>
        </div>
        
        {/* Products Grid */}
        <div className="nature-card overflow-hidden">
          <div className="px-8 py-6 border-b border-sand bg-gradient-to-r from-sand/30 to-beige/30">
            <h2 className="text-xl font-semibold serif-heading text-charcoal flex items-center">
              <span className="w-8 h-8 bg-gradient-to-r from-blue-400 to-blue-500 rounded-full flex items-center justify-center text-white mr-3 text-sm">📦</span>
              Products ({filteredProducts.length})
            </h2>
          </div>
          
          {filteredProducts.length > 0 ? (
            <div className="p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map(product => (
                  <div key={product.id} className="bg-white border-2 border-sand rounded-2xl p-6 hover:shadow-lg transition-all hover:border-gold/30">
                    {/* Product Image */}
                    <div className="aspect-square bg-sand rounded-xl overflow-hidden mb-4">
                      <LazyImage
                        src={product.ProductImages?.[0]?.imageUrl || '/placeholder.jpg'}
                        alt={product.name}
                        className="hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    
                    {/* Product Info */}
                    <div className="space-y-3">
                      <div>
                        <h3 className="font-semibold text-charcoal text-lg line-clamp-2">{product.name}</h3>
                        <p className="text-neutral-600 text-sm">{product.Category?.name}</p>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="text-xl font-bold text-charcoal">${product.price}</span>
                          <p className="text-sm text-neutral-600">Stock: {product.stock}</p>
                        </div>
                        <span className={`px-3 py-1 text-xs rounded-full font-medium ${
                          product.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                        }`}>
                          {product.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </div>
                      
                      {/* Images Count */}
                      <div className="flex items-center text-sm text-neutral-600">
                        <span className="mr-2">📸</span>
                        <span>{product.ProductImages?.length || 0} images</span>
                      </div>
                      
                      {/* Actions */}
                      <div className="flex space-x-2 pt-4">
                        <button
                          onClick={() => handleEdit(product)}
                          className="flex-1 px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors text-sm font-medium"
                        >
                          ✏️ Edit
                        </button>
                        <button
                          onClick={() => deleteProduct(product.id)}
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
              <div className="text-6xl mb-6">📦</div>
              <h3 className="text-xl font-semibold text-charcoal mb-4">No products found</h3>
              <p className="text-neutral-600">Try adjusting your filters or search terms</p>
            </div>
          )}
        </div>
      </div>

      {/* Edit Modal */}
      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="Edit Product"
        size="xl"
      >
        {editingProduct && (
          <form onSubmit={handleUpdate} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-charcoal mb-3">Product Name</label>
                <input
                  type="text"
                  value={editingProduct.name || ''}
                  onChange={(e) => setEditingProduct({...editingProduct, name: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-sand rounded-xl focus:ring-2 focus:ring-gold focus:border-gold transition-all"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-charcoal mb-3">Category</label>
                <select
                  value={editingProduct.categoryId || ''}
                  onChange={(e) => setEditingProduct({...editingProduct, categoryId: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-sand rounded-xl focus:ring-2 focus:ring-gold focus:border-gold transition-all"
                  required
                >
                  <option value="">Select Category</option>
                  {categories.map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-charcoal mb-3">Description</label>
              <textarea
                value={editingProduct.description || ''}
                onChange={(e) => setEditingProduct({...editingProduct, description: e.target.value})}
                rows={4}
                className="w-full px-4 py-3 border-2 border-sand rounded-xl focus:ring-2 focus:ring-gold focus:border-gold transition-all"
                placeholder="Describe your product..."
              />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-medium text-charcoal mb-3">Price ($)</label>
                <input
                  type="number"
                  step="0.01"
                  value={editingProduct.price || ''}
                  onChange={(e) => setEditingProduct({...editingProduct, price: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-sand rounded-xl focus:ring-2 focus:ring-gold focus:border-gold transition-all"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-charcoal mb-3">Stock Quantity</label>
                <input
                  type="number"
                  value={editingProduct.stock || ''}
                  onChange={(e) => setEditingProduct({...editingProduct, stock: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-sand rounded-xl focus:ring-2 focus:ring-gold focus:border-gold transition-all"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-charcoal mb-3">Original Price ($)</label>
                <input
                  type="number"
                  step="0.01"
                  value={editingProduct.originalPrice || ''}
                  onChange={(e) => setEditingProduct({...editingProduct, originalPrice: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-sand rounded-xl focus:ring-2 focus:ring-gold focus:border-gold transition-all"
                  placeholder="Optional"
                />
              </div>
            </div>
            
            {/* Image Management */}
            <ImageUpload
              images={editingProduct.images || []}
              onImagesChange={(images) => setEditingProduct({...editingProduct, images})}
              maxImages={5}
              label="Product Images"
            />
            
            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                checked={editingProduct.isActive || false}
                onChange={(e) => setEditingProduct({...editingProduct, isActive: e.target.checked})}
                className="w-5 h-5 text-gold focus:ring-gold border-sand rounded"
              />
              <label className="text-sm font-medium text-charcoal">Product is Active</label>
            </div>
            
            <div className="flex space-x-4 pt-6">
              <button
                type="submit"
                className="flex-1 btn-nature py-3"
              >
                Update Product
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
