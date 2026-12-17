<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import Swiper from 'swiper'
import { A11y, Autoplay, Navigation, Pagination } from 'swiper/modules'
import 'swiper/css'
import BaseIcon from './BaseIcon.vue'
import ServiceModal from './ServiceModal.vue'
import { services, type Service } from '@/data/services'

const swiperEl = ref<HTMLElement | null>(null)
const prevEl = ref<HTMLButtonElement | null>(null)
const nextEl = ref<HTMLButtonElement | null>(null)
const paginationEl = ref<HTMLElement | null>(null)

const selected = ref<Service | null>(null)

let swiper: Swiper | null = null

onMounted(() => {
  if (!swiperEl.value) return

  // Mesma configuração do site original (Elementor usa Swiper também)
  swiper = new Swiper(swiperEl.value, {
    modules: [Navigation, Pagination, Autoplay, A11y],
    loop: true,
    speed: 500,
    autoplay: { delay: 5000, disableOnInteraction: true },
    slidesPerView: 1,
    spaceBetween: 10,
    breakpoints: {
      767: { slidesPerView: 2 },
      1024: { slidesPerView: 3 },
    },
    navigation: { prevEl: prevEl.value, nextEl: nextEl.value },
    pagination: { el: paginationEl.value, clickable: true },
    a11y: {
      prevSlideMessage: 'Serviço anterior',
      nextSlideMessage: 'Próximo serviço',
      paginationBulletMessage: 'Ir para o serviço {{index}}',
    },
  })
})

onBeforeUnmount(() => swiper?.destroy())

function openService(service: Service) {
  swiper?.autoplay?.stop()
  selected.value = service
}
</script>

<template>
  <section id="atuacao" class="services">
    <header class="services__head">
      <p class="services__eyebrow">Áreas de atuação</p>
      <h2 class="services__title">Nossos Serviços</h2>
      <p class="services__subtitle">Algumas das nossas principais soluções jurídicas</p>
    </header>

    <div class="services__carousel">
      <button ref="prevEl" class="services__arrow services__arrow--prev" type="button">
        <BaseIcon name="chevron-left" />
      </button>

      <div ref="swiperEl" class="swiper">
        <div class="swiper-wrapper">
          <div v-for="service in services" :key="service.id" class="swiper-slide">
            <article class="card">
              <div class="card__bg" aria-hidden="true">
                <img :src="service.image" alt="" loading="lazy" />
              </div>
              <div class="card__overlay" aria-hidden="true"></div>

              <div class="card__content">
                <h3 class="card__title">{{ service.title }}</h3>
                <p class="card__text">{{ service.summary }}</p>
                <button class="card__btn" type="button" @click="openService(service)">
                  SAIBA MAIS
                </button>
              </div>
            </article>
          </div>
        </div>
      </div>

      <button ref="nextEl" class="services__arrow services__arrow--next" type="button">
        <BaseIcon name="chevron-right" />
      </button>

      <div ref="paginationEl" class="services__pagination"></div>
    </div>

    <ServiceModal :service="selected" @close="selected = null" />
  </section>
</template>

<style scoped>
.services {
  padding: 90px 0 80px;
  background: var(--bg-gray-1);
}

/* ---------- Cabeçalho da seção ---------- */
.services__head {
  max-width: 1000px;
  margin: 0 auto 34px;
  padding-inline: 20px;
  text-align: center;
}

.services__eyebrow {
  margin: 0 0 15px;
  color: var(--navy);
  font-size: 16px;
  line-height: 24px;
  text-transform: uppercase;
}

.services__title {
  margin: 0 0 20px;
  color: var(--navy);
  font-size: 43px;
  font-weight: 600;
  line-height: 1.5;
}

.services__subtitle {
  max-width: 656px;
  margin: 0 auto;
  color: var(--text);
  font-size: 22px;
  line-height: 24px;
}

/* ---------- Carrossel ---------- */
.services__carousel {
  position: relative;
  width: min(1540px, calc(100% - 100px));
  margin-inline: auto;
}

/* Cada slide tem 10px de respiro: entre cards fica 10 + 10 + 10 = 30px */
.swiper-slide {
  height: auto;
  padding: 10px;
}

.services__arrow {
  position: absolute;
  top: calc(50% - 12px);
  z-index: 2;
  display: inline-flex;
  width: 25px;
  height: 25px;
  padding: 0;
  border: 0;
  background: none;
  color: var(--black);
  cursor: pointer;
  transform: translateY(-50%);
}

.services__arrow svg {
  width: 100%;
  height: 100%;
}

.services__arrow--prev {
  left: -30px;
}

.services__arrow--next {
  right: -30px;
}

/* Bolinhas (geradas pelo Swiper, por isso :deep) */
.services__pagination {
  display: flex;
  justify-content: center;
  margin-top: 6px;
}

.services__pagination :deep(.swiper-pagination-bullet) {
  width: 6px;
  height: 6px;
  margin: 0 6px;
  border-radius: 50%;
  background: var(--black);
  opacity: 0.2;
  cursor: pointer;
  transition: opacity 0.2s;
}

.services__pagination :deep(.swiper-pagination-bullet-active) {
  opacity: 1;
}

/* ---------- Card ---------- */
.card {
  position: relative;
  display: flex;
  height: 100%;
  min-height: 469px;
  overflow: hidden;
  border-radius: var(--r-card);
  color: var(--white);
  isolation: isolate;
}

.card__bg {
  position: absolute;
  inset: 0;
  z-index: -2;
}

.card__bg img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 1.5s;
}

.card__overlay {
  position: absolute;
  inset: 0;
  z-index: -1;
  background: var(--card-overlay);
  transition: background-color 1.5s;
}

/* Conteúdo alinhado embaixo, centralizado */
.card__content {
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: center;
  justify-content: flex-end;
  padding: 35px;
  text-align: center;
}

.card__title,
.card__text,
.card__btn {
  transition: transform 1s;
}

.card__title {
  margin: 0 0 14px;
  font-size: 27px;
  font-weight: 600;
  line-height: 1.5;
}

.card__text {
  margin: 0 0 15px;
  font-size: 14px;
  line-height: 24px;
}

.card__btn {
  padding: 16px 32px;
  border: 2px solid var(--white);
  border-radius: var(--r-card);
  background: transparent;
  color: var(--white);
  font: inherit;
  font-size: 19.2px;
  font-weight: 500;
  line-height: 28.8px;
  cursor: pointer;
  transition:
    transform 1s,
    background-color 0.3s,
    color 0.3s;
}

.card__btn:hover,
.card__btn:focus-visible {
  background: var(--white);
  color: var(--navy);
}

/* Hover do card: foto aproxima, camada clareia, conteúdo cresce */
.card:hover .card__bg img,
.card:focus-within .card__bg img {
  transform: scale(1.2);
}

.card:hover .card__overlay,
.card:focus-within .card__overlay {
  background-color: rgba(0, 0, 0, 0.3);
}

.card:hover .card__title,
.card:hover .card__text,
.card:hover .card__btn,
.card:focus-within .card__title,
.card:focus-within .card__text,
.card:focus-within .card__btn {
  transform: scale(1.1);
}

@media (prefers-reduced-motion: reduce) {
  .card__bg img,
  .card__title,
  .card__text,
  .card__btn {
    transition: none;
  }
}

/* ---------- Tablet ---------- */
@media (max-width: 1024px) {
  .services {
    padding: 60px 0;
  }

  .services__title {
    font-size: 26px;
  }
}

/* ---------- Mobile ---------- */
@media (max-width: 767px) {
  .services {
    padding: 40px 0;
  }

  .services__title {
    font-size: 22px;
  }

  .services__subtitle {
    font-size: 15px;
  }

  .services__carousel {
    width: calc(100% - 60px);
  }

  .services__arrow--prev {
    left: -26px;
  }

  .services__arrow--next {
    right: -26px;
  }

  .card {
    min-height: 420px;
  }

  .card__content {
    padding: 24px;
  }

  .card__title {
    font-size: 21px;
    line-height: 1.3;
  }

  .card__text {
    font-size: 13px;
    line-height: 20px;
  }

  .card__btn {
    padding: 12px 24px;
    font-size: 16px;
    line-height: 24px;
  }
}
</style>
