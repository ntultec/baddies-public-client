import { ref } from 'vue'
import { defineStore } from 'pinia'
import api from '@/services/api'

export const useEscortsStore = defineStore('escorts', () => {
  const escorts = ref([])
  const featuredEscorts = ref([])
  const currentEscort = ref(null)
  const loading = ref(false)
  const error = ref(null)

  // Fetch all escorts
  const fetchEscorts = async (params = {}) => {
    loading.value = true
    error.value = null
    
    try {
      const response = await api.get('/escorts', { params })
      escorts.value = response.data
    } catch (err) {
      error.value = err.response?.data?.message || 'Failed to fetch escorts'
      console.error('Error fetching escorts:', err)
    } finally {
      loading.value = false
    }
  }

  // Fetch featured escorts
  const fetchFeaturedEscorts = async () => {
    loading.value = true
    error.value = null
    
    try {
      const response = await api.get('/escorts/featured')
      featuredEscorts.value = response.data
    } catch (err) {
      error.value = err.response?.data?.message || 'Failed to fetch featured escorts'
      console.error('Error fetching featured escorts:', err)
    } finally {
      loading.value = false
    }
  }

  // Fetch single escort by ID
  const fetchEscortById = async (id) => {
    loading.value = true
    error.value = null
    
    try {
      const response = await api.get(`/escorts/${id}`)
      currentEscort.value = response.data
    } catch (err) {
      error.value = err.response?.data?.message || 'Failed to fetch escort'
      console.error('Error fetching escort:', err)
    } finally {
      loading.value = false
    }
  }

  return {
    escorts,
    featuredEscorts,
    currentEscort,
    loading,
    error,
    fetchEscorts,
    fetchFeaturedEscorts,
    fetchEscortById
  }
})