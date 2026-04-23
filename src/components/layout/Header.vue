<template>
  <header class="header">

    <!-- LOGO -->
    <div class="logo" @click="$router.push('/home')">
      BADDIES<span class="gold glow">.CO.ZA</span>
    </div>

    <!-- NAVIGATION -->
    <nav class="nav">

      <router-link to="/home">Home</router-link>
      <!-- Add this line in your navigation -->
      <router-link to="/about">About</router-link>

      <!-- CITIES DROPDOWN -->
      <div 
        class="dropdown"
        @mouseenter="openDropdown = true"
        @mouseleave="openDropdown = false"
      >
        <span class="drop-label">Cities ▾</span>

        <div class="dropdown-menu" v-if="openDropdown">
          <router-link to="/escorts?city=cape-town">Cape Town</router-link>
          <router-link to="/escorts?city=johannesburg">Johannesburg</router-link>
          <router-link to="/escorts?city=durban">Durban</router-link>
        </div>
      </div>

      <router-link to="/escorts">Escorts</router-link>
      <router-link to="/contact">Contact</router-link>
      <a 
        :href="adminFrontendUrl" 
        target="_blank" 
        class="admin-login-btn"
        rel="noopener noreferrer"
      >
        Admin Portal
      </a>
      <!-- LOGIN / AVATAR -->
      <template v-if="isLoggedIn">
        <div class="avatar-wrapper">
          <img class="avatar" src="https://i.pravatar.cc/40" />
          <div class="avatar-menu">
            <router-link to="/profile">Profile</router-link>
            <span @click="logout">Logout</span>
          </div>
        </div>
      </template>

      <router-link v-else to="/login" class="login-btn">
        Login
      </router-link>

    </nav>

  </header>
</template>

<script setup>
import { ref, computed } from 'vue'

const openDropdown = ref(false)

const isLoggedIn = computed(() => {
  return localStorage.getItem('authToken')
})

const logout = () => {
  localStorage.removeItem('authToken')
  window.location.reload()
}
</script>

<style scoped>

/* ================= HEADER ================= */

.header {
  position: sticky;
  top: 0;
  z-index: 1000;

  display: flex;
  justify-content: space-between;
  align-items: center;

  padding: 18px 50px;

  backdrop-filter: blur(20px);
  background: linear-gradient(
    135deg,
    #000000 0%,
    #1a0000 50%,
    #2b0000 100%
  );

  border-bottom: 1px solid rgba(212, 175, 55, 0.2);
}

/* ================= LOGO ================= */

.logo {
  font-size: 22px;
  font-weight: 700;
  letter-spacing: 2px;
  color: white;
  cursor: pointer;
}

.gold {
  color: #d4af37;
}

/* GOLD GLOW */
.glow {
  animation: goldGlow 3s infinite ease-in-out;
}

@keyframes goldGlow {
  0% { text-shadow: 0 0 5px #d4af37; }
  50% { text-shadow: 0 0 20px #ffd700, 0 0 30px #d4af37; }
  100% { text-shadow: 0 0 5px #d4af37; }
}

/* ================= NAV ================= */

.nav {
  display: flex;
  align-items: center;
  gap: 30px;
}

.nav a,
.drop-label {
  color: white;
  text-decoration: none;
  font-weight: 500;
  font-size: 15px;
  cursor: pointer;
  transition: 0.3s ease;
}

.nav a:hover,
.drop-label:hover {
  color: #d4af37;
}

.router-link-active {
  color: #d4af37;
}

/* ================= DROPDOWN ================= */

.dropdown {
  position: relative;
}

.dropdown-menu {
  position: absolute;
  top: 30px;
  left: 0;

  background: rgba(0, 0, 0, 0.95);
  backdrop-filter: blur(15px);

  padding: 15px;
  border-radius: 8px;

  display: flex;
  flex-direction: column;
  gap: 10px;

  min-width: 160px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.6);
}

.dropdown-menu a:hover {
  color: #d4af37;
}

/* ================= LOGIN BUTTON ================= */

.login-btn {
  padding: 8px 18px;
  border-radius: 6px;
  background: #d4af37;
  color: black !important;
  font-weight: 600;
  transition: 0.3s ease;
}

.login-btn:hover {
  background: #f1c40f;
  transform: translateY(-2px);
}

/* ================= AVATAR ================= */

.avatar-wrapper {
  position: relative;
  cursor: pointer;
}

.avatar {
  width: 38px;
  height: 38px;
  border-radius: 50%;
  border: 2px solid #d4af37;
}

.avatar-menu {
  position: absolute;
  right: 0;
  top: 45px;

  background: rgba(0,0,0,0.95);
  padding: 10px;
  border-radius: 8px;

  display: none;
  flex-direction: column;
  gap: 8px;
}

.avatar-wrapper:hover .avatar-menu {
  display: flex;
}

.avatar-menu a,
.avatar-menu span {
  color: white;
  font-size: 14px;
  cursor: pointer;
}

.avatar-menu a:hover,
.avatar-menu span:hover {
  color: #d4af37;
}

</style>