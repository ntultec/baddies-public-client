<template>
  <div class="escorts-view">
    <!-- Hero Section -->
    <section class="escorts-hero">
      <div class="container">
        <h1 class="hero-title">Browse All Companions</h1>
        <p class="hero-subtitle">
          Discover our curated selection of premium companions across South Africa
        </p>
        <div class="hero-stats">
          <div class="stat">
            <span class="stat-number">{{ totalEscorts }}</span>
            <span class="stat-label">Available Companions</span>
          </div>
          <div class="stat">
            <span class="stat-number">{{ uniqueCitiesCount }}</span>
            <span class="stat-label">Cities Nationwide</span>
          </div>
          <div class="stat">
            <span class="stat-number">100%</span>
            <span class="stat-label">Verified Profiles</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Escorts List Component -->
    <div class="container">
      <EscortsList />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import EscortsList from '../components/EscortsList.vue'
import escortService from '@/services/escortService'

const escorts = ref([])
const totalEscorts = ref(0)
const uniqueCitiesCount = ref(0)

// Load escorts to get stats
const loadEscorts = async () => {
  try {
    const data = await escortService.getActivatedEscorts()
    escorts.value = data
    totalEscorts.value = data.length
    
    // Get unique cities count
    const uniqueCities = [...new Set(data.map(item => item.escort?.location).filter(Boolean))]
    uniqueCitiesCount.value = uniqueCities.length
  } catch (err) {
    console.error('Failed to load escorts:', err)
  }
}

onMounted(() => {
  loadEscorts()
})
</script>

<style scoped>
.escorts-view {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #ffffff 100%);
}

/* Hero Section */
.escorts-hero {
  background: linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 50%, #16213e 100%);
  padding: 4rem 0;
  text-align: center;
  position: relative;
  overflow: hidden;
}

.escorts-hero::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320"><path fill="rgba(212,175,55,0.05)" d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,154.7C960,171,1056,181,1152,165.3C1248,149,1344,107,1392,85.3L1440,64L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path></svg>') repeat-x bottom;
  opacity: 0.3;
}

.container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 2rem;
}

.hero-title {
  font-size: 3rem;
  font-weight: 800;
  color: white;
  margin-bottom: 1rem;
  position: relative;
  z-index: 2;
}

.hero-subtitle {
  font-size: 1.2rem;
  color: rgba(255,255,255,0.8);
  max-width: 600px;
  margin: 0 auto 2rem;
  position: relative;
  z-index: 2;
}

.hero-stats {
  display: flex;
  justify-content: center;
  gap: 4rem;
  position: relative;
  z-index: 2;
}

.stat {
  text-align: center;
}

.stat-number {
  display: block;
  font-size: 2.5rem;
  font-weight: 700;
  color: #d4af37;
}

.stat-label {
  font-size: 0.9rem;
  color: rgba(255,255,255,0.7);
}

/* Responsive */
@media (max-width: 768px) {
  .hero-title {
    font-size: 2rem;
  }
  
  .hero-subtitle {
    font-size: 1rem;
    padding: 0 1rem;
  }
  
  .hero-stats {
    gap: 2rem;
    flex-wrap: wrap;
  }
  
  .stat-number {
    font-size: 1.8rem;
  }
  
  .container {
    padding: 0 1rem;
  }
}
</style>