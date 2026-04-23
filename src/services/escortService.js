// src/services/escortService.js
import { adminApi, publicApi } from './api'  // Import both explicitly

const escortService = {
  // Get all activated escorts (USES publicApi)
  async getActivatedEscorts() {
    try {
      const response = await publicApi.get('/escorts/activated')
      return response.data
    } catch (error) {
      console.error('Error fetching escorts:', error)
      throw error
    }
  },

  // Get single escort by ID (USES publicApi)
  async getEscortById(id) {
    try {
      const response = await publicApi.get(`/escorts/${id}`)
      return response.data
    } catch (error) {
      console.error(`Error fetching escort ${id}:`, error)
      throw error
    }
  },

  // Helper to get profile image
  getProfileImage(escortData) {
    if (escortData.escort?.profileImage) {
      return escortData.escort.profileImage
    }
    
    const profileImage = escortData.images?.find(img => img.isProfile)
    if (profileImage) {
      return profileImage.imageUrl
    }
    
    if (escortData.images?.length > 0) {
      return escortData.images[0].imageUrl
    }
    
    return '/placeholder.jpg'
  },

  // Get all images for an escort
  getImages(escortData) {
    return escortData?.images || escortData?.Images || []
  },

  // Format languages array
  formatLanguages(languages) {
    if (!languages) return []
    if (typeof languages === 'string') {
      try {
        return JSON.parse(languages)
      } catch {
        return languages.split(',').map(l => l.trim())
      }
    }
    return Array.isArray(languages) ? languages : []
  },

  // Format services array
  formatServices(services) {
    if (!services) return []
    if (typeof services === 'string') {
      try {
        return JSON.parse(services)
      } catch {
        return services.split(',').map(s => s.trim())
      }
    }
    return Array.isArray(services) ? services : []
  },

  // ============================================
  // STATISTICS TRACKING - Using publicApi
  // ============================================
  
  // Track profile view
  async trackProfileView(escortId, visitorId) {
    try {
      const response = await publicApi.post(`/escorts/${escortId}/track-view`, {
        userId: visitorId
      })
      console.log('✅ Profile view tracked:', escortId)
      return response.data
    } catch (error) {
      console.error('❌ Failed to track profile view:', error)
      throw error
    }
  },
  
  // Track contact click
  async trackContactClick(escortId) {
    try {
      const response = await publicApi.post(`/escorts/${escortId}/track-contact`, {})
      console.log('✅ Contact click tracked:', escortId)
      return response.data
    } catch (error) {
      console.error('❌ Failed to track contact click:', error)
      throw error
    }
  },
  
  // Track image view
  async trackImageView(escortId) {
    try {
      const response = await publicApi.post(`/escorts/${escortId}/track-image`, {})
      console.log('✅ Image view tracked:', escortId)
      return response.data
    } catch (error) {
      console.error('❌ Failed to track image view:', error)
      throw error
    }
  },
  
  // Track time spent
  async trackTimeSpent(escortId, duration) {
    try {
      const response = await publicApi.post(`/escorts/${escortId}/track-time`, {
        duration: duration
      })
      console.log('✅ Time spent tracked:', escortId, duration + 's')
      return response.data
    } catch (error) {
      console.error('❌ Failed to track time spent:', error)
      throw error
    }
  },
  
  // Track share
  async trackShare(escortId) {
    try {
      const response = await publicApi.post(`/escorts/${escortId}/track-share`, {})
      console.log('✅ Share tracked:', escortId)
      return response.data
    } catch (error) {
      console.error('❌ Failed to track share:', error)
      throw error
    }
  },
  
  // Track favorite
  async trackFavorite(escortId) {
    try {
      const response = await publicApi.post(`/escorts/${escortId}/track-favorite`, {})
      console.log('✅ Favorite tracked:', escortId)
      return response.data
    } catch (error) {
      console.error('❌ Failed to track favorite:', error)
      throw error
    }
  }
}

export default escortService