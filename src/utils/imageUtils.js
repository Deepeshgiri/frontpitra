import { API_CONFIG } from '../config/api'

export const getImageUrl = (imagePath) => {
  if (!imagePath) return null
  if (imagePath.startsWith('http')) return imagePath
  
  // Remove /v1/ prefix from imagePath since STATIC_URL already contains /v1
  if (imagePath.startsWith('/v1/')) {
    imagePath = imagePath.substring(3) // Remove '/v1'
  }
  
  return `${API_CONFIG.STATIC_URL}${imagePath.startsWith('/') ? imagePath : '/' + imagePath}`
}
