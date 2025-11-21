import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import api from '../api/axios'

export default function Footer() {
  const [socialMedia, setSocialMedia] = useState([])

  useEffect(() => {
    api.get('/social')
      .then(r => setSocialMedia(r.data || []))
      .catch(() => {})
  }, [])

  const footerSections = [
    {
      title: 'Company',
      links: [
        { text: 'About Us', url: '/about' },
        { text: 'Contact', url: '/contact' },
        { text: 'Careers', url: '/careers' }
      ]
    },
    {
      title: 'Support',
      links: [
        { text: 'Help Center', url: '/help' },
        { text: 'Shipping & Returns', url: '/shipping' },
        { text: 'Size Guide', url: '/size-guide' }
      ]
    },
    {
      title: 'Legal',
      links: [
        { text: 'Terms & Conditions', url: '/terms' },
        { text: 'Privacy Policy', url: '/privacy' },
        { text: 'Cookie Policy', url: '/cookies' }
      ]
    },
    {
      title: 'Contact Us',
      content: 'Questions? We\'re here to help!',
      links: [
        { text: 'support@pietradair.com', url: 'mailto:support@pietradair.com' },
        { text: '+1 (555) 123-4567', url: 'tel:+15551234567' }
      ]
    }
  ]

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto py-8 sm:py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {footerSections.map((section, index) => (
            <div key={index} className="text-center sm:text-left">
              <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">{section.title}</h3>
              {section.content && (
                <p className="text-gray-300 mb-3 sm:mb-4 text-sm sm:text-base">{section.content}</p>
              )}
              {section.links && (
                <ul className="space-y-1 sm:space-y-2">
                  {section.links.map((link, idx) => (
                    <li key={idx}>
                      <Link 
                        to={link.url} 
                        className="text-gray-300 hover:text-white transition-colors text-sm sm:text-base block py-1"
                      >
                        {link.text}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
          
          {/* Social Media Section */}
          <div className="text-center sm:text-left">
            <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Follow Us</h3>
            <div className="flex justify-center sm:justify-start space-x-3 sm:space-x-4">
              {socialMedia.length > 0 ? (
                socialMedia.map(social => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-300 hover:text-white transition-colors text-xl sm:text-2xl p-2 hover:bg-gray-800 rounded-full"
                    title={social.platform}
                  >
                    {social.icon}
                  </a>
                ))
              ) : (
                <div className="flex space-x-3 sm:space-x-4">
                  <a href="#" className="text-gray-300 hover:text-white transition-colors text-xl sm:text-2xl p-2 hover:bg-gray-800 rounded-full" title="Facebook">
                    📘
                  </a>
                  <a href="#" className="text-gray-300 hover:text-white transition-colors text-xl sm:text-2xl p-2 hover:bg-gray-800 rounded-full" title="Instagram">
                    📷
                  </a>
                  <a href="#" className="text-gray-300 hover:text-white transition-colors text-xl sm:text-2xl p-2 hover:bg-gray-800 rounded-full" title="Twitter">
                    🐦
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
        
        {/* Newsletter Section */}
        <div className="border-t border-gray-800 mt-8 sm:mt-12 pt-6 sm:pt-8">
          <div className="text-center max-w-md mx-auto">
            <h3 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Stay Updated</h3>
            <p className="text-gray-300 mb-4 text-sm sm:text-base">Get the latest updates on new collections and exclusive offers</p>
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 px-3 sm:px-4 py-2 sm:py-3 bg-gray-800 border border-gray-700 rounded-lg focus:ring-2 focus:ring-gold focus:border-gold text-white placeholder-gray-400 text-sm sm:text-base"
              />
              <button className="btn-nature px-4 sm:px-6 py-2 sm:py-3 text-sm sm:text-base">
                Subscribe
              </button>
            </div>
          </div>
        </div>
        
        {/* Copyright */}
        <div className="border-t border-gray-800 mt-6 sm:mt-8 pt-6 sm:pt-8 text-center">
          <p className="text-gray-400 text-xs sm:text-sm">
            &copy; 2025 {import.meta.env.VITE_APP_NAME || 'Pietradair'}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
