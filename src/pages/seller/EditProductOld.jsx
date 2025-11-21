import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import api from '../../api/axios'
import SellerLayout from '../../components/layouts/SellerLayout'
import { getImageUrl } from '../../utils/imageUtils'

export default function EditProduct() {
  const { id } = useParams()
  const [form, setForm] = useState({
    name: '',
    description: '',
    price: '',
    originalPrice: '',
    discountPercent: '',
    stock: '',
    categoryId: ''
  })
  const [categories, setCategories] = useState([])
  const [images, setImages] = useState([])
  const [newImages, setNewImages] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    Promise.all([
      api.get(`/products/${id}`),
      api.get(API_ENDPOINTS.CATEGORIES.LIST)
    ]).then(([productRes, categoriesRes]) => {
      const product = productRes.data
      setForm({
        name: product.name,
        description: product.description,
        price: product.price,
        originalPrice: product.originalPrice || '',
        discountPercent: product.discountPercent || '',
        stock: product.stock,
        categoryId: product.categoryId
      })
      setImages(product.ProductImages || [])
      setCategories(categoriesRes.data || [])
    })
  }, [id])

  const deleteImage = async (imageId) => {
    if (confirm('Delete this image?')) {
      try {
        await api.delete(`/products/${id}/images/${imageId}`)
        setImages(images.filter(img => img.id !== imageId))
      } catch (err) {
        setError('Failed to delete image')
      }
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    
    try {
      const formData = new FormData()
      Object.keys(form).forEach(key => {
        if (form[key]) formData.append(key, form[key])
      })
      
      newImages.forEach(file => {
        formData.append('images', file)
      })
      
      await api.put(`/products/${id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      navigate('/seller/products')
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to update product')
    } finally {
      setLoading(false)
    }
  }



  return (
    <SellerLayout>
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Edit Product</h1>
        
        <div className="bg-white rounded-2xl shadow-sm p-8">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl mb-6">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Product Name</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm({...form, name: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <textarea
                value={form.description}
                onChange={(e) => setForm({...form, description: e.target.value})}
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Price ($)</label>
                <input
                  type="number"
                  step="0.01"
                  value={form.price}
                  onChange={(e) => setForm({...form, price: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Original Price ($)</label>
                <input
                  type="number"
                  step="0.01"
                  value={form.originalPrice}
                  onChange={(e) => setForm({...form, originalPrice: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Discount (%)</label>
                <input
                  type="number"
                  step="0.01"
                  value={form.discountPercent}
                  onChange={(e) => setForm({...form, discountPercent: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Stock</label>
                <input
                  type="number"
                  value={form.stock}
                  onChange={(e) => setForm({...form, stock: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
              <select
                value={form.categoryId}
                onChange={(e) => setForm({...form, categoryId: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500"
                required
              >
                <option value="">Select a category</option>
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Current Images</label>
              <div className="grid grid-cols-4 gap-4 mb-4">
                {images.map((img, index) => (
                  <div key={index} className="relative group">
                    {img.imageUrl.includes('.mp4') || img.imageUrl.includes('.webm') ? (
                      <video 
                        src={getImageUrl(img.imageUrl)} 
                        className="w-full h-20 object-cover rounded-lg"
                        controls
                      />
                    ) : (
                      <img 
                        src={getImageUrl(img.imageUrl)} 
                        alt={`Product ${index + 1}`} 
                        className="w-full h-20 object-cover rounded-lg"
                      />
                    )}
                    <button
                      onClick={() => deleteImage(img.id)}
                      className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Add New Images</label>
              <input
                type="file"
                multiple
                accept="image/*,video/*"
                onChange={(e) => setNewImages([...e.target.files])}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500"
              />
              {newImages.length > 0 && (
                <p className="text-sm text-gray-600 mt-2">{newImages.length} new image(s) selected</p>
              )}
            </div>

            <div className="flex space-x-4">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-xl hover:bg-blue-700 disabled:opacity-50"
              >
                {loading ? 'Updating...' : 'Update Product'}
              </button>
              <button
                type="button"
                onClick={() => navigate('/seller/products')}
                className="px-6 py-3 border border-gray-300 rounded-xl hover:bg-gray-50"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
    </SellerLayout>
  )
}
