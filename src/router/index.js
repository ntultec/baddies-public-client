import { createRouter, createWebHistory } from 'vue-router'
import AgeVerification from '../views/AgeVerification.vue'

const routes = [
  {
    path: '/',
    redirect: '/verify'
  },
  {
    path: '/verify',
    name: 'verify',
    component: AgeVerification
  },
  {
    path: '/home',
    name: 'home',
    component: () => import('../views/HomeView.vue'),
    meta: { requiresAge: true }
  },
  {
    path: '/escorts',
    component: () => import('../views/EscortsView.vue'),
    meta: { requiresAge: true }
  },
  {
    path: '/escort/:id',
    component: () => import('../views/EscortDetailView.vue'),
    meta: { requiresAge: true }
  },
  {
    path: '/about',
    component: () => import('../views/AboutView.vue'),
    meta: { requiresAge: true }
  },
  {
    path: '/contact',
    component: () => import('../views/ContactView.vue'),
    meta: { requiresAge: true }
  },
  {
    path: '/login',
    component: () => import('../views/LoginView.vue')
  },
  {
    path: '/register',
    component: () => import('../views/RegisterView.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

/* 🔐 GLOBAL GUARD */
router.beforeEach((to, from, next) => {
  const verified = localStorage.getItem('ageVerified') === 'true'

  // 🚫 Block protected routes
  if (to.meta.requiresAge && !verified) {
    return next('/verify')
  }

  // ✅ Skip verify if already verified
  if (to.path === '/verify' && verified) {
    return next('/home')
  }

  next()
})

export default router