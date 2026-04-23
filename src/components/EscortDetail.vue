<template>
  <div class="escort-detail-page">
    <div class="container">
      <button @click="router.back()" class="back-button">
        ← Back to Escorts
      </button>

      <div v-if="loading" class="loading-container">
        <div class="spinner"></div>
        <p>Loading companion profile...</p>
      </div>

      <div v-else-if="error" class="error-container">
        <div class="error-icon">⚠️</div>
        <h2>Unable to Load Profile</h2>
        <p>{{ error }}</p>
        <button @click="loadEscort" class="retry-button">Try Again</button>
      </div>

      <div v-else-if="escortData" class="detail-grid">
        <!-- Left Column - Gallery -->
        <div class="gallery-column">
          <div class="main-image">
            <img 
              :src="currentImage" 
              :alt="escortData.escort.stageName"
              @error="handleMainImageError"
              @click="trackImageView"
            />
          </div>
          
          <div v-if="images.length > 1" class="thumbnail-list">
            <div 
              v-for="(image, index) in images" 
              :key="index"
              class="thumbnail"
              :class="{ active: currentImage === image.imageUrl }"
              @click="handleImageChange(image.imageUrl)"
            >
              <img :src="image.imageUrl" :alt="'Image ' + (index + 1)" />
            </div>
          </div>
        </div>

        <!-- Right Column - Info -->
        <div class="info-column">
          <div class="profile-header">
            <h1 class="name">{{ escortData.escort.stageName }}, <span class="age">{{ escortData.escort.age }}</span></h1>
            <div class="badges">
              <span v-if="escortData.escort.featured" class="badge featured">⭐ Featured</span>
              <span v-if="escortData.escort.verified" class="badge verified">✓ Verified</span>
            </div>
          </div>

          <div class="location-info">
            📍 {{ escortData.escort.location }}
            <span v-if="escortData.escort.nationality" class="nationality">
              • {{ escortData.escort.nationality }}
            </span>
          </div>

          <div class="rating-section" v-if="escortData.escort.rating > 0">
            <div class="stars">
              <span v-for="i in 5" :key="i" class="star" :class="{ filled: i <= Math.floor(escortData.escort.rating) }">
                ★
              </span>
            </div>
            <span class="rating-value">{{ escortData.escort.rating.toFixed(1) }}</span>
          </div>

          <!-- Contact Information Card - Make phone number clickable -->
          <div class="contact-info-card">
            <h3>📞 Contact Information</h3>
            <div class="contact-details">
              <div class="contact-row">
                <span class="contact-label">Phone Number:</span>
                <span class="contact-value phone-number" @click="handlePhoneClick" style="cursor: pointer;">
                  {{ formattedPhoneNumber }}
                </span>
              </div>
              <div class="contact-row" v-if="escortData.escort.email">
                <span class="contact-label">Email:</span>
                <span class="contact-value">{{ escortData.escort.email }}</span>
              </div>
              <div class="contact-note-text">
                <span class="note-icon">🔒</span>
                For booking inquiries, please call or text. Your privacy is guaranteed.
              </div>
            </div>
          </div>

          <!-- Add Contact Button for tracking -->
          <button @click="handleContactClick" class="contact-button">
            📞 Contact Me
          </button>

          <!-- Price Card -->
          <div class="price-card">
            <div class="price-item">
              <div class="price-label">Hourly Rate</div>
              <div class="price-value">${{ formatPrice(escortData.escort.pricePerHour) }}</div>
            </div>
            <div v-if="escortData.escort.incallRate" class="price-item">
              <div class="price-label">Incall</div>
              <div class="price-value">${{ formatPrice(escortData.escort.incallRate) }}</div>
            </div>
            <div v-if="escortData.escort.outcallRate" class="price-item">
              <div class="price-label">Outcall</div>
              <div class="price-value">${{ formatPrice(escortData.escort.outcallRate) }}</div>
            </div>
          </div>

          <!-- Travel Information -->
          <div class="travel-info" v-if="escortData.escort.travelRadius || escortData.escort.travelFee">
            <h3>✈️ Travel Information</h3>
            <div class="travel-details">
              <div v-if="escortData.escort.travelRadius" class="travel-item">
                <span class="travel-label">Travel Radius:</span>
                <span class="travel-value">{{ escortData.escort.travelRadius }} km</span>
              </div>
              <div v-if="escortData.escort.travelFee" class="travel-item">
                <span class="travel-label">Travel Fee:</span>
                <span class="travel-value">${{ formatPrice(escortData.escort.travelFee) }}</span>
              </div>
            </div>
          </div>

          <!-- Bio -->
          <div class="bio-section">
            <h3>About Me</h3>
            <p>{{ escortData.escort.bio || 'No bio provided.' }}</p>
          </div>

          <!-- Physical Attributes -->
          <div class="attributes-section">
            <h3>Physical Attributes</h3>
            <div class="attributes-grid">
              <div v-if="escortData.escort.height" class="attribute">
                <span class="attribute-label">Height</span>
                <span class="attribute-value">{{ escortData.escort.height }} cm</span>
              </div>
              <div v-if="escortData.escort.weight" class="attribute">
                <span class="attribute-label">Weight</span>
                <span class="attribute-value">{{ escortData.escort.weight }} kg</span>
              </div>
              <div v-if="escortData.escort.measurements" class="attribute">
                <span class="attribute-label">Measurements</span>
                <span class="attribute-value">{{ escortData.escort.measurements }}</span>
              </div>
              <div v-if="escortData.escort.bust" class="attribute">
                <span class="attribute-label">Bust</span>
                <span class="attribute-value">{{ escortData.escort.bust }}"</span>
              </div>
              <div v-if="escortData.escort.waist" class="attribute">
                <span class="attribute-label">Waist</span>
                <span class="attribute-value">{{ escortData.escort.waist }}"</span>
              </div>
              <div v-if="escortData.escort.hips" class="attribute">
                <span class="attribute-label">Hips</span>
                <span class="attribute-value">{{ escortData.escort.hips }}"</span>
              </div>
              <div v-if="escortData.escort.hairColor" class="attribute">
                <span class="attribute-label">Hair</span>
                <span class="attribute-value">{{ escortData.escort.hairColor }}</span>
              </div>
              <div v-if="escortData.escort.eyeColor" class="attribute">
                <span class="attribute-label">Eyes</span>
                <span class="attribute-value">{{ escortData.escort.eyeColor }}</span>
              </div>
              <div v-if="escortData.escort.bodyType" class="attribute">
                <span class="attribute-label">Body Type</span>
                <span class="attribute-value">{{ escortData.escort.bodyType }}</span>
              </div>
              <div v-if="escortData.escort.ethnicity" class="attribute">
                <span class="attribute-label">Ethnicity</span>
                <span class="attribute-value">{{ escortData.escort.ethnicity }}</span>
              </div>
            </div>
          </div>

          <!-- Languages -->
          <div v-if="formattedLanguages.length" class="languages-section">
            <h3>Languages</h3>
            <div class="language-tags">
              <span v-for="lang in formattedLanguages" :key="lang" class="language-tag">
                {{ lang }}
              </span>
            </div>
          </div>

          <!-- Services -->
          <div v-if="formattedServices.length" class="services-section">
            <h3>Services Offered</h3>
            <div class="service-tags">
              <span v-for="service in formattedServices" :key="service" class="service-tag">
                {{ service }}
              </span>
            </div>
          </div>

          <!-- Availability -->
          <div v-if="escortData.escort.availabilityTimes" class="availability-section">
            <h3>Availability</h3>
            <p class="availability-text">{{ escortData.escort.availabilityTimes }}</p>
          </div>

          <!-- Lifestyle -->
          <div class="lifestyle-section">
            <h3>Lifestyle</h3>
            <div class="lifestyle-grid">
              <div class="lifestyle-item">
                <span class="lifestyle-label">🚬 Smoking</span>
                <span :class="['lifestyle-value', escortData.escort.smoking ? 'yes' : 'no']">
                  {{ escortData.escort.smoking ? 'Yes' : 'No' }}
                </span>
              </div>
              <div class="lifestyle-item">
                <span class="lifestyle-label">🍷 Drinking</span>
                <span :class="['lifestyle-value', escortData.escort.drinking ? 'yes' : 'no']">
                  {{ escortData.escort.drinking ? 'Yes' : 'No' }}
                </span>
              </div>
              <div class="lifestyle-item">
                <span class="lifestyle-label">🎨 Tattoos</span>
                <span :class="['lifestyle-value', escortData.escort.tattoos ? 'yes' : 'no']">
                  {{ escortData.escort.tattoos ? 'Yes' : 'No' }}
                </span>
              </div>
              <div class="lifestyle-item">
                <span class="lifestyle-label">💍 Piercings</span>
                <span :class="['lifestyle-value', escortData.escort.piercings ? 'yes' : 'no']">
                  {{ escortData.escort.piercings ? 'Yes' : 'No' }}
                </span>
              </div>
            </div>
          </div>

          <!-- Additional Info Section -->
          <div class="additional-info" v-if="escortData.escort.createdAt">
            <h3>ℹ️ Additional Information</h3>
            <div class="info-grid">
              <div class="info-item">
                <span class="info-label">Member Since:</span>
                <span class="info-value">{{ formatDate(escortData.escort.createdAt) }}</span>
              </div>
              <div class="info-item" v-if="escortData.escort.verificationStatus">
                <span class="info-label">Verification Status:</span>
                <span class="info-value verified-status">{{ escortData.escort.verificationStatus }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import escortService from '@/services/escortService'

const route = useRoute()
const router = useRouter()
const loading = ref(false)
const error = ref(null)
const escortData = ref(null)
const currentImage = ref('')

// Statistics tracking variables
let pageLoadTime = null
let intervalId = null

// Track profile view
const trackProfileView = async () => {
  try {
    // Get or generate a unique visitor ID
    let visitorId = localStorage.getItem('visitor_id')
    if (!visitorId) {
      visitorId = crypto.randomUUID()
      localStorage.setItem('visitor_id', visitorId)
    }
    
    await escortService.trackProfileView(route.params.id, visitorId)
    console.log('✅ Profile view tracked')
  } catch (err) {
    console.error('Failed to track view:', err)
  }
}

// Track contact click
const trackContactClick = async () => {
  try {
    await escortService.trackContactClick(route.params.id)
    console.log('✅ Contact click tracked')
  } catch (err) {
    console.error('Failed to track contact click:', err)
  }
}

// Track image view
const trackImageView = async () => {
  try {
    await escortService.trackImageView(route.params.id)
    console.log('✅ Image view tracked')
  } catch (err) {
    console.error('Failed to track image view:', err)
  }
}

// Track time spent
const trackTimeSpent = async (duration) => {
  try {
    await escortService.trackTimeSpent(route.params.id, duration)
    console.log('✅ Time spent tracked:', duration, 'seconds')
  } catch (err) {
    console.error('Failed to track time spent:', err)
  }
}

// Start tracking duration
const startTrackingDuration = () => {
  pageLoadTime = Date.now()
  
  // Track every 30 seconds
  intervalId = setInterval(() => {
    if (pageLoadTime) {
      const duration = Math.floor((Date.now() - pageLoadTime) / 1000)
      if (duration >= 30) {
        trackTimeSpent(duration)
      }
    }
  }, 30000)
}

// Stop tracking duration
const stopTrackingDuration = () => {
  if (intervalId) {
    clearInterval(intervalId)
    intervalId = null
  }
  
  // Track final duration if more than 5 seconds
  if (pageLoadTime) {
    const duration = Math.floor((Date.now() - pageLoadTime) / 1000)
    if (duration > 5) {
      trackTimeSpent(duration)
    }
    pageLoadTime = null
  }
}

// Handle phone click
const handlePhoneClick = () => {
  trackContactClick()
  // Handle the actual phone call
  const phoneNumber = escortData.value?.escort?.phoneNumber
  if (phoneNumber) {
    window.location.href = `tel:${phoneNumber}`
  }
}

// Handle contact button click
const handleContactClick = () => {
  trackContactClick()
  // You can add additional contact logic here (show modal, etc.)
  alert(`Contact ${escortData.value?.escort?.stageName} at ${escortData.value?.escort?.phoneNumber}`)
}

// Handle image change
const handleImageChange = (imageUrl) => {
  currentImage.value = imageUrl
  trackImageView()
}

// Load escort data
const loadEscort = async () => {
  loading.value = true
  error.value = null
  
  try {
    const data = await escortService.getEscortById(route.params.id)
    escortData.value = data
    currentImage.value = escortService.getProfileImage(data)
    
    // Track view after loading
    await trackProfileView()
  } catch (err) {
    console.error('Failed to load escort:', err)
    error.value = err.response?.data?.message || 'Failed to load companion profile'
  } finally {
    loading.value = false
  }
}

// Computed properties
const images = computed(() => escortService.getImages(escortData.value))
const formattedLanguages = computed(() => escortService.formatLanguages(escortData.value?.escort?.languages))
const formattedServices = computed(() => escortService.formatServices(escortData.value?.escort?.services))

const formattedPhoneNumber = computed(() => {
  const phone = escortData.value?.escort?.phoneNumber
  if (!phone) return 'Contact us for phone number'
  return phone
})

// Helper methods
const formatPrice = (price) => {
  if (!price) return '0'
  return Number(price).toLocaleString()
}

const formatDate = (dateString) => {
  if (!dateString) return 'N/A'
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long' })
}

const handleMainImageError = () => {
  if (images.value.length > 0) {
    currentImage.value = images.value[0].imageUrl
  }
}

// Lifecycle hooks
onMounted(() => {
  if (route.params.id) {
    loadEscort()
    startTrackingDuration()
  }
})

onUnmounted(() => {
  stopTrackingDuration()
})
</script>

<style scoped>
.escort-detail-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #f9fafb 100%);
  padding: 2rem 0;
}

.container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 2rem;
}

.back-button {
  background: white;
  border: 1px solid #e5e7eb;
  color: #6b7280;
  font-size: 1rem;
  cursor: pointer;
  padding: 0.75rem 1.5rem;
  margin-bottom: 2rem;
  border-radius: 12px;
  transition: all 0.2s;
  font-weight: 500;
}

.back-button:hover {
  background: #d4af37;
  border-color: #d4af37;
  color: white;
  transform: translateX(-4px);
}

.detail-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
}

/* Gallery Column */
.gallery-column {
  position: sticky;
  top: 2rem;
}

.main-image {
  background: white;
  border-radius: 24px;
  overflow: hidden;
  box-shadow: 0 20px 40px rgba(0,0,0,0.1);
  margin-bottom: 1rem;
  cursor: pointer;
}

.main-image img {
  width: 100%;
  height: auto;
  display: block;
}

.thumbnail-list {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0.75rem;
}

.thumbnail {
  background: white;
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
  opacity: 0.6;
  transition: all 0.2s;
  border: 2px solid transparent;
}

.thumbnail.active {
  opacity: 1;
  border-color: #d4af37;
  box-shadow: 0 4px 12px rgba(212,175,55,0.2);
}

.thumbnail:hover {
  opacity: 1;
  transform: translateY(-2px);
}

.thumbnail img {
  width: 100%;
  height: 80px;
  object-fit: cover;
}

/* Info Column */
.info-column {
  background: white;
  border-radius: 24px;
  padding: 2rem;
  box-shadow: 0 20px 40px rgba(0,0,0,0.08);
}

.profile-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1rem;
  flex-wrap: wrap;
  gap: 1rem;
}

.name {
  font-size: 2rem;
  margin: 0;
  color: #1f2937;
}

.name .age {
  font-weight: 400;
  color: #6b7280;
}

.badges {
  display: flex;
  gap: 0.5rem;
}

.badge {
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 600;
}

.badge.featured {
  background: linear-gradient(135deg, #d4af37, #f1c40f);
  color: #000;
}

.badge.verified {
  background: #d1fae5;
  color: #065f46;
}

.location-info {
  color: #6b7280;
  margin-bottom: 1rem;
  font-size: 0.95rem;
}

.rating-section {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
}

.stars {
  display: flex;
  gap: 2px;
}

.star {
  color: #e5e7eb;
  font-size: 1rem;
}

.star.filled {
  color: #fbbf24;
}

.rating-value {
  font-weight: 600;
  color: #1f2937;
}

/* Contact Info Card */
.contact-info-card {
  background: linear-gradient(135deg, #fef3c7 0%, #fde68a 100%);
  border-radius: 16px;
  padding: 1.5rem;
  margin-bottom: 1.5rem;
}

.contact-info-card h3 {
  margin: 0 0 1rem 0;
  color: #92400e;
  font-size: 1.1rem;
}

.contact-details {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.contact-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.contact-label {
  font-weight: 600;
  color: #92400e;
  font-size: 0.85rem;
}

.contact-value {
  font-size: 1.1rem;
  font-weight: 500;
  color: #1f2937;
}

.phone-number {
  font-size: 1.3rem;
  font-weight: 700;
  color: #059669;
  letter-spacing: 0.5px;
  cursor: pointer;
  transition: color 0.2s;
}

.phone-number:hover {
  color: #d4af37;
  text-decoration: underline;
}

.contact-note-text {
  margin-top: 0.75rem;
  padding-top: 0.75rem;
  border-top: 1px solid rgba(146, 64, 14, 0.2);
  font-size: 0.7rem;
  color: #92400e;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.note-icon {
  font-size: 0.8rem;
}

/* Contact Button */
.contact-button {
  width: 100%;
  background: linear-gradient(135deg, #d4af37, #f1c40f);
  border: none;
  padding: 1rem;
  border-radius: 12px;
  font-size: 1.1rem;
  font-weight: 600;
  color: #000;
  cursor: pointer;
  margin-bottom: 1.5rem;
  transition: transform 0.2s;
}

.contact-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(212, 175, 55, 0.3);
}

/* Price Card */
.price-card {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  background: #f9fafb;
  border-radius: 16px;
  padding: 1.5rem;
  margin-bottom: 1.5rem;
}

.price-item {
  text-align: center;
}

.price-label {
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: #6b7280;
  margin-bottom: 0.25rem;
}

.price-value {
  font-size: 1.5rem;
  font-weight: 800;
  color: #059669;
}

/* Travel Info */
.travel-info {
  background: #f0fdf4;
  border-radius: 16px;
  padding: 1rem 1.5rem;
  margin-bottom: 1.5rem;
}

.travel-info h3 {
  margin: 0 0 0.75rem 0;
  color: #065f46;
  font-size: 1rem;
}

.travel-details {
  display: flex;
  gap: 1.5rem;
  flex-wrap: wrap;
}

.travel-item {
  display: flex;
  gap: 0.5rem;
  align-items: baseline;
}

.travel-label {
  font-size: 0.8rem;
  color: #065f46;
  font-weight: 500;
}

.travel-value {
  font-weight: 600;
  color: #1f2937;
}

/* Sections */
h3 {
  font-size: 1.1rem;
  color: #1f2937;
  margin: 1.5rem 0 1rem;
}

.attributes-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
}

.attribute {
  display: flex;
  flex-direction: column;
}

.attribute-label {
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: #6b7280;
}

.attribute-value {
  font-weight: 600;
  color: #1f2937;
}

.language-tags,
.service-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.language-tag,
.service-tag {
  padding: 0.35rem 1rem;
  border-radius: 20px;
  font-size: 0.8rem;
  font-weight: 500;
}

.language-tag {
  background: #dbeafe;
  color: #1e40af;
}

.service-tag {
  background: #f3e8ff;
  color: #6b21a5;
}

.availability-text {
  background: #f3f4f6;
  padding: 1rem;
  border-radius: 12px;
  color: #4b5563;
  font-size: 0.9rem;
}

.lifestyle-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.75rem;
}

.lifestyle-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 1rem;
  background: #f9fafb;
  border-radius: 12px;
}

.lifestyle-label {
  font-size: 0.85rem;
  color: #6b7280;
}

.lifestyle-value {
  font-weight: 600;
  padding: 0.2rem 0.6rem;
  border-radius: 20px;
  font-size: 0.8rem;
}

.lifestyle-value.yes {
  background: #d1fae5;
  color: #059669;
}

.lifestyle-value.no {
  background: #fee2e2;
  color: #dc2626;
}

/* Additional Info */
.additional-info {
  margin-top: 1.5rem;
  padding-top: 1rem;
  border-top: 1px solid #e5e7eb;
}

.info-grid {
  display: flex;
  gap: 1.5rem;
  flex-wrap: wrap;
}

.info-item {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.info-label {
  font-size: 0.7rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: #6b7280;
}

.info-value {
  font-size: 0.85rem;
  font-weight: 500;
  color: #1f2937;
}

.verified-status {
  color: #059669;
  text-transform: capitalize;
}

/* Loading & Error */
.loading-container,
.error-container {
  text-align: center;
  padding: 4rem;
  background: white;
  border-radius: 24px;
  box-shadow: 0 20px 40px rgba(0,0,0,0.08);
}

.spinner {
  width: 50px;
  height: 50px;
  border: 3px solid #f3f4f6;
  border-top-color: #d4af37;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto 1rem;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.error-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.retry-button {
  margin-top: 1rem;
  padding: 0.75rem 1.5rem;
  background: #d4af37;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
}

/* Responsive */
@media (max-width: 968px) {
  .detail-grid {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
  
  .gallery-column {
    position: static;
  }
  
  .container {
    padding: 0 1rem;
  }
  
  .name {
    font-size: 1.5rem;
  }
  
  .price-card {
    grid-template-columns: 1fr;
  }
  
  .attributes-grid {
    grid-template-columns: 1fr;
  }
  
  .lifestyle-grid {
    grid-template-columns: 1fr;
  }
  
  .contact-row {
    flex-direction: column;
    align-items: flex-start;
  }
  
  .phone-number {
    font-size: 1.1rem;
  }
}
</style>