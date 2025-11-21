import { useState, useEffect } from 'react'
import api from '../api/axios'
import BannerCarousel from '../components/BannerCarousel'
import { getImageUrl } from '../utils/imageUtils'

export default function BannerTest() {
  const [banners, setBanners] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    api.get(API_ENDPOINTS.CMS.BANNERS)
      .then(res => {
        console.log('Raw banner response:', res.data)
        const bannerData = res.data.banners || res.data || []
        console.log('Processed banners:', bannerData)
        setBanners(bannerData)
        setLoading(false)
      })
      .catch(err => {
        console.error('Banner fetch error:', err)
        setError(err.message)
        setLoading(false)
      })
  }, [])

  if (loading) return <div className="p-8">Loading banners...</div>
  if (error) return <div className="p-8 text-red-600">Error: {error}</div>

  return (
    <div className="min-h-screen bg-beige p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Banner Test Page</h1>
        
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4">Raw Banner Data:</h2>
          <pre className="bg-white p-4 rounded-lg overflow-auto text-sm">
            {JSON.stringify(banners, null, 2)}
          </pre>
        </div>

        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4">Banner Carousel:</h2>
          {banners.length > 0 ? (
            <BannerCarousel banners={banners} />
          ) : (
            <div className="bg-white p-8 rounded-lg text-center">
              <p>No banners found</p>
            </div>
          )}
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-4">Individual Banners:</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {banners.map(banner => (
              <div key={banner.id} className="bg-white p-4 rounded-lg">
                <h3 className="font-semibold mb-2">{banner.title}</h3>
                <img 
                  src={getImageUrl(banner.imageUrl )} 
                  alt={banner.title}
                  className="w-full h-32 object-cover rounded mb-2"
                />
                <p className="text-sm text-gray-600">
                  Active: {banner.isActive ? 'Yes' : 'No'} | 
                  Order: {banner.sortOrder} | 
                  Link: {banner.linkUrl || 'None'}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
