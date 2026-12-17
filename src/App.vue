<script setup lang="ts">
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'
import WhatsAppFloat from './components/WhatsAppFloat.vue'
</script>

<template>
  <SiteHeader />

  <!-- "/" mostra a home (views/HomeView.vue); "/blog" as publicações -->
  <main>
    <RouterView />
  </main>

  <SiteFooter />
  <WhatsAppFloat />
</template>
