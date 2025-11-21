import { useState, useEffect } from 'react'
import api from '../api/axios'
import { API_ENDPOINTS } from '../utils/constants'
import { getImageUrl } from '../utils/imageUtils'

export default function CraftStories() {
  const [stories, setStories] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get(API_ENDPOINTS.CRAFT_STORIES)
      .then(r => {
        setStories(r.data || [])
        setLoading(false)
      })
      .catch(() => {
        // Fallback to default stories if API fails
        setStories([
          {
            id: 1,
            step: "01",
            title: "Source & Select",
            description: "We carefully source natural materials from ethical suppliers, selecting only the finest stones, shells, and wood.",
            icon: "🌿"
          },
          {
            id: 2,
            step: "02", 
            title: "Design & Craft",
            description: "Our artisans hand-shape each element, respecting the natural form while creating contemporary elegance.",
            icon: "✨"
          },
          {
            id: 3,
            step: "03",
            title: "Polish & Perfect",
            description: "Each piece is meticulously finished, ensuring durability while preserving the organic beauty of natural materials.",
            icon: "💎"
          }
        ])
        setLoading(false)
      })
  }, [])

  if (loading) return <div className="text-center py-8">Loading stories...</div>

  return (
    <div className="section-nature bg-sand texture-overlay">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 serif-heading">
            The Art of Creation
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Every piece follows a sacred journey from raw natural material to finished masterpiece
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {stories.map((story, index) => (
            <div key={story.id} className="text-center fade-in nature-card p-8 hover-glow">
              <div className="text-6xl mb-4">{story.icon}</div>
              <div className="text-sm font-bold gold-accent mb-2">{story.step}</div>
              <h3 className="text-2xl font-bold mb-4 serif-heading">{story.title}</h3>
              <p className="text-gray-600 leading-relaxed">{story.description}</p>
              {story.imageUrl && (
                <img 
                  src={getImageUrl(story.imageUrl)} 
                  alt={story.title}
                  className="w-full h-48 object-cover rounded-lg mt-4"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
