import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import api from '../../api/axios'
import SellerLayout from '../../components/layouts/SellerLayout'
import { getImageUrl } from '../../utils/imageUtils'
import { useToast } from '../../components/ui/Toast'
import { useConfirm } from '../../components/ui/ConfirmDialog'
import { Button, LoadingSpinner } from '../../components/ui'
import PageHeader from '../../components/ui/PageHeader'
import Card from '../../components/ui/Card'
import Toast from '../../components/ui/Toast'
import ConfirmDialog from '../../components/ui/ConfirmDialog'
import { handleApiError } from '../../utils/errorHandler'
import { API_ENDPOINTS } from '../../utils/constants'

export default function SellerProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const toast = useToast()
  const confirm = useConfirm()



  useEffect(() => {
    api.get(API_ENDPOINTS.PRODUCTS.LIST).then(r => {
      setProducts(r.data.products || [])
      setLoading(false)
    }).catch(err => {
      handleApiError(err, toast)
      setLoading(false)
    })
  }, [])

  const handleDelete = async (id, name) => {
    const confirmed = await confirm.confirm({
      title: 'Delete Product',
      message: `Are you sure you want to delete "${name}"? This action cannot be undone.`,
      confirmText: 'Delete',
      type: 'danger'
    })
    
    if (confirmed) {
      try {
        await api.delete(`/products/${id}`)
        setProducts(products.filter(p => p.id !== id))
        toast.success('Product deleted successfully')
      } catch (err) {
        handleApiError(err, toast)
      }
    }
  }

  return (
    <SellerLayout>
      <PageHeader 
        title="My Products"
        subtitle="Manage your product catalog"
        action={
          <Button as={Link} to="/seller/products/new">
            Add Product
          </Button>
        }
      />

      {loading ? (
        <div className="flex items-center justify-center h-64">
          <LoadingSpinner size="lg" />
        </div>
      ) : (
        <Card className="overflow-hidden" padding="p-0">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Product</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Price</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Stock</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {products.map(product => (
                  <tr key={product.id}>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <img className="h-10 w-10 rounded object-cover" src={getImageUrl(product.ProductImages?.[0]?.imageUrl) || '/placeholder.jpg'} alt="" />
                        <div className="ml-4">
                          <div className="text-sm font-medium text-gray-900">{product.name}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${product.price}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{product.stock}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 py-1 text-xs rounded-full ${product.stock > 0 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                        {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                      <Link to={`/seller/products/${product.id}/edit`} className="text-blue-600 hover:underline">Edit</Link>
                      <button onClick={() => handleDelete(product.id, product.name)} className="text-red-600 hover:underline">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
        </Card>
      )}
      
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
