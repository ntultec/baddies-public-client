<template>
  <div class="home">
    <!-- Hero Section -->
    <section class="hero">
      <div class="hero-content">
        <h1 class="hero-title">
          Discover South Africa's<br />
          <span class="gradient-text">Finest Companions</span>
        </h1>
        <p class="hero-subtitle">
          Handpicked, verified, and ready to provide unforgettable experiences
        </p>
        <div class="hero-stats">
          <div class="stat">
            <span class="stat-number">{{ totalEscorts }}+</span>
            <span class="stat-label">Premium Escorts</span>
          </div>
          <div class="stat">
            <span class="stat-number">{{ uniqueCities.length }}</span>
            <span class="stat-label">Cities Nationwide</span>
          </div>
          <div class="stat">
            <span class="stat-number">24/7</span>
            <span class="stat-label">Booking Support</span>
          </div>
        </div>
        <button class="cta-btn" @click="goToEscortsPage">
          Browse Escorts <span class="arrow">→</span>
        </button>
      </div>
    </section>

    <!-- Featured Escorts Section -->
    <section class="featured-section" v-if="featuredEscorts.length > 0">
      <div class="container">
        <div class="section-header">
          <h2>⭐ Featured Escorts</h2>
          <p>Our most sought-after companions this month</p>
        </div>
        <div class="featured-grid">
          <div 
            v-for="escortItem in featuredEscorts" 
            :key="escortItem.escort.id" 
            class="featured-card"
            @click="viewEscort(escortItem.escort.id)"
          >
            <div class="featured-image">
              <img :src="getProfileImage(escortItem)" :alt="escortItem.escort.stageName" />
              <div class="featured-overlay">
                <span class="featured-label">Featured</span>
              </div>
            </div>
            <div class="featured-info">
              <h3>{{ escortItem.escort.stageName }}</h3>
              <p class="featured-location">{{ escortItem.escort.location }}</p>
              <div class="featured-price">${{ escortItem.escort.pricePerHour }}/hr</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- All Escorts Section - Showing only first 3 -->
    <section class="all-escorts-section">
      <div class="container">
        <div class="section-header">
          <h2>All Escorts</h2>
          <p>Browse our complete collection of verified companions</p>
        </div>
        
        <!-- Custom grid for limited escorts -->
        <div v-if="recentEscorts.length > 0" class="escorts-grid">
          <div 
            v-for="escortItem in recentEscorts" 
            :key="escortItem.escort.id" 
            class="escort-card"
          >
            <div class="card-badges">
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

              <!-- Phone Number Section -->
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

        <!-- View All Button -->
        <div class="view-all-container">
          <button class="view-all-btn" @click="goToEscortsPage">
            View All Escorts <span class="arrow">→</span>
          </button>
        </div>
      </div>
    </section>

    <!-- Why Choose Us Section -->
    <section class="why-us">
      <div class="container">
        <div class="section-header">
          <h2>Why Choose Baddies?</h2>
          <p>Setting the standard for excellence in companionship</p>
        </div>
        <div class="features-grid">
          <div class="feature-card">
            <div class="feature-icon">✓</div>
            <h3>100% Verified</h3>
            <p>All escorts are ID verified and background checked</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">🔒</div>
            <h3>Discreet & Secure</h3>
            <p>Your privacy is our top priority</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">⭐</div>
            <h3>Real Reviews</h3>
            <p>Authentic ratings from verified clients</p>
          </div>
          <div class="feature-card">
            <div class="feature-icon">💎</div>
            <h3>Premium Quality</h3>
            <p>Handpicked, professional companions</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="cta-section">
      <div class="container">
        <h2>Ready to Book?</h2>
        <p>Browse our selection of premium companions and book your experience today</p>
        <button class="cta-btn primary" @click="goToEscortsPage">
          View All Escorts
        </button>
      </div>
    </section>

    <!-- How It Works Section -->
    <section class="how-it-works">
      <div class="container">
        <div class="section-header">
          <h2>How It Works</h2>
          <p>Simple steps to find your perfect companion</p>
        </div>
        <div class="steps-grid">
          <div class="step-card">
            <div class="step-number">01</div>
            <div class="step-icon">🔍</div>
            <h3>Browse Profiles</h3>
            <p>Explore our curated selection of verified companions</p>
          </div>
          <div class="step-card">
            <div class="step-number">02</div>
            <div class="step-icon">📞</div>
            <h3>Contact Directly</h3>
            <p>Call or WhatsApp the companion directly</p>
          </div>
          <div class="step-card">
            <div class="step-number">03</div>
            <div class="step-icon">💬</div>
            <h3>Discuss Details</h3>
            <p>Arrange time, location, and preferences</p>
          </div>
          <div class="step-card">
            <div class="step-number">04</div>
            <div class="step-icon">✨</div>
            <h3>Enjoy Experience</h3>
            <p>Meet your companion for an unforgettable time</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials Section -->
    <section class="testimonials-section">
      <div class="container">
        <div class="section-header">
          <h2>What Our Clients Say</h2>
          <p>Real experiences from satisfied clients</p>
        </div>
        <div class="testimonials-grid">
          <div class="testimonial-card">
            <div class="testimonial-rating">★★★★★</div>
            <p class="testimonial-text">
              "Absolutely professional service. The companion was exactly as described and the booking process was seamless."
            </p>
            <div class="testimonial-author">
              <strong>— Michael T.</strong>
              <span>Cape Town</span>
            </div>
          </div>
          <div class="testimonial-card">
            <div class="testimonial-rating">★★★★★</div>
            <p class="testimonial-text">
              "Discreet, reliable, and high-quality. I've used several agencies, but Baddies is by far the best."
            </p>
            <div class="testimonial-author">
              <strong>— David R.</strong>
              <span>Johannesburg</span>
            </div>
          </div>
          <div class="testimonial-card">
            <div class="testimonial-rating">★★★★★</div>
            <p class="testimonial-text">
              "The verification process gives me peace of mind. Excellent service from start to finish."
            </p>
            <div class="testimonial-author">
              <strong>— James K.</strong>
              <span>Durban</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Safety Section -->
    <section class="safety-section">
      <div class="container">
        <div class="safety-content">
          <div class="safety-text">
            <h2>Your Safety is Our Priority</h2>
            <p>We maintain strict safety protocols to ensure secure and discreet experiences for both companions and clients.</p>
            <div class="safety-features">
              <div class="safety-feature">
                <span class="safety-icon">✓</span>
                <span>Verified Profiles Only</span>
              </div>
              <div class="safety-feature">
                <span class="safety-icon">✓</span>
                <span>Encrypted Communications</span>
              </div>
              <div class="safety-feature">
                <span class="safety-icon">✓</span>
                <span>24/7 Emergency Support</span>
              </div>
              <div class="safety-feature">
                <span class="safety-icon">✓</span>
                <span>Discreet Billing</span>
              </div>
            </div>
          </div>
          <div class="safety-image">
            <div class="safety-placeholder">🔒</div>
          </div>
        </div>
      </div>
    </section>

    <!-- Cities Section -->
    <section class="cities-section">
      <div class="container">
        <div class="section-header">
          <h2>Available Cities</h2>
          <p>Find companions in your area</p>
        </div>
        <div class="cities-grid">
          <div class="city-card" @click="goToCityEscorts('johannesburg')">
            <div class="city-icon">🏙️</div>
            <h3>Johannesburg</h3>
            <p>Gauteng's premier companions</p>
          </div>
          <div class="city-card" @click="goToCityEscorts('cape-town')">
            <div class="city-icon">🌊</div>
            <h3>Cape Town</h3>
            <p>Mother City's finest</p>
          </div>
          <div class="city-card" @click="goToCityEscorts('durban')">
            <div class="city-icon">☀️</div>
            <h3>Durban</h3>
            <p>Coastal elegance</p>
          </div>
          <div class="city-card" @click="goToCityEscorts('pretoria')">
            <div class="city-icon">🏛️</div>
            <h3>Pretoria</h3>
            <p>Capital city luxury</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Newsletter Section -->
    <section class="newsletter-section">
      <div class="container">
        <div class="newsletter-content">
          <h2>Stay Updated</h2>
          <p>Subscribe to receive updates about new companions and exclusive offers</p>
          <form class="newsletter-form" @submit.prevent="subscribeNewsletter">
            <input 
              type="email" 
              v-model="newsletterEmail" 
              placeholder="Enter your email address"
              required
            />
            <button type="submit">Subscribe</button>
          </form>
          <p class="newsletter-note">We respect your privacy. Unsubscribe at any time.</p>
        </div>
      </div>
    </section>

    <!-- Final CTA Section -->
    <section class="final-cta">
      <div class="container">
        <div class="final-cta-content">
          <h2>Experience the Difference</h2>
          <p>Join thousands of satisfied clients who trust Baddies for premium companionship</p>
          <div class="final-buttons">
            <button class="btn-primary" @click="goToEscortsPage">Browse Escorts</button>
            <button class="btn-secondary" @click="goToContact">Contact Us</button>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useToast } from 'primevue/usetoast'
import escortService from '@/services/escortService'

const router = useRouter()
const toast = useToast()
const escorts = ref([])
const featuredEscorts = ref([])
const recentEscorts = ref([])
const totalEscorts = ref(0)
const newsletterEmail = ref('')

// Load escorts
const loadEscorts = async () => {
  try {
    const data = await escortService.getActivatedEscorts()
    escorts.value = data
    featuredEscorts.value = data.filter(item => item.escort.featured).slice(0, 4)
    recentEscorts.value = data.slice(0, 3)
    totalEscorts.value = data.length
  } catch (err) {
    console.error('Failed to load escorts:', err)
  }
}

// Get unique cities
const uniqueCities = computed(() => {
  const cities = escorts.value
    .map(e => e.escort?.location)
    .filter(Boolean)
    .filter((v, i, a) => a.indexOf(v) === i)
  return cities
})

// Helper functions
const getProfileImage = (escortItem) => {
  return escortService.getProfileImage(escortItem)
}

const formatPhoneNumber = (phone) => {
  if (!phone) return 'No phone available'
  return phone
}

const makeCall = (phoneNumber) => {
  if (phoneNumber) {
    window.location.href = `tel:${phoneNumber}`
  }
}

const handleImageError = (event) => {
  event.target.src = '/placeholder.jpg'
}

const viewEscort = (id) => {
  router.push(`/escort/${id}`)
}

const goToEscortsPage = () => {
  router.push('/escorts')
}

const goToContact = () => {
  router.push('/contact')
}

const goToCityEscorts = (city) => {
  router.push(`/escorts?city=${city}`)
}

const subscribeNewsletter = () => {
  if (newsletterEmail.value) {
    toast?.add({
      severity: 'success',
      summary: 'Subscribed!',
      detail: 'Thank you for subscribing to our newsletter.',
      life: 3000
    })
    newsletterEmail.value = ''
  }
}

onMounted(() => {
  loadEscorts()
})
</script>

<style scoped>
.home {
  min-height: 100vh;
}

/* Hero Section */
.hero {
  min-height: 90vh;
  background: linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #16213e 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  position: relative;
  overflow: hidden;
}

.hero::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320"><path fill="rgba(212,175,55,0.05)" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,154.7C960,171,1056,181,1152,165.3C1248,149,1344,107,1392,85.3L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path></svg>') repeat-x bottom;
  opacity: 0.3;
}

.hero-content {
  position: relative;
  z-index: 2;
  max-width: 800px;
  padding: 2rem;
}

.hero-title {
  font-size: 3.5rem;
  font-weight: 800;
  color: white;
  margin-bottom: 1.5rem;
  line-height: 1.2;
}

.gradient-text {
  background: linear-gradient(135deg, #d4af37 0%, #f1c40f 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.hero-subtitle {
  font-size: 1.2rem;
  color: rgba(255,255,255,0.8);
  margin-bottom: 2rem;
}

.hero-stats {
  display: flex;
  justify-content: center;
  gap: 3rem;
  margin-bottom: 2rem;
}

.stat {
  text-align: center;
}

.stat-number {
  display: block;
  font-size: 2rem;
  font-weight: 700;
  color: #d4af37;
}

.stat-label {
  font-size: 0.9rem;
  color: rgba(255,255,255,0.7);
}

.cta-btn {
  background: linear-gradient(135deg, #d4af37 0%, #f1c40f 100%);
  border: none;
  padding: 1rem 2rem;
  font-size: 1.1rem;
  font-weight: 600;
  border-radius: 50px;
  cursor: pointer;
  transition: transform 0.3s, box-shadow 0.3s;
}

.cta-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(212,175,55,0.3);
}

.arrow {
  display: inline-block;
  transition: transform 0.3s;
  margin-left: 0.5rem;
}

.cta-btn:hover .arrow {
  transform: translateX(5px);
}

/* Section Styles */
.container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 2rem;
}

.section-header {
  text-align: center;
  margin-bottom: 3rem;
}

.section-header h2 {
  font-size: 2.5rem;
  color: #1f2937;
  margin-bottom: 0.5rem;
}

.section-header p {
  color: #6b7280;
  font-size: 1.1rem;
}

/* Featured Section */
.featured-section {
  padding: 4rem 0;
  background: #f9fafb;
}

.featured-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 2rem;
}

.featured-card {
  background: white;
  border-radius: 16px;
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.3s, box-shadow 0.3s;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
}

.featured-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px rgba(0,0,0,0.15);
}

.featured-image {
  position: relative;
  height: 300px;
  overflow: hidden;
}

.featured-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s;
}

.featured-card:hover .featured-image img {
  transform: scale(1.05);
}

.featured-overlay {
  position: absolute;
  top: 1rem;
  left: 1rem;
}

.featured-label {
  background: linear-gradient(135deg, #d4af37, #f1c40f);
  color: #000;
  padding: 0.25rem 0.75rem;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 600;
}

.featured-info {
  padding: 1.5rem;
}

.featured-info h3 {
  font-size: 1.25rem;
  margin-bottom: 0.5rem;
  color: #1f2937;
}

.featured-location {
  color: #6b7280;
  font-size: 0.9rem;
  margin-bottom: 0.5rem;
}

.featured-price {
  color: #059669;
  font-weight: 700;
  font-size: 1.1rem;
}

/* All Escorts Section */
.all-escorts-section {
  padding: 4rem 0;
}

.escorts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
}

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

.view-all-container {
  text-align: center;
  margin-top: 2rem;
}

.view-all-btn {
  background: transparent;
  border: 2px solid #d4af37;
  padding: 1rem 2rem;
  font-size: 1rem;
  font-weight: 600;
  border-radius: 50px;
  cursor: pointer;
  transition: all 0.3s;
  color: #d4af37;
}

.view-all-btn:hover {
  background: #d4af37;
  color: #000;
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(212,175,55,0.3);
}

/* Why Us Section */
.why-us {
  padding: 4rem 0;
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
  color: white;
}

.why-us .section-header h2,
.why-us .section-header p {
  color: white;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
}

.feature-card {
  text-align: center;
  padding: 2rem;
  background: rgba(255,255,255,0.1);
  border-radius: 16px;
  backdrop-filter: blur(10px);
  transition: transform 0.3s;
}

.feature-card:hover {
  transform: translateY(-5px);
}

.feature-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.feature-card h3 {
  margin-bottom: 0.5rem;
  font-size: 1.25rem;
}

.feature-card p {
  color: rgba(255,255,255,0.7);
  font-size: 0.9rem;
}

/* CTA Section */
.cta-section {
  padding: 5rem 0;
  text-align: center;
  background: white;
}

.cta-section h2 {
  font-size: 2.5rem;
  margin-bottom: 1rem;
}

.cta-section p {
  color: #6b7280;
  margin-bottom: 2rem;
}

.cta-btn.primary {
  background: linear-gradient(135deg, #d4af37, #f1c40f);
  color: #000;
}

/* How It Works Section */
.how-it-works {
  padding: 4rem 0;
  background: #f9fafb;
}

.steps-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
}

.step-card {
  text-align: center;
  padding: 2rem;
  background: white;
  border-radius: 16px;
  transition: transform 0.3s;
  position: relative;
}

.step-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 30px rgba(0,0,0,0.1);
}

.step-number {
  position: absolute;
  top: -15px;
  left: 20px;
  background: linear-gradient(135deg, #d4af37, #f1c40f);
  color: #000;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  font-size: 1.2rem;
}

.step-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.step-card h3 {
  margin-bottom: 0.5rem;
  color: #1f2937;
}

.step-card p {
  color: #6b7280;
}

/* Testimonials Section */
.testimonials-section {
  padding: 4rem 0;
  background: white;
}

.testimonials-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 2rem;
}

.testimonial-card {
  background: #f9fafb;
  padding: 2rem;
  border-radius: 16px;
  transition: transform 0.3s;
}

.testimonial-card:hover {
  transform: translateY(-5px);
}

.testimonial-rating {
  color: #fbbf24;
  font-size: 1.2rem;
  margin-bottom: 1rem;
}

.testimonial-text {
  color: #4b5563;
  line-height: 1.6;
  margin-bottom: 1rem;
  font-style: italic;
}

.testimonial-author {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
}

.testimonial-author strong {
  color: #1f2937;
}

.testimonial-author span {
  color: #9ca3af;
  font-size: 0.85rem;
}

/* Safety Section */
.safety-section {
  padding: 4rem 0;
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
  color: white;
}

.safety-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 3rem;
  align-items: center;
}

.safety-text h2 {
  font-size: 2rem;
  margin-bottom: 1rem;
}

.safety-text p {
  color: rgba(255,255,255,0.8);
  margin-bottom: 2rem;
}

.safety-features {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
}

.safety-feature {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.safety-icon {
  color: #d4af37;
  font-weight: bold;
  font-size: 1.2rem;
}

.safety-image {
  text-align: center;
}

.safety-placeholder {
  font-size: 8rem;
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.05); }
}

/* Cities Section */
.cities-section {
  padding: 4rem 0;
  background: white;
}

.cities-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
}

.city-card {
  text-align: center;
  padding: 2rem;
  background: #f9fafb;
  border-radius: 16px;
  cursor: pointer;
  transition: all 0.3s;
}

.city-card:hover {
  transform: translateY(-5px);
  background: linear-gradient(135deg, #d4af37, #f1c40f);
  color: #000;
}

.city-card:hover .city-icon {
  transform: scale(1.1);
}

.city-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
  transition: transform 0.3s;
}

.city-card h3 {
  margin-bottom: 0.5rem;
}

.city-card p {
  color: #6b7280;
  font-size: 0.9rem;
}

.city-card:hover p {
  color: #000;
}

/* Newsletter Section */
.newsletter-section {
  padding: 4rem 0;
  background: linear-gradient(135deg, #fef3c7, #fde68a);
}

.newsletter-content {
  text-align: center;
  max-width: 600px;
  margin: 0 auto;
}

.newsletter-content h2 {
  font-size: 2rem;
  color: #1f2937;
  margin-bottom: 1rem;
}

.newsletter-content p {
  color: #6b7280;
  margin-bottom: 2rem;
}

.newsletter-form {
  display: flex;
  gap: 1rem;
  margin-bottom: 1rem;
}

.newsletter-form input {
  flex: 1;
  padding: 1rem;
  border: none;
  border-radius: 12px;
  font-size: 1rem;
}

.newsletter-form button {
  padding: 1rem 2rem;
  background: linear-gradient(135deg, #d4af37, #f1c40f);
  border: none;
  border-radius: 12px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
}

.newsletter-form button:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}

.newsletter-note {
  font-size: 0.75rem;
  color: #6b7280;
}

/* Final CTA Section */
.final-cta {
  padding: 5rem 0;
  background: white;
  text-align: center;
}

.final-cta-content h2 {
  font-size: 2.5rem;
  color: #1f2937;
  margin-bottom: 1rem;
}

.final-cta-content p {
  color: #6b7280;
  margin-bottom: 2rem;
}

.final-buttons {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

.btn-primary {
  background: linear-gradient(135deg, #d4af37, #f1c40f);
  border: none;
  padding: 1rem 2rem;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(212,175,55,0.3);
}

.btn-secondary {
  background: transparent;
  border: 2px solid #d4af37;
  padding: 1rem 2rem;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  color: #d4af37;
}

.btn-secondary:hover {
  background: #d4af37;
  color: #000;
  transform: translateY(-2px);
}

/* Responsive */
@media (max-width: 768px) {
  .hero-title {
    font-size: 2rem;
  }
  
  .hero-stats {
    gap: 1.5rem;
  }
  
  .stat-number {
    font-size: 1.5rem;
  }
  
  .section-header h2 {
    font-size: 1.8rem;
  }
  
  .container {
    padding: 0 1rem;
  }
  
  .featured-grid,
  .escorts-grid,
  .features-grid,
  .steps-grid,
  .testimonials-grid,
  .cities-grid {
    grid-template-columns: 1fr;
  }
  
  .safety-content {
    grid-template-columns: 1fr;
    text-align: center;
  }
  
  .safety-features {
    grid-template-columns: 1fr;
  }
  
  .newsletter-form {
    flex-direction: column;
  }
  
  .card-footer {
    flex-direction: column;
  }
  
  .final-buttons {
    flex-direction: column;
    align-items: center;
  }
  
  .btn-primary,
  .btn-secondary {
    width: 100%;
    max-width: 250px;
  }
}
</style>