<script setup lang="ts">
import { onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import BaseIcon from './BaseIcon.vue'
import { faqTabs } from '@/data/faq'

const activeTab = ref(faqTabs[0]?.id ?? '')

// Várias perguntas podem ficar abertas ao mesmo tempo (como no original)
const openItems = reactive(new Set<string>())

function toggle(key: string) {
  if (openItems.has(key)) openItems.delete(key)
  else openItems.add(key)
}

// Setas do teclado trocam de aba (padrão de acessibilidade para tabs)
function onTabKeydown(event: KeyboardEvent, index: number) {
  const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0
  if (!step) return
  event.preventDefault()
  const next = faqTabs[(index + step + faqTabs.length) % faqTabs.length]
  if (!next) return
  activeTab.value = next.id
  document.getElementById(`faq-tab-${next.id}`)?.focus()
}

// Animação de entrada: o card sobe (slideInUp) quando a seção aparece na
// tela. Cada aba anima na primeira vez que é aberta, como no original.
const panelsEl = ref<HTMLElement | null>(null)
const inView = ref(false)
const revealedTabs = reactive(new Set<string>())
let observer: IntersectionObserver | undefined

watch([inView, activeTab], () => {
  if (inView.value) revealedTabs.add(activeTab.value)
})

onMounted(() => {
  if (!panelsEl.value) return
  observer = new IntersectionObserver((entries) => {
    if (entries.some((entry) => entry.isIntersecting)) {
      inView.value = true
      observer?.disconnect()
    }
  })
  observer.observe(panelsEl.value)
})

onBeforeUnmount(() => observer?.disconnect())
</script>

<template>
  <section id="duvidas" class="faq">
    <div class="faq__inner">
      <h2 class="faq__title">Dúvidas Frequentes</h2>

      <div class="faq__tabs" role="tablist" aria-label="Temas das dúvidas">
        <button
          v-for="(tab, index) in faqTabs"
          :id="`faq-tab-${tab.id}`"
          :key="tab.id"
          class="faq__tab"
          :class="{ 'faq__tab--active': activeTab === tab.id }"
          type="button"
          role="tab"
          :aria-selected="activeTab === tab.id"
          :aria-controls="`faq-panel-${tab.id}`"
          :tabindex="activeTab === tab.id ? 0 : -1"
          @click="activeTab = tab.id"
          @keydown="onTabKeydown($event, index)"
        >
          {{ tab.label }}
        </button>
      </div>

      <!-- As abas ficam empilhadas na mesma célula do grid: a área sempre tem a
           altura da maior aba, então trocar de aba não encolhe a página nem
           faz a tela pular. -->
      <div ref="panelsEl" class="faq__panels">
      <div
        v-for="tab in faqTabs"
        :id="`faq-panel-${tab.id}`"
        :key="tab.id"
        class="faq__panel"
        :class="{ 'faq__panel--hidden': activeTab !== tab.id }"
        role="tabpanel"
        :aria-labelledby="`faq-tab-${tab.id}`"
        :inert="activeTab !== tab.id"
      >
        <div class="faq__card reveal" :class="{ 'reveal--in': revealedTabs.has(tab.id) }">
          <div
            v-for="(item, i) in tab.items"
            :key="i"
            class="faq__item"
            :class="{ 'faq__item--open': openItems.has(`${tab.id}-${i}`) }"
          >
            <h3 class="faq__heading">
              <button
                :id="`faq-q-${tab.id}-${i}`"
                class="faq__question"
                type="button"
                :aria-expanded="openItems.has(`${tab.id}-${i}`)"
                :aria-controls="`faq-a-${tab.id}-${i}`"
                @click="toggle(`${tab.id}-${i}`)"
              >
                <span>{{ item.question }}</span>
                <BaseIcon :name="openItems.has(`${tab.id}-${i}`) ? 'caret-up' : 'caret-right'" />
              </button>
            </h3>

            <div
              :id="`faq-a-${tab.id}-${i}`"
              class="faq__answer"
              role="region"
              :aria-labelledby="`faq-q-${tab.id}-${i}`"
            >
              <div class="faq__answer-inner">
                <!-- Conteúdo fixo de src/data/faq.ts (só <p>, <b>, <br>) -->
                <div class="faq__answer-text" v-html="item.answer"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.faq {
  padding: 80px 0 100px;
  overflow: hidden; /* o card entra subindo "de dentro" da seção */
  background: var(--grad-final);
}

/* Mesma largura do original: área de 1357px, card com 1337px */
.faq__inner {
  width: 100%;
  max-width: 1397px;
  margin-inline: auto;
  padding-inline: 20px;
}

.faq__title {
  margin: 0 0 40px;
  color: var(--white);
  font-family: var(--font-heading);
  font-size: 39px;
  font-weight: 400;
  line-height: 1;
  text-align: center;
}

/* ---------- Abas ---------- */
.faq__tabs {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  margin-bottom: 10px;
}

.faq__tab {
  padding: 15px 35px;
  border: 0;
  border-radius: var(--r-card);
  background: #f1f2f3;
  color: var(--navy);
  font: inherit;
  font-size: 16px;
  font-weight: 700;
  line-height: 28.8px;
  cursor: pointer;
  transition:
    background-color 0.3s,
    color 0.3s;
}

.faq__tab:hover,
.faq__tab--active {
  background: var(--tab-active);
  color: var(--white);
}

/* ---------- Card com as perguntas ---------- */
.faq__panels {
  display: grid;
  align-items: start;
}

.faq__panel {
  grid-area: 1 / 1;
  padding: 10px;
}

/* !important vence a animação, que também mexe em visibility */
.faq__panel--hidden,
.faq__panel--hidden * {
  visibility: hidden !important;
}

.faq__card {
  overflow: hidden;
  border-radius: var(--r-card);
  background: var(--white);
  box-shadow: 0 12px 40px 4px rgba(90, 90, 90, 0.2);
}

/* Linha embaixo de cada pergunta + 5px entre elas (igual ao original) */
.faq__item {
  border-bottom: 1px solid rgba(12, 12, 12, 0.08);
}

.faq__item:not(:last-child) {
  margin-bottom: 5px;
}

.faq__heading {
  margin: 0;
}

.faq__question {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  width: 100%;
  padding: 30px;
  border: 0;
  background: none;
  color: var(--text);
  font: inherit;
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.3px;
  line-height: 18.2px;
  text-align: left;
  cursor: pointer;
  transition: color 0.2s;
}

.faq__question:hover,
.faq__item--open .faq__question {
  color: var(--gold);
}

.faq__question svg {
  flex-shrink: 0;
  width: 16px;
  height: 16px;
  color: var(--gold);
}

/* Abre/fecha com animação de altura (truque do grid 0fr → 1fr) */
.faq__answer {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.4s ease;
}

.faq__item--open .faq__answer {
  grid-template-rows: 1fr;
}

.faq__answer-inner {
  min-height: 0;
  overflow: hidden;
}

.faq__answer-text {
  padding: 0 35px 15px;
  color: var(--text);
  font-size: 16px;
  font-weight: 300;
  line-height: 1.7;
}

.faq__answer-text :deep(p) {
  margin: 0 0 14.4px;
}

.faq__answer-text :deep(b) {
  font-weight: 700;
}

/* Resposta fechada não pode receber foco nem ser lida */
.faq__item:not(.faq__item--open) .faq__answer-inner {
  visibility: hidden;
  transition: visibility 0s 0.4s;
}

/* ---------- Animação de entrada (slideInUp do Elementor: 1.25s ease) ---------- */
.reveal {
  visibility: hidden;
}

.reveal--in {
  visibility: visible;
  animation: slide-in-up 1.25s ease both;
}

@keyframes slide-in-up {
  from {
    visibility: visible;
    transform: translate3d(0, 100%, 0);
  }
  to {
    transform: translate3d(0, 0, 0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .reveal {
    visibility: visible;
  }

  .reveal--in {
    animation: none;
  }

  .faq__answer {
    transition: none;
  }
}

/* ---------- Tablet ---------- */
@media (max-width: 1024px) {
  .faq {
    padding: 60px 0;
  }

  .faq__tab {
    padding: 12px 22px;
    font-size: 14px;
    line-height: 22px;
  }
}

/* ---------- Mobile ---------- */
@media (max-width: 767px) {
  .faq {
    padding: 40px 0 60px;
  }

  .faq__inner {
    padding-inline: 10px;
  }

  .faq__title {
    margin-bottom: 24px;
    font-size: 28px;
  }

  .faq__tabs {
    gap: 8px;
  }

  /* card com a mesma largura das abas */
  .faq__panel {
    padding: 10px 0 0;
  }

  .faq__tab {
    flex: 1 1 100%;
    padding: 12px 16px;
    font-size: 14px;
    line-height: 20px;
  }

  .faq__question {
    padding: 20px;
  }

  .faq__answer-text {
    padding: 0 20px 12px;
    font-size: 14px;
  }
}
</style>
