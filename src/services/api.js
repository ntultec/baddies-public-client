// services/api.js
import axios from 'axios'
import { useToast } from 'primevue/usetoast'

// Admin API (for authenticated admin operations)
export const adminApi = axios.create({
  baseURL: 'http://localhost:5068/api',
  headers: {
    'Content-Type': 'application/json'
  }
})

// Public API (for unauthenticated public operations)
export const publicApi = axios.create({
  baseURL: 'http://localhost:5068/api/public',
  headers: {
    'Content-Type': 'application/json'
  }
})

// Request interceptor for admin API
adminApi.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    console.log('➡️ ADMIN API:', config.method.toUpperCase(), config.url)
    return config
  },
  (error) => Promise.reject(error)
)

// Request interceptor for public API
publicApi.interceptors.request.use(
  (config) => {
    console.log('➡️ PUBLIC API:', config.method.toUpperCase(), config.url)
    return config
  },
  (error) => Promise.reject(error)
)

// Response interceptors
adminApi.interceptors.response.use(
  (response) => {
    console.log('⬅️ ADMIN API Response:', response.status)
    return response
  },
  (error) => {
    const toast = useToast?.()
    
    if (error.response) {
      console.error('❌ ADMIN API Error:', error.response.status)
      
      switch (error.response.status) {
        case 401:
          toast?.add({
            severity: 'error',
            summary: 'Session Expired',
            detail: 'Please login again',
            life: 3000
          })
          localStorage.removeItem('token')
          if (window.location.pathname !== '/login') {
            window.location.href = '/login'
          }
          break
        case 403:
          toast?.add({
            severity: 'error',
            summary: 'Access Denied',
            detail: 'You do not have permission',
            life: 3000
          })
          break
        case 500:
          toast?.add({
            severity: 'error',
            summary: 'Server Error',
            detail: 'Please try again later',
            life: 3000
          })
          break
      }
    }
    return Promise.reject(error)
  }
)

publicApi.interceptors.response.use(
  (response) => {
    console.log('⬅️ PUBLIC API Response:', response.status)
    return response
  },
  (error) => {
    console.error('❌ PUBLIC API Error:', error.response?.status, error.response?.data)
    return Promise.reject(error)
  }
)

// Default export for backward compatibility (use adminApi as default)
const api = adminApi
export default api