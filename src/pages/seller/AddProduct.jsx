import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../../api/axios'
import { useForm } from '../../hooks/useForm'
import { useToast } from '../../components/ui/Toast'
import { validators } from '../../utils/validation'
import { Button, Input, Select } from '../../components/ui'
import { handleApiError } from '../../utils/errorHandler'
import { API_ENDPOINTS } from '../../utils/constants'
import Toast from '../../components/ui/Toast'
import SellerLayout from '../../components/layouts/SellerLayout'

export default function AddProduct() {
  const navigate = useNavigate()
  const toast = useToast()
  
  const [images, setImages] = useState([])
  const [categories, setCategories] = useState([])
  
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
    api.get(API_ENDPOINTS.CATEGORIES.LIST)
      .then(r => setCategories(r.data || []))
      .catch(err => handleApiError(err, toast))
  }, [])

  const handleSubmit = form.handleSubmit(async (values) => {
    try {
      const formData = new FormData()
      Object.keys(values).forEach(key => {
        if (values[key]) formData.append(key, values[key])
      })
      images.forEach(image => formData.append('images', image))
      
      await api.post(API_ENDPOINTS.PRODUCTS.CREATE, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      
      toast.success('Product created successfully')
      navigate('/seller/products')
    } catch (err) {
      handleApiError(err, toast)
    }
  })

  return (
    <SellerLayout>
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Add New Product</h1>
        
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

            <div className="grid grid-cols-2 gap-4">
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

            </div>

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
              <label className="block text-sm font-medium text-gray-700 mb-2">Product Images/Videos</label>
              <input
                type="file"
                multiple
                accept="image/*,video/*"
                onChange={(e) => setImages([...e.target.files])}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500"
              />
              <p className="text-sm text-gray-500 mt-1">Select up to 5 images or videos</p>
            </div>

            <div className="flex space-x-4">
              <Button
                type="submit"
                loading={form.isSubmitting}
                className="flex-1"
              >
                Create Product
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
        
        {toast.toasts.map(t => (
          <Toast key={t.id} toast={t} onRemove={toast.removeToast} />
        ))}
      </div>
    </SellerLayout>
  )
}