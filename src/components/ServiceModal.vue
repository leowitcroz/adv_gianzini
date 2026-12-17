<script setup lang="ts">
import { nextTick, ref, watch } from 'vue'
import BaseIcon from './BaseIcon.vue'
import type { Service } from '@/data/services'
import { whatsappLink } from '@/data/site'

const props = defineProps<{ service: Service | null }>()
const emit = defineEmits<{ close: [] }>()

const dialog = ref<HTMLDialogElement | null>(null)

// Abre/fecha o <dialog> nativo (Esc, foco e fundo escuro vêm de graça)
watch(
  () => props.service,
  async (service) => {
    await nextTick()
    const el = dialog.value
    if (!el) return
    if (service && !el.open) el.showModal()
    if (!service && el.open) el.close()
  },
)

// Clique fora do quadro (no fundo escuro) fecha o popup
function onDialogClick(event: MouseEvent) {
  if (event.target === dialog.value) emit('close')
}
</script>

<template>
  <dialog
    ref="dialog"
    class="modal"
    :aria-labelledby="service ? `modal-title-${service.id}` : undefined"
    @close="emit('close')"
    @click="onDialogClick"
  >
    <div v-if="service" class="modal__box">
      <button class="modal__close" type="button" aria-label="Fechar" @click="emit('close')">
        <BaseIcon name="close" />
      </button>

      <h3 :id="`modal-title-${service.id}`" class="modal__title">
        <span aria-hidden="true">⚖️</span> {{ service.popupTitle }}
      </h3>

      <ul class="modal__list">
        <li v-for="item in service.items" :key="item">
          <BaseIcon name="check-circle" />
          <span>{{ item }}</span>
        </li>
      </ul>

      <a class="modal__cta shine" :href="whatsappLink()" target="_blank" rel="noopener">
        <BaseIcon name="whatsapp" />
        <span>Preciso de ajuda</span>
      </a>
    </div>
  </dialog>
</template>

<style scoped>
.modal {
  width: min(640px, calc(100% - 32px));
  max-width: none;
  margin: auto;
  padding: 0;
  border: 1px solid var(--white);
  border-radius: 0;
  background: var(--navy);
  color: var(--white);
  box-shadow: 2px 8px 23px 3px rgba(0, 0, 0, 0.2);
}

/* Valor literal: navegadores antigos não leem variáveis CSS no ::backdrop */
.modal::backdrop {
  background: rgba(0, 0, 0, 0.8);
}

.modal[open] {
  animation: modal-in 0.2s ease-out;
}

@keyframes modal-in {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
}

.modal__box {
  position: relative;
  padding: 20px;
}

.modal__close {
  position: absolute;
  top: 10px;
  right: 10px;
  display: inline-flex;
  width: 28px;
  height: 28px;
  padding: 4px;
  border: 0;
  background: none;
  color: var(--white);
  cursor: pointer;
}

.modal__close svg {
  width: 100%;
  height: 100%;
}

.modal__title {
  margin: 0 30px 18px 0;
  font-size: 21px;
  font-weight: 900;
  line-height: 1.5;
}

.modal__list {
  margin: 0;
  padding: 0;
  list-style: none;
}

.modal__list li {
  display: flex;
  align-items: flex-start;
  gap: 11px;
  padding-block: 2px;
  color: rgba(255, 255, 255, 0.85);
  font-size: 16px;
  line-height: 23px;
}

.modal__list svg {
  flex-shrink: 0;
  width: 16px;
  height: 16px;
  margin-top: 4px;
  color: var(--white);
}

.modal__cta {
  position: relative;
  display: flex;
  align-items: center;
  gap: 5px;
  width: fit-content;
  margin: 22px auto 0;
  padding: 19px;
  overflow: hidden;
  border-radius: 6px;
  background: var(--grad-cta);
  color: var(--white);
  font-size: 12px;
  font-weight: 700;
  text-decoration: none;
  text-transform: uppercase;
}

.modal__cta svg {
  width: 12px;
  height: 12px;
}

@media (max-width: 767px) {
  .modal__title {
    font-size: 19px;
    line-height: 1.3;
  }

  .modal__list li {
    font-size: 14px;
    line-height: 20px;
  }

  .modal__list svg {
    margin-top: 2px;
  }
}
</style>
