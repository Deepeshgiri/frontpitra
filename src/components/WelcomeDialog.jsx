import { useState, useEffect } from 'react'
import api from '../api/axios'
import { API_ENDPOINTS } from '../utils/constants'
export default function WelcomeDialog() {
  const [isOpen, setIsOpen] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    interests: [],
    budget: '',
    occasion: ''
  })

  useEffect(() => {
    const hasVisited = localStorage.getItem('pietradair_visited')
    if (!hasVisited) {
      setIsOpen(true)
    }
  }, [])

  const handleInterestChange = (interest) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await api.post(API_ENDPOINTS.WELCOME_SURVEY, formData)
      localStorage.setItem('pietradair_visited', 'true')
      setIsOpen(false)
    } catch (err) {
      console.error('Survey submission failed:', err)
      localStorage.setItem('pietradair_visited', 'true')
      setIsOpen(false)
    }
  }

  const handleSkip = () => {
    localStorage.setItem('pietradair_visited', 'true')
    setIsOpen(false)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-md w-full p-6 max-h-[90vh] overflow-y-auto">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Welcome to Pietradair</h2>
          <p className="text-gray-600">Help us personalize your jewelry experience</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
              placeholder="Your name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
              placeholder="your@email.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">What interests you?</label>
            <div className="grid grid-cols-2 gap-2">
              {['Rings', 'Necklaces', 'Earrings', 'Bracelets', 'Gemstones', 'Custom Pieces'].map(interest => (
                <label key={interest} className="flex items-center">
                  <input
                    type="checkbox"
                    checked={formData.interests.includes(interest)}
                    onChange={() => handleInterestChange(interest)}
                    className="mr-2"
                  />
                  <span className="text-sm">{interest}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Budget Range</label>
            <select
              value={formData.budget}
              onChange={(e) => setFormData({...formData, budget: e.target.value})}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select budget</option>
              <option value="under-50">Under $50</option>
              <option value="50-100">$50 - $100</option>
              <option value="100-250">$100 - $250</option>
              <option value="250-500">$250 - $500</option>
              <option value="over-500">Over $500</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Shopping for</label>
            <select
              value={formData.occasion}
              onChange={(e) => setFormData({...formData, occasion: e.target.value})}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select occasion</option>
              <option value="myself">Myself</option>
              <option value="gift">Gift</option>
              <option value="special-occasion">Special Occasion</option>
              <option value="wedding">Wedding</option>
              <option value="anniversary">Anniversary</option>
            </select>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Get Personalized Recommendations
            </button>
            <button
              type="button"
              onClick={handleSkip}
              className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
            >
              Skip
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
