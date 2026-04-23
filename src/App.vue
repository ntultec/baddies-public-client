<template>
  <div id="app">
    <template v-if="showLayout">
      <Header />
      <main>
        <router-view />
      </main>
      <Footer />
    </template>

    <template v-else>
      <router-view />
    </template>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'

import Header from './components/layout/Header.vue'
import Footer from './components/layout/Footer.vue'

const route = useRoute()
const showLayout = ref(false)

watch(
  () => route.path,
  () => {
    const verified = localStorage.getItem('ageVerified') === 'true'

    showLayout.value =
      route.path !== '/verify' && verified
  },
  { immediate: true }
)
</script>