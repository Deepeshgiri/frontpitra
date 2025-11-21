import { Link } from 'react-router-dom'
import { getImageUrl } from '../utils/imageUtils'

export default function BannerPreview({ banner }) {
  if (!banner) return null

  return (
    <div className="border-2 border-dashed border-gold rounded-xl p-4 bg-gold/5">
      <h4 className="text-sm font-medium text-charcoal mb-3">Preview:</h4>
      <div className="relative h-32 overflow-hidden rounded-lg">
        <div 
          className="w-full h-full bg-cover bg-center"
          style={{ backgroundImage: `url(${getImageUrl(banner.imageUrl) || banner.images?.[0]?.url})` }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
            <div className="text-center text-white">
              <h3 className="text-lg font-bold mb-2">{banner.title}</h3>
              <div className="text-sm bg-gold px-3 py-1 rounded-full">
                {banner.linkUrl ? 'Clickable' : 'No Link'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}