import { useState, useEffect } from 'react'
import api from '../../api/axios'
import AdminLayout from '../../components/layouts/AdminLayout'
import Modal from '../../components/Modal'
import Toast from '../../components/Toast'
import SkeletonLoader from '../../components/SkeletonLoader'
import ImageUpload from '../../components/ImageUpload'
import BannerPreview from '../../components/BannerPreview'
import { getImageUrl } from '../../utils/imageUtils'
import { API_ENDPOINTS } from '../../utils/constants'

export default function AdminCMS() {
  const [banners, setBanners] = useState([])
  const [heroSection, setHeroSection] = useState(null)
  const [newBanner, setNewBanner] = useState({ title: '', imageUrl: '', linkUrl: '', isActive: true, sortOrder: 0, images: [] })
  const [editingBanner, setEditingBanner] = useState(null)
  const [editingHero, setEditingHero] = useState(null)
  const [loading, setLoading] = useState(true)
  const [toast, setToast] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isHeroModalOpen, setIsHeroModalOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('hero')



  useEffect(() => {
    Promise.all([
      api.get(API_ENDPOINTS.CMS.BANNERS).catch(() => ({ data: { banners: [] } })),
      api.get(API_ENDPOINTS.CMS.HERO).catch(() => ({ data: null }))
    ]).then(([bannersRes, heroRes]) => {
      setBanners(bannersRes.data.banners || [])
      setHeroSection(heroRes.data || {
        title: 'Welcome to Pietradair',
        subtitle: 'Discover handcrafted jewelry inspired by nature\'s beauty',
        buttonText: 'Explore Collection',
        buttonLink: '/products',
        backgroundType: 'image',
        backgroundUrl: '',
        videoUrl: '',
        isActive: true
      })
      setLoading(false)
    })
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const formData = new FormData()
      formData.append('title', newBanner.title)
      formData.append('linkUrl', newBanner.linkUrl)
      formData.append('isActive', newBanner.isActive)
      formData.append('sortOrder', newBanner.sortOrder)
      
      // Add image if uploaded, otherwise use URL
      if (newBanner.images?.length > 0 && newBanner.images[0].file) {
        formData.append('image', newBanner.images[0].file)
      } else if (newBanner.imageUrl) {
        formData.append('imageUrl', newBanner.imageUrl)
      }
      
      const res = await api.post(API_ENDPOINTS.CMS.BANNERS, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      setBanners([...banners, res.data])
      setNewBanner({ title: '', imageUrl: '', linkUrl: '', isActive: true, sortOrder: 0, images: [] })
      setToast({ message: 'Banner created successfully', type: 'success' })
    } catch (err) {
      setToast({ message: 'Failed to create banner', type: 'error' })
    }
  }

  const deleteBanner = async (id) => {
    if (confirm('Delete this banner?')) {
      try {
        await api.delete(API_ENDPOINTS.CMS.BANNER_DELETE(id))
        setBanners(banners.filter(b => b.id !== id))
        setToast({ message: 'Banner deleted successfully', type: 'success' })
      } catch (err) {
        setToast({ message: 'Failed to delete banner', type: 'error' })
      }
    }
  }

  const toggleBannerStatus = async (id, currentStatus) => {
    try {
      const res = await api.put(API_ENDPOINTS.CMS.BANNER_UPDATE(id), {
        isActive: !currentStatus
      })
      setBanners(banners.map(b => b.id === id ? { ...b, isActive: !currentStatus } : b))
      setToast({ 
        message: `Banner ${!currentStatus ? 'activated' : 'deactivated'}`, 
        type: 'success' 
      })
    } catch (err) {
      console.error('Toggle error:', err)
      setToast({ message: 'Failed to update banner status', type: 'error' })
    }
  }

  const handleHeroSubmit = async (e) => {
    e.preventDefault()
    try {
      const formData = new FormData()
      Object.keys(editingHero).forEach(key => {
        if (key !== 'images') {
          formData.append(key, editingHero[key])
        }
      })
      
      if (editingHero.images?.length > 0 && editingHero.images[0].file) {
        formData.append('backgroundImage', editingHero.images[0].file)
      }
      
      const res = await api.put(API_ENDPOINTS.CMS.HERO, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      setHeroSection(res.data)
      setEditingHero(null)
      setIsHeroModalOpen(false)
      setToast({ message: 'Hero section updated successfully', type: 'success' })
    } catch (err) {
      setToast({ message: 'Failed to update hero section', type: 'error' })
    }
  }

  const handleEditHero = () => {
    setEditingHero({ 
      ...heroSection, 
      images: heroSection.backgroundUrl ? [{ imageUrl: heroSection.backgroundUrl }] : [] 
    })
    setIsHeroModalOpen(true)
  }

  const toggleHeroStatus = async () => {
    try {
      const res = await api.put(API_ENDPOINTS.CMS.HERO, {
        ...heroSection,
        isActive: !heroSection.isActive
      })
      setHeroSection({ ...heroSection, isActive: !heroSection.isActive })
      setToast({ 
        message: `Hero section ${!heroSection.isActive ? 'activated' : 'deactivated'}`, 
        type: 'success' 
      })
    } catch (err) {
      setToast({ message: 'Failed to update hero status', type: 'error' })
    }
  }

  const handleEdit = (banner) => {
    setEditingBanner({ 
      ...banner, 
      images: banner.imageUrl ? [{ imageUrl: banner.imageUrl }] : [] 
    })
    setIsModalOpen(true)
  }

  const handleUpdate = async (e) => {
    e.preventDefault()
    try {
      const formData = new FormData()
      formData.append('title', editingBanner.title)
      formData.append('linkUrl', editingBanner.linkUrl)
      formData.append('isActive', editingBanner.isActive)
      formData.append('sortOrder', editingBanner.sortOrder)
      
      // Add image if uploaded, otherwise use URL
      if (editingBanner.images?.length > 0 && editingBanner.images[0].file) {
        formData.append('image', editingBanner.images[0].file)
      } else if (editingBanner.imageUrl) {
        formData.append('imageUrl', editingBanner.imageUrl)
      }
      
      const res = await api.put(API_ENDPOINTS.CMS.BANNER_UPDATE(editingBanner.id), formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      setBanners(banners.map(b => b.id === editingBanner.id ? res.data : b))
      setEditingBanner(null)
      setIsModalOpen(false)
      setToast({ message: 'Banner updated successfully', type: 'success' })
    } catch (err) {
      setToast({ message: 'Failed to update banner', type: 'error' })
    }
  }

  if (loading) return (
    <AdminLayout>
      <div className="p-8">
        <div className="mb-8">
          <div className="h-8 bg-gradient-to-r from-sand to-beige rounded w-64 animate-pulse"></div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <SkeletonLoader type="card" count={1} />
          <SkeletonLoader type="list" count={3} />
        </div>
      </div>
    </AdminLayout>
  )

  return (
    <AdminLayout>
      <div className="p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-charcoal serif-heading">Content Management</h1>
            <p className="text-neutral-600 mt-2">Manage hero section, banners and promotional content</p>
          </div>
          <div className="flex items-center space-x-2 text-sm text-neutral-500">
            <span className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></span>
            <span>Live</span>
          </div>
        </div>
        
        {/* Tabs */}
        <div className="flex space-x-1 mb-8 bg-sand/30 p-1 rounded-xl">
          <button
            onClick={() => setActiveTab('hero')}
            className={`flex-1 px-6 py-3 rounded-lg font-medium transition-all ${
              activeTab === 'hero' ? 'bg-white text-charcoal shadow-sm' : 'text-neutral-600 hover:text-charcoal'
            }`}
          >
            🎬 Hero Section
          </button>
          <button
            onClick={() => setActiveTab('banners')}
            className={`flex-1 px-6 py-3 rounded-lg font-medium transition-all ${
              activeTab === 'banners' ? 'bg-white text-charcoal shadow-sm' : 'text-neutral-600 hover:text-charcoal'
            }`}
          >
            📋 Banners
          </button>
        </div>
        
        {activeTab === 'hero' && heroSection && (
          <div className="nature-card p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold serif-heading text-charcoal flex items-center">
                <span className="w-8 h-8 bg-gradient-to-r from-purple-400 to-purple-500 rounded-full flex items-center justify-center text-white mr-3 text-sm">🎬</span>
                Hero Section
              </h2>
              <div className="flex space-x-2">
                <button
                  onClick={handleEditHero}
                  className="px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors text-sm font-medium"
                >
                  ✏️ Edit
                </button>
                <button
                  onClick={toggleHeroStatus}
                  className={`px-4 py-2 rounded-lg transition-colors text-sm font-medium ${
                    heroSection?.isActive 
                      ? 'bg-orange-50 text-orange-600 hover:bg-orange-100' 
                      : 'bg-green-50 text-green-600 hover:bg-green-100'
                  }`}
                >
                  {heroSection?.isActive ? '⏸️ Deactivate' : '▶️ Activate'}
                </button>
              </div>
            </div>
            
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h3 className="font-medium text-charcoal">{heroSection.title}</h3>
                  <p className="text-neutral-600 text-sm">{heroSection.subtitle}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    heroSection.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {heroSection.isActive ? 'Active' : 'Inactive'}
                  </span>
                  <span className="text-xs text-neutral-500">
                    Type: {heroSection.backgroundType === 'video' ? '🎥 Video' : '🖼️ Image'}
                  </span>
                </div>
              </div>
              
              <div className="relative h-32 bg-sand rounded-xl overflow-hidden">
                {heroSection.backgroundType === 'video' && heroSection.videoUrl ? (
                  <video 
                    src={heroSection.videoUrl} 
                    className="w-full h-full object-cover" 
                    muted 
                    loop
                  />
                ) : (
                  <img 
                    src={getImageUrl(heroSection.backgroundUrl) || '/placeholder.jpg'} 
                    alt="Hero background" 
                    className="w-full h-full object-cover" 
                  />
                )}
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <div className="text-center text-white">
                    <h3 className="text-lg font-bold mb-1">{heroSection.title}</h3>
                    <p className="text-sm opacity-90">{heroSection.subtitle}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
        
        {activeTab === 'banners' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <div className="nature-card p-8">
              <h2 className="text-xl font-semibold mb-6 serif-heading text-charcoal flex items-center">
                <span className="w-8 h-8 bg-gradient-to-r from-gold to-bronze rounded-full flex items-center justify-center text-white mr-3">+</span>
                Add New Banner
              </h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-charcoal mb-3">Title</label>
                  <input
                    type="text"
                    value={newBanner.title}
                    onChange={(e) => setNewBanner({...newBanner, title: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-sand rounded-xl focus:ring-2 focus:ring-gold focus:border-gold transition-all"
                    placeholder="Enter banner title..."
                    required
                  />
                </div>

                <div className="space-y-4">
                  <ImageUpload
                    images={newBanner.images}
                    onImagesChange={(images) => setNewBanner({...newBanner, images, imageUrl: ''})}
                    maxImages={1}
                    label="Banner Image"
                  />
                  <div className="text-center text-neutral-500 text-sm">OR</div>
                  <div>
                    <label className="block text-sm font-medium text-charcoal mb-3">Image URL</label>
                    <input
                      type="text"
                      value={newBanner.imageUrl}
                      onChange={(e) => setNewBanner({...newBanner, imageUrl: e.target.value, images: []})}
                      className="w-full px-4 py-3 border-2 border-sand rounded-xl focus:ring-2 focus:ring-gold focus:border-gold transition-all"
                      placeholder="Enter image URL..."
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-charcoal mb-3">Link URL</label>
                  <input
                    type="text"
                    value={newBanner.linkUrl}
                    onChange={(e) => setNewBanner({...newBanner, linkUrl: e.target.value})}
                    className="w-full px-4 py-3 border-2 border-sand rounded-xl focus:ring-2 focus:ring-gold focus:border-gold transition-all"
                    placeholder="Enter link URL..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-charcoal mb-3">Sort Order</label>
                  <input
                    type="number"
                    value={newBanner.sortOrder}
                    onChange={(e) => setNewBanner({...newBanner, sortOrder: parseInt(e.target.value)})}
                    className="w-full px-4 py-3 border-2 border-sand rounded-xl focus:ring-2 focus:ring-gold focus:border-gold transition-all"
                  />
                </div>
                <div className="flex items-center space-x-3">
                  <input
                    type="checkbox"
                    checked={newBanner.isActive}
                    onChange={(e) => setNewBanner({...newBanner, isActive: e.target.checked})}
                    className="w-5 h-5 text-gold focus:ring-gold border-sand rounded"
                  />
                  <label className="text-sm font-medium text-charcoal">Active Banner</label>
                </div>
                {(newBanner.imageUrl || newBanner.images?.length > 0) && newBanner.title && (
                  <BannerPreview banner={newBanner} />
                )}
                
                <button
                  type="submit"
                  className="w-full btn-nature py-4 text-lg font-medium"
                  disabled={!newBanner.title || (!newBanner.imageUrl && !newBanner.images?.length)}
                >
                  Create Banner
                </button>
              </form>
            </div>
          </div>

          <div>
            <div className="nature-card overflow-hidden">
              <div className="px-8 py-6 border-b border-sand bg-gradient-to-r from-sand/30 to-beige/30">
                <h2 className="text-xl font-semibold serif-heading text-charcoal flex items-center">
                  <span className="w-8 h-8 bg-gradient-to-r from-green-400 to-green-500 rounded-full flex items-center justify-center text-white mr-3 text-sm">📋</span>
                  Current Banners ({banners.length})
                </h2>
              </div>
              <div className="p-8 space-y-6">
                {banners.map(banner => (
                  <div key={banner.id} className="bg-white border-2 border-sand rounded-2xl p-6 hover:shadow-lg transition-all hover:border-gold/30">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-medium">{banner.title}</h3>
                        <div className="flex items-center space-x-2 mt-1">
                          <span className={`px-2 py-1 text-xs rounded-full ${banner.isActive ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                            {banner.isActive ? 'Active' : 'Inactive'}
                          </span>
                          <span className="text-xs text-gray-500">Order: {banner.sortOrder}</span>
                        </div>
                      </div>
                      <div className="flex flex-col space-y-2">
                        <div className="flex space-x-2">
                          <button 
                            onClick={() => handleEdit(banner)} 
                            className="px-3 py-1 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors text-xs font-medium"
                          >
                            ✏️ Edit
                          </button>
                          <button 
                            onClick={() => deleteBanner(banner.id)} 
                            className="px-3 py-1 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors text-xs font-medium"
                          >
                            🗑️ Delete
                          </button>
                        </div>
                        <button 
                          onClick={() => toggleBannerStatus(banner.id, banner.isActive)}
                          className={`px-3 py-1 rounded-lg transition-colors text-xs font-medium ${
                            banner.isActive 
                              ? 'bg-orange-50 text-orange-600 hover:bg-orange-100' 
                              : 'bg-green-50 text-green-600 hover:bg-green-100'
                          }`}
                        >
                          {banner.isActive ? '⏸️ Deactivate' : '▶️ Activate'}
                        </button>
                      </div>
                    </div>
                    <div className="relative overflow-hidden rounded-xl mb-4">
                      <img src={getImageUrl(banner.imageUrl)} alt={banner.title} className="w-full h-32 object-cover hover:scale-105 transition-transform duration-300" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                    </div>
                    <p className="text-sm text-gray-600">Links to: {banner.linkUrl}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        )}
      </div>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="Edit Banner"
        size="lg"
      >
        {editingBanner && (
          <form onSubmit={handleUpdate} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-charcoal mb-3">Title</label>
                <input
                  type="text"
                  value={editingBanner.title || ''}
                  onChange={(e) => setEditingBanner({...editingBanner, title: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-sand rounded-xl focus:ring-2 focus:ring-gold focus:border-gold transition-all"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-charcoal mb-3">Sort Order</label>
                <input
                  type="number"
                  value={editingBanner.sortOrder || 0}
                  onChange={(e) => setEditingBanner({...editingBanner, sortOrder: parseInt(e.target.value)})}
                  className="w-full px-4 py-3 border-2 border-sand rounded-xl focus:ring-2 focus:ring-gold focus:border-gold transition-all"
                />
              </div>
            </div>
            <div className="space-y-4">
              <ImageUpload
                images={editingBanner.images || []}
                onImagesChange={(images) => setEditingBanner({...editingBanner, images, imageUrl: ''})}
                maxImages={1}
                label="Banner Image"
              />
              <div className="text-center text-neutral-500 text-sm">OR</div>
              <div>
                <label className="block text-sm font-medium text-charcoal mb-3">Image URL</label>
                <input
                  type="text"
                  value={editingBanner.imageUrl || ''}
                  onChange={(e) => setEditingBanner({...editingBanner, imageUrl: e.target.value, images: []})}
                  className="w-full px-4 py-3 border-2 border-sand rounded-xl focus:ring-2 focus:ring-gold focus:border-gold transition-all"
                  placeholder="Enter image URL..."
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-charcoal mb-3">Link URL</label>
              <input
                type="text"
                value={editingBanner.linkUrl || ''}
                onChange={(e) => setEditingBanner({...editingBanner, linkUrl: e.target.value})}
                className="w-full px-4 py-3 border-2 border-sand rounded-xl focus:ring-2 focus:ring-gold focus:border-gold transition-all"
              />
            </div>
            {(editingBanner.imageUrl || editingBanner.images?.length > 0) && editingBanner.title && (
              <BannerPreview banner={editingBanner} />
            )}
            <div className="flex space-x-4 pt-4">
              <button
                type="submit"
                className="flex-1 btn-nature py-3"
              >
                Update Banner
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

      {/* Hero Edit Modal */}
      <Modal 
        isOpen={isHeroModalOpen} 
        onClose={() => setIsHeroModalOpen(false)} 
        title="Edit Hero Section"
        size="xl"
      >
        {editingHero && (
          <form onSubmit={handleHeroSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-charcoal mb-3">Title</label>
                <input
                  type="text"
                  value={editingHero.title || ''}
                  onChange={(e) => setEditingHero({...editingHero, title: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-sand rounded-xl focus:ring-2 focus:ring-gold focus:border-gold transition-all"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-charcoal mb-3">Button Text</label>
                <input
                  type="text"
                  value={editingHero.buttonText || ''}
                  onChange={(e) => setEditingHero({...editingHero, buttonText: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-sand rounded-xl focus:ring-2 focus:ring-gold focus:border-gold transition-all"
                />
              </div>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-charcoal mb-3">Subtitle</label>
              <textarea
                value={editingHero.subtitle || ''}
                onChange={(e) => setEditingHero({...editingHero, subtitle: e.target.value})}
                rows={3}
                className="w-full px-4 py-3 border-2 border-sand rounded-xl focus:ring-2 focus:ring-gold focus:border-gold transition-all"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-charcoal mb-3">Button Link</label>
              <input
                type="text"
                value={editingHero.buttonLink || ''}
                onChange={(e) => setEditingHero({...editingHero, buttonLink: e.target.value})}
                className="w-full px-4 py-3 border-2 border-sand rounded-xl focus:ring-2 focus:ring-gold focus:border-gold transition-all"
                placeholder="/products"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-charcoal mb-3">Background Type</label>
              <div className="flex space-x-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="backgroundType"
                    value="image"
                    checked={editingHero.backgroundType === 'image'}
                    onChange={(e) => setEditingHero({...editingHero, backgroundType: e.target.value})}
                    className="mr-2"
                  />
                  🖼️ Image
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="backgroundType"
                    value="video"
                    checked={editingHero.backgroundType === 'video'}
                    onChange={(e) => setEditingHero({...editingHero, backgroundType: e.target.value})}
                    className="mr-2"
                  />
                  🎥 Video
                </label>
              </div>
            </div>
            
            {editingHero.backgroundType === 'image' ? (
              <div className="space-y-4">
                <ImageUpload
                  images={editingHero.images || []}
                  onImagesChange={(images) => setEditingHero({...editingHero, images, backgroundUrl: ''})}
                  maxImages={1}
                  label="Background Image"
                />
                <div className="text-center text-neutral-500 text-sm">OR</div>
                <div>
                  <label className="block text-sm font-medium text-charcoal mb-3">Image URL</label>
                  <input
                    type="text"
                    value={editingHero.backgroundUrl || ''}
                    onChange={(e) => setEditingHero({...editingHero, backgroundUrl: e.target.value, images: []})}
                    className="w-full px-4 py-3 border-2 border-sand rounded-xl focus:ring-2 focus:ring-gold focus:border-gold transition-all"
                    placeholder="Enter image URL..."
                  />
                </div>
              </div>
            ) : (
              <div>
                <label className="block text-sm font-medium text-charcoal mb-3">Video URL</label>
                <input
                  type="text"
                  value={editingHero.videoUrl || ''}
                  onChange={(e) => setEditingHero({...editingHero, videoUrl: e.target.value})}
                  className="w-full px-4 py-3 border-2 border-sand rounded-xl focus:ring-2 focus:ring-gold focus:border-gold transition-all"
                  placeholder="Enter video URL..."
                />
              </div>
            )}
            
            <div className="flex space-x-4 pt-6">
              <button
                type="submit"
                className="flex-1 btn-nature py-3"
              >
                Update Hero Section
              </button>
              <button
                type="button"
                onClick={() => setIsHeroModalOpen(false)}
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

