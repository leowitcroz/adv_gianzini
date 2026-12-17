<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import BaseIcon from './BaseIcon.vue'
import { whatsappLink } from '@/data/site'

// Igual ao plugin Joinchat do site original: o botão aparece 3s depois de
// a página abrir, com um "pulo". Fica fixo no canto em toda a página.
const SHOW_DELAY_MS = 3000

const visible = ref(false)
let timer: number | undefined

onMounted(() => {
  timer = window.setTimeout(() => (visible.value = true), SHOW_DELAY_MS)
})

onBeforeUnmount(() => window.clearTimeout(timer))
</script>

<template>
  <a
    v-show="visible"
    class="whatsapp-float"
    :href="whatsappLink()"
    target="_blank"
    rel="noopener"
    aria-label="Fale conosco pelo WhatsApp"
    title="Fale conosco pelo WhatsApp"
  >
    <BaseIcon name="whatsapp" />
  </a>
</template>

<style scoped>
.whatsapp-float {
  position: fixed;
  right: 28px;
  bottom: 28px;
  z-index: 100;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: #25d366;
  color: #fff;
  box-shadow: 1px 6px 24px rgba(7, 94, 84, 0.24);
  animation: whatsapp-show 0.5s cubic-bezier(0.18, 0.89, 0.32, 1.28) both;
  transition:
    transform 0.2s,
    box-shadow 0.2s;
}

.whatsapp-float:hover,
.whatsapp-float:focus-visible {
  box-shadow: 1px 6px 28px rgba(7, 94, 84, 0.4);
  transform: scale(1.08);
}

.whatsapp-float svg {
  width: 34px;
  height: 34px;
}

@keyframes whatsapp-show {
  from {
    opacity: 0;
    transform: scale(0);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

@media (prefers-reduced-motion: reduce) {
  .whatsapp-float {
    animation: none;
    transition: none;
  }
}

@media (max-width: 480px) {
  .whatsapp-float {
    right: 14px;
    bottom: 14px;
  }
}
</style>
