import { Link } from 'react-router-dom'
import { getImageUrl } from '../utils/imageUtils'

export default function HeroSection({ heroData }) {
  if (!heroData || !heroData.isActive) return null

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      {heroData.backgroundType === 'video' && heroData.videoUrl ? (
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src={heroData.videoUrl} type="video/mp4" />
        </video>
      ) : (
        <div
          className="absolute inset-0 w-full h-full bg-cover bg-center"
          style={{
            backgroundImage: `url(${getImageUrl(heroData.backgroundUrl) || 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1920&h=1080&fit=crop'})`
          }}
        />
      )}
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40" />
      
      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4">
        <div className="fade-in">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 serif-heading">
            {heroData.title}
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90 max-w-3xl mx-auto">
            {heroData.subtitle}
          </p>
          {heroData.buttonText && heroData.buttonLink && (
            <Link 
              to={heroData.buttonLink} 
              className="btn-nature px-8 py-4 text-lg inline-block"
            >
              {heroData.buttonText}
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}