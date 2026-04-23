<template>
  <div class="escorts-list">
    <!-- Filters Bar -->
    <div class="filters-bar">
      <div class="filters-wrapper">
        <div class="filter-group">
          <label>Location</label>
          <select v-model="filters.city" class="filter-select">
            <option value="">All Cities</option>
            <option v-for="city in uniqueCities" :key="city" :value="city">
              {{ city }}
            </option>
          </select>
        </div>

        <div class="filter-group">
          <label>Sort By</label>
          <select v-model="filters.sortBy" class="filter-select">
            <option value="featured">⭐ Featured</option>
            <option value="rating">★ Highest Rated</option>
            <option value="newest">🆕 Newest First</option>
          </select>
        </div>

        <div class="filter-group search-group">
          <label>Search</label>
          <div class="search-wrapper">
            <span class="search-icon">🔍</span>
            <input 
              v-model="filters.search" 
              type="text" 
              placeholder="Search by name, location, or phone..."
              class="search-input"
            />
          </div>
        </div>
      </div>

      <!-- Results Count -->
      <div class="results-count">
        Showing <strong>{{ filteredEscorts.length }}</strong> of {{ escorts.length }} companions
      </div>
    </div>

    <!-- Loading State -->
    <div v-if="loading" class="loading-state">
      <div class="spinner"></div>
      <p>Loading companions...</p>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="error-state">
      <div class="error-icon">⚠️</div>
      <h3>Unable to Load Companions</h3>
      <p>{{ error }}</p>
      <button @click="loadEscorts" class="retry-btn">Try Again</button>
    </div>

    <!-- Empty State -->
    <div v-else-if="filteredEscorts.length === 0" class="empty-state">
      <div class="empty-icon">👥</div>
      <h3>No Companions Found</h3>
      <p>Try adjusting your filters or search criteria</p>
      <button @click="resetFilters" class="reset-btn">Reset Filters</button>
    </div>

    <!-- Escorts Grid -->
    <div v-else class="escorts-grid">
      <div 
        v-for="escortItem in filteredEscorts" 
        :key="escortItem.escort.id" 
        class="escort-card"
      >
        <div class="card-badges">
          <span v-if="escortItem.escort.featured" class="badge featured">
            ⭐ Featured
          </span>
          <span v-if="escortItem.escort.verified" class="badge verified">
            ✓ Verified
          </span>
        </div>

        <div class="card-image" @click="viewEscort(escortItem.escort.id)">
          <img 
            :src="getProfileImage(escortItem)" 
            :alt="escortItem.escort.stageName"
            @error="handleImageError"
            loading="lazy"
          />
          <div v-if="escortItem.images?.length" class="image-count">
            📷 {{ escortItem.images.length }}
          </div>
        </div>

        <div class="card-content">
          <div class="card-header" @click="viewEscort(escortItem.escort.id)">
            <h3 class="name">{{ escortItem.escort.stageName }}</h3>
            <span class="age">{{ escortItem.escort.age }} yrs</span>
          </div>

          <div class="location" @click="viewEscort(escortItem.escort.id)">
            📍 {{ escortItem.escort.location }}
          </div>

          <!-- Phone Number Section - Clickable to call -->
          <div class="phone-section" v-if="escortItem.escort.phoneNumber">
            <div class="phone-label">📞 Call or WhatsApp</div>
            <a :href="`tel:${escortItem.escort.phoneNumber}`" class="phone-number">
              {{ formatPhoneNumber(escortItem.escort.phoneNumber) }}
            </a>
            <div class="phone-note">Click to call • Available 24/7</div>
          </div>
          <div class="phone-section no-phone" v-else>
            <div class="phone-label">📞 Contact</div>
            <div class="phone-number placeholder">Call agency for details</div>
          </div>

          <div class="rating" v-if="escortItem.escort.rating > 0" @click="viewEscort(escortItem.escort.id)">
            <div class="stars">
              <span v-for="i in 5" :key="i" class="star" :class="{ filled: i <= Math.floor(escortItem.escort.rating) }">
                ★
              </span>
            </div>
            <span class="rating-value">{{ escortItem.escort.rating.toFixed(1) }}</span>
          </div>

          <div class="tags" @click="viewEscort(escortItem.escort.id)">
            <span v-if="escortItem.escort.bodyType" class="tag">{{ escortItem.escort.bodyType }}</span>
            <span v-if="escortItem.escort.ethnicity" class="tag">{{ escortItem.escort.ethnicity }}</span>
            <span v-if="escortItem.escort.height" class="tag">{{ escortItem.escort.height }}cm</span>
          </div>
        </div>

        <div class="card-footer">
          <button class="view-btn" @click="viewEscort(escortItem.escort.id)">
            View Full Profile →
          </button>
          <button v-if="escortItem.escort.phoneNumber" class="call-btn" @click="makeCall(escortItem.escort.phoneNumber)">
            📞 Call Now
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import escortService from '@/services/escortService'

const router = useRouter()
const escorts = ref([])
const loading = ref(false)
const error = ref(null)

const filters = reactive({
  city: '',
  sortBy: 'featured',
  search: ''
})

// Load escorts
const loadEscorts = async () => {
  loading.value = true
  error.value = null
  
  try {
    const data = await escortService.getActivatedEscorts()
    escorts.value = data
    console.log('Loaded escorts:', escorts.value)
  } catch (err) {
    console.error('Failed to load escorts:', err)
    error.value = 'Failed to load companions. Please try again.'
  } finally {
    loading.value = false
  }
}

// Get unique cities
const uniqueCities = computed(() => {
  const cities = escorts.value
    .map(e => e.escort?.location)
    .filter(Boolean)
    .filter((v, i, a) => a.indexOf(v) === i)
  return cities.sort()
})

// Filter and sort escorts
const filteredEscorts = computed(() => {
  let result = [...escorts.value]
  
  if (filters.city) {
    result = result.filter(e => e.escort.location === filters.city)
  }
  
  if (filters.search) {
    const searchLower = filters.search.toLowerCase()
    result = result.filter(e => 
      e.escort.stageName?.toLowerCase().includes(searchLower) ||
      e.escort.location?.toLowerCase().includes(searchLower) ||
      e.escort.phoneNumber?.toLowerCase().includes(searchLower)
    )
  }
  
  result.sort((a, b) => {
    switch (filters.sortBy) {
      case 'featured':
        return (b.escort.featured ? 1 : 0) - (a.escort.featured ? 1 : 0)
      case 'rating':
        return (b.escort.rating || 0) - (a.escort.rating || 0)
      case 'newest':
        return new Date(b.escort.createdAt) - new Date(a.escort.createdAt)
      default:
        return 0
    }
  })
  
  return result
})

// Format phone number for display
const formatPhoneNumber = (phone) => {
  if (!phone) return 'No phone available'
  return phone
}

// Make call (mobile devices)
const makeCall = (phoneNumber) => {
  if (phoneNumber) {
    window.location.href = `tel:${phoneNumber}`
  }
}

const getProfileImage = (escortItem) => escortService.getProfileImage(escortItem)
const handleImageError = (event) => { event.target.src = '/placeholder.jpg' }
const viewEscort = (id) => { router.push(`/escort/${id}`) }
const resetFilters = () => {
  filters.city = ''
  filters.sortBy = 'featured'
  filters.search = ''
}

onMounted(() => {
  loadEscorts()
})
</script>

<style scoped>
.escorts-list {
  width: 100%;
}

/* Filters Bar */
.filters-bar {
  background: white;
  border-radius: 16px;
  padding: 1.5rem;
  margin-bottom: 2rem;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
}

.filters-wrapper {
  display: flex;
  gap: 1.5rem;
  flex-wrap: wrap;
  margin-bottom: 1rem;
}

.filter-group {
  flex: 1;
  min-width: 180px;
}

.filter-group label {
  display: block;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: #6b7280;
  margin-bottom: 0.5rem;
}

.filter-select {
  width: 100%;
  padding: 0.75rem 1rem;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  font-size: 0.9rem;
  background: white;
  cursor: pointer;
  transition: all 0.2s;
}

.filter-select:hover,
.filter-select:focus {
  border-color: #d4af37;
  outline: none;
  box-shadow: 0 0 0 3px rgba(212,175,55,0.1);
}

.search-group {
  flex: 2;
}

.search-wrapper {
  position: relative;
}

.search-icon {
  position: absolute;
  left: 1rem;
  top: 50%;
  transform: translateY(-50%);
  font-size: 1rem;
}

.search-input {
  width: 100%;
  padding: 0.75rem 1rem 0.75rem 2.5rem;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
  font-size: 0.9rem;
  transition: all 0.2s;
}

.search-input:focus {
  outline: none;
  border-color: #d4af37;
  box-shadow: 0 0 0 3px rgba(212,175,55,0.1);
}

.results-count {
  text-align: right;
  font-size: 0.85rem;
  color: #6b7280;
  padding-top: 0.75rem;
  border-top: 1px solid #e5e7eb;
}

/* Grid Layout */
.escorts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 2rem;
}

/* Card Styles */
.escort-card {
  background: white;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0,0,0,0.08);
  transition: all 0.3s ease;
  position: relative;
}

.escort-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 40px rgba(0,0,0,0.12);
}

.card-badges {
  position: absolute;
  top: 1rem;
  left: 1rem;
  z-index: 2;
  display: flex;
  gap: 0.5rem;
}

.badge {
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.7rem;
  font-weight: 600;
  backdrop-filter: blur(10px);
}

.badge.featured {
  background: linear-gradient(135deg, #d4af37, #f1c40f);
  color: #000;
}

.badge.verified {
  background: rgba(5, 150, 105, 0.9);
  color: white;
}

.card-image {
  position: relative;
  height: 320px;
  overflow: hidden;
  background: #f3f4f6;
  cursor: pointer;
}

.card-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.escort-card:hover .card-image img {
  transform: scale(1.05);
}

.image-count {
  position: absolute;
  bottom: 1rem;
  right: 1rem;
  background: rgba(0,0,0,0.7);
  backdrop-filter: blur(5px);
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.7rem;
  font-weight: 500;
}

.card-content {
  padding: 1.5rem;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 0.5rem;
  cursor: pointer;
}

.name {
  font-size: 1.25rem;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
}

.age {
  color: #6b7280;
  font-size: 0.85rem;
}

.location {
  color: #6b7280;
  font-size: 0.85rem;
  margin-bottom: 1rem;
  cursor: pointer;
}

/* Phone Section */
.phone-section {
  background: linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%);
  border-radius: 12px;
  padding: 0.75rem;
  margin-bottom: 1rem;
  text-align: center;
  border: 1px solid #bbf7d0;
}

.phone-label {
  font-size: 0.7rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: #065f46;
  margin-bottom: 0.25rem;
}

.phone-number {
  font-size: 1.1rem;
  font-weight: 700;
  color: #059669;
  text-decoration: none;
  display: inline-block;
  transition: all 0.2s;
}

.phone-number:hover {
  color: #047857;
  transform: scale(1.02);
}

.phone-number.placeholder {
  font-size: 0.85rem;
  color: #9ca3af;
  font-weight: 400;
}

.phone-note {
  font-size: 0.65rem;
  color: #6b7280;
  margin-top: 0.25rem;
}

.phone-section.no-phone {
  background: #f9fafb;
  border-color: #e5e7eb;
}

.phone-section.no-phone .phone-label {
  color: #6b7280;
}

/* Rating */
.rating {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.75rem;
  cursor: pointer;
}

.stars {
  display: flex;
  gap: 2px;
}

.star {
  color: #e5e7eb;
  font-size: 0.85rem;
}

.star.filled {
  color: #fbbf24;
}

.rating-value {
  color: #6b7280;
  font-size: 0.8rem;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  cursor: pointer;
}

.tag {
  background: #f3f4f6;
  color: #4b5563;
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.7rem;
  font-weight: 500;
}

/* Card Footer */
.card-footer {
  padding: 1rem 1.5rem 1.5rem;
  border-top: 1px solid #e5e7eb;
  display: flex;
  gap: 0.75rem;
}

.view-btn {
  flex: 2;
  background: linear-gradient(135deg, #d4af37, #f1c40f);
  border: none;
  padding: 0.75rem;
  border-radius: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
}

.view-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(212,175,55,0.3);
}

.call-btn {
  flex: 1;
  background: linear-gradient(135deg, #059669, #047857);
  color: white;
  border: none;
  padding: 0.75rem;
  border-radius: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
}

.call-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(5,150,105,0.3);
}

/* Loading, Error, Empty States */
.loading-state,
.error-state,
.empty-state {
  text-align: center;
  padding: 4rem;
  background: white;
  border-radius: 20px;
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

.error-icon,
.empty-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.retry-btn,
.reset-btn {
  margin-top: 1rem;
  padding: 0.75rem 1.5rem;
  background: #d4af37;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
}

/* Responsive */
@media (max-width: 768px) {
  .filters-wrapper {
    flex-direction: column;
  }
  
  .filter-group {
    min-width: 100%;
  }
  
  .escorts-grid {
    grid-template-columns: 1fr;
    gap: 1rem;
  }
  
  .card-image {
    height: 280px;
  }
  
  .card-footer {
    flex-direction: column;
  }
  
  .phone-number {
    font-size: 1rem;
  }
}
</style>