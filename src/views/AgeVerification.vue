<template>
  <transition name="fade">
    <div class="age-overlay">
      <!-- Background Image -->
      <div class="hero-bg"></div>
      <div class="dark-overlay"></div>

      <!-- Content Card -->
      <div class="age-card">
        <h2 class="brand">BADDIES.CO.ZA</h2>

        <h1 class="title">
          South Africa's Premier Escort Directory
        </h1>

        <p class="subtitle">
          Discover professional companions and models throughout South Africa –
          Bronkhostspruit and Pretoria.
        </p>

        <div class="warning-box">
          <h3>⚠ WARNING! ADULT CONTENT</h3>
          <p>You must be over 18 years old to enter this site.</p>
          <p>
            By entering, you confirm that you are legally allowed to view
            adult content in your jurisdiction and that you are 18 years or older.
          </p>
          <p>This website is a referral directory only.</p>
        </div>

        <div class="actions">
          <button class="exit-btn" @click="exitSite">Exit</button>
          <button class="enter-btn" @click="enterSite">Enter Website</button>
        </div>

        <p class="footer-text">
          © Escorts & Companions in South Africa – Baddies 2026
        </p>
      </div>
    </div>
  </transition>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const enterSite = () => {
  localStorage.setItem('ageVerified', 'true')
  router.push('/home')
}

const exitSite = () => {
  window.location.href = 'https://www.google.com'
}
</script>

<style scoped>
/* ================= BACKGROUND ================= */
.age-overlay {
  position: fixed;
  inset: 0;
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

.hero-bg {
  position: absolute;
  inset: 0;
  background: url('/hero.jpg') center/cover no-repeat;
  transform: scale(1.05);
  filter: blur(8px);
}

.dark-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    135deg,
    rgba(0,0,0,0.85),
    rgba(60,0,0,0.85)
  );
}

/* ================= CARD ================= */
.age-card {
  position: relative;
  max-width: 700px;
  width: 90%;
  padding: 3rem;
  border-radius: 20px;
  backdrop-filter: blur(25px);
  background: rgba(255,255,255,0.05);
  border: 1px solid rgba(255,255,255,0.15);
  box-shadow: 0 40px 80px rgba(0,0,0,0.7);
  text-align: center;
  color: white;
  animation: slideUp 0.6s ease;
}

/* ================= TEXT ================= */
.brand {
  font-size: 1.5rem;
  letter-spacing: 4px;
  margin-bottom: 1rem;
  font-weight: 600;
  color: #d4af37;
}

.title {
  font-size: 1.8rem;
  font-weight: bold;
  margin-bottom: 1rem;
}

.subtitle {
  opacity: 0.85;
  margin-bottom: 2rem;
}

.warning-box {
  background: rgba(0,0,0,0.4);
  padding: 1.5rem;
  border-radius: 12px;
  margin-bottom: 2rem;
  border-left: 4px solid #d4af37;
}

.warning-box h3 {
  margin-bottom: 1rem;
  color: #d4af37;
}

.warning-box p {
  margin-bottom: 0.5rem;
  line-height: 1.5;
}

/* ================= BUTTONS ================= */
.actions {
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 2rem;
}

.enter-btn {
  background: #d4af37;
  border: none;
  padding: 12px 30px;
  font-weight: bold;
  border-radius: 6px;
  cursor: pointer;
  transition: 0.3s ease;
  color: #000;
}

.enter-btn:hover {
  background: #f1c40f;
  transform: translateY(-2px);
}

.exit-btn {
  background: transparent;
  border: 1px solid white;
  padding: 12px 30px;
  color: white;
  border-radius: 6px;
  cursor: pointer;
  transition: 0.3s ease;
}

.exit-btn:hover {
  background: white;
  color: black;
}

/* ================= FOOTER ================= */
.footer-text {
  font-size: 0.8rem;
  opacity: 0.7;
}

/* ================= ANIMATIONS ================= */
@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(40px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.4s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* ================= RESPONSIVE ================= */
@media (max-width: 600px) {
  .age-card {
    padding: 2rem;
  }

  .actions {
    flex-direction: column;
  }

  .enter-btn,
  .exit-btn {
    width: 100%;
  }
  
  .title {
    font-size: 1.4rem;
  }
  
  .brand {
    font-size: 1.2rem;
  }
}
</style>