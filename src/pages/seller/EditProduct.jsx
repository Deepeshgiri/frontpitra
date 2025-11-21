import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import api from '../../api/axios'
import SellerLayout from '../../components/layouts/SellerLayout'
import { getImageUrl } from '../../utils/imageUtils'
import { useForm } from '../../hooks/useForm'
import { useToast } from '../../components/ui/Toast'
import { useConfirm } from '../../components/ui/ConfirmDialog'
import { validators } from '../../utils/validation'
import { Button, Input, Select, LoadingSpinner } from '../../components/ui'
import ConfirmDialog from '../../components/ui/ConfirmDialog'
import Toast from '../../components/ui/Toast'
import { API_ENDPOINTS } from '../../utils/constants'

export default function EditProduct() {
  const { id } = useParams()
  const navigate = useNavigate()
  const toast = useToast()
  const confirm = useConfirm()
  
  const [categories, setCategories] = useState([])
  const [images, setImages] = useState([])
  const [newImages, setNewImages] = useState([])
  const [loading, setLoading] = useState(true)
  
  const form = useForm({
    name: '',
    description: '',
    price: '',
    originalPrice: '',
    stock: '',
    categoryId: ''
  }, {
    name: [validators.required, validators.minLength(2)],
    price: [validators.required, validators.number, validators.positive],
    stock: [validators.required, validators.number],
    categoryId: validators.required
  })

  useEffect(() => {
    Promise.all([
      api.get(`/products/${id}`),
      api.get(API_ENDPOINTS.CATEGORIES.LIST)
    ]).then(([productRes, categoriesRes]) => {
      const product = productRes.data
      Object.keys(form.values).forEach(key => {
        form.setValue(key, product[key] || '')
      })
      setImages(product.ProductImages || [])
      setCategories(categoriesRes.data || [])
      setLoading(false)
    }).catch(() => {
      toast.error('Failed to load product')
      setLoading(false)
    })
  }, [id])

  const deleteImage = async (imageId) => {
    const confirmed = await confirm.confirm({
      title: 'Delete Image',
      message: 'Are you sure you want to delete this image?',
      confirmText: 'Delete',
      type: 'danger'
    })
    
    if (confirmed) {
      try {
        await api.delete(`/products/${id}/images/${imageId}`)
        setImages(images.filter(img => img.id !== imageId))
        toast.success('Image deleted')
      } catch (err) {
        toast.error('Failed to delete image')
      }
    }
  }

  const handleSubmit = form.handleSubmit(async (values) => {
    try {
      const formData = new FormData()
      Object.keys(values).forEach(key => {
        if (values[key]) formData.append(key, values[key])
      })
      
      newImages.forEach(file => {
        formData.append('images', file)
      })
      
      await api.put(`/products/${id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      
      toast.success('Product updated successfully')
      navigate('/seller/products')
    } catch (err) {
      toast.error(err.response?.data?.error || 'Failed to update product')
    }
  })

  if (loading) {
    return (
      <SellerLayout>
        <div className="flex items-center justify-center h-64">
          <LoadingSpinner size="lg" />
        </div>
      </SellerLayout>
    )
  }

  return (
    <SellerLayout>
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Edit Product</h1>
        
        <div className="bg-white rounded-2xl shadow-sm p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              label="Product Name"
              name="name"
              value={form.values.name}
              onChange={form.handleChange}
              onBlur={form.handleBlur}
              error={form.errors.name}
              touched={form.touched.name}
              required
            />

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
              <textarea
                name="description"
                value={form.values.description}
                onChange={form.handleChange}
                onBlur={form.handleBlur}
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Price ($)"
                name="price"
                type="number"
                step="0.01"
                value={form.values.price}
                onChange={form.handleChange}
                onBlur={form.handleBlur}
                error={form.errors.price}
                touched={form.touched.price}
                required
              />

              <Input
                label="Original Price ($)"
                name="originalPrice"
                type="number"
                step="0.01"
                value={form.values.originalPrice}
                onChange={form.handleChange}
                onBlur={form.handleBlur}
              />
            </div>

            <Input
              label="Stock"
              name="stock"
              type="number"
              value={form.values.stock}
              onChange={form.handleChange}
              onBlur={form.handleBlur}
              error={form.errors.stock}
              touched={form.touched.stock}
              required
            />

            <Select
              label="Category"
              name="categoryId"
              value={form.values.categoryId}
              onChange={form.handleChange}
              onBlur={form.handleBlur}
              error={form.errors.categoryId}
              touched={form.touched.categoryId}
              options={categories.map(cat => ({ value: cat.id, label: cat.name }))}
              placeholder="Select a category"
              required
            />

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
                      type="button"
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
              <label className="block text-sm font-medium text-gray-700 mb-2">Add New Images/Videos</label>
              <input
                type="file"
                multiple
                accept="image/*,video/*"
                onChange={(e) => setNewImages([...e.target.files])}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500"
              />
              {newImages.length > 0 && (
                <p className="text-sm text-gray-600 mt-2">{newImages.length} new file(s) selected</p>
              )}
            </div>

            <div className="flex space-x-4">
              <Button
                type="submit"
                loading={form.isSubmitting}
                className="flex-1"
              >
                Update Product
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate('/seller/products')}
              >
                Cancel
              </Button>
            </div>
          </form>
        </div>
      </div>

      <ConfirmDialog
        isOpen={confirm.isOpen}
        config={confirm.config}
        onConfirm={confirm.handleConfirm}
        onCancel={confirm.handleCancel}
      />

      {toast.toasts.map(t => (
        <Toast key={t.id} toast={t} onRemove={toast.removeToast} />
      ))}
    </SellerLayout>
  )
}
