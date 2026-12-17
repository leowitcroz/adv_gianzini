<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref } from 'vue'
import Swiper from 'swiper'
import { A11y, Autoplay } from 'swiper/modules'
import 'swiper/css'
import '@fontsource/poppins/400.css'
import '@fontsource/poppins/600.css'
import googleIcon from '@/assets/reviews/google.svg'
import starIcon from '@/assets/reviews/star.svg'
import verifiedIcon from '@/assets/reviews/verified.svg'
import { googleRating, reviews, timeAgo } from '@/data/reviews'

const swiperEl = ref<HTMLElement | null>(null)
const textEls = ref<HTMLElement[]>([])

const isBeginning = ref(true)
const isEnd = ref(false)
const activeIndex = ref(0)
const perView = ref(1)

// "Leia mais" só aparece quando o texto passa de 4 linhas
const clamped = reactive(new Set<number>())
const expanded = reactive(new Set<number>())

let swiper: Swiper | null = null
let resizeObserver: ResizeObserver | undefined

// Linha de progresso do celular (no lugar das setas)
const lineDot = computed(() => ({
  left: `${(activeIndex.value / reviews.length) * 100}%`,
  width: `${(perView.value / reviews.length) * 100}%`,
}))

function syncState(s: Swiper) {
  isBeginning.value = s.isBeginning
  isEnd.value = s.isEnd
  activeIndex.value = s.activeIndex
  perView.value = Number(s.params.slidesPerView) || 1
}

function measureClamp() {
  textEls.value.forEach((el, i) => {
    if (expanded.has(i)) return
    if (el.scrollHeight > el.clientHeight + 1) clamped.add(i)
    else clamped.delete(i)
  })
}

function toggleText(i: number) {
  if (expanded.has(i)) expanded.delete(i)
  else expanded.add(i)
}

onMounted(() => {
  if (!swiperEl.value) return

  // Comportamento do widget original: avança 1 avaliação a cada 6s,
  // pausa com o mouse em cima e volta ao início depois da última.
  swiper = new Swiper(swiperEl.value, {
    modules: [Autoplay, A11y],
    rewind: true,
    speed: 500,
    autoplay: { delay: 6000, disableOnInteraction: false, pauseOnMouseEnter: true },
    slidesPerView: 1,
    breakpoints: {
      600: { slidesPerView: 2 },
      900: { slidesPerView: 3 },
      1280: { slidesPerView: 4 },
    },
    a11y: {
      prevSlideMessage: 'Avaliação anterior',
      nextSlideMessage: 'Próxima avaliação',
      slideLabelMessage: 'Avaliação {{index}} de {{slidesLength}}',
    },
    on: {
      init: syncState,
      slideChange: syncState,
      breakpoint: syncState,
      resize: syncState,
    },
  })
  syncState(swiper)

  // Fonte Poppins pode chegar depois: mede de novo quando carregar
  nextTick(measureClamp)
  document.fonts?.ready.then(measureClamp)
  resizeObserver = new ResizeObserver(measureClamp)
  resizeObserver.observe(swiperEl.value)
})

onBeforeUnmount(() => {
  resizeObserver?.disconnect()
  swiper?.destroy()
})
</script>

<template>
  <section id="avaliacoes" class="reviews" aria-labelledby="reviews-title">
    <div class="reviews__inner container">
      <h2 id="reviews-title" class="reviews__title">
        O escritório tem nota {{ googleRating }} no ranking do Google e os clientes recomendam os
        nossos serviços.
      </h2>
      <p class="reviews__subtitle">
        Histórias reais de pessoas que tiveram seus direitos defendidos com dedicação e estratégia.
      </p>

      <div class="reviews__slider">
        <button
          v-show="!isBeginning"
          class="reviews__arrow reviews__arrow--prev"
          type="button"
          aria-label="Avaliação anterior"
          @click="swiper?.slidePrev()"
        ></button>

        <div ref="swiperEl" class="swiper reviews__swiper">
          <div class="swiper-wrapper">
            <div v-for="(review, i) in reviews" :key="review.name" class="swiper-slide">
              <article class="review">
                <header class="review__header">
                  <img
                    class="review__avatar"
                    :src="review.avatar"
                    alt=""
                    width="40"
                    height="40"
                    loading="lazy"
                  />
                  <div class="review__who">
                    <h3 class="review__name" :title="review.name">{{ review.name }}</h3>
                    <time class="review__date" :datetime="review.date">
                      {{ timeAgo(review.date) }}
                    </time>
                  </div>
                  <img
                    class="review__platform"
                    :src="googleIcon"
                    alt="Google"
                    title="Publicado em Google"
                    width="20"
                    height="20"
                  />
                </header>

                <div class="review__stars" role="img" :aria-label="`Nota ${review.rating} de 5`">
                  <img
                    v-for="n in review.rating"
                    :key="n"
                    :src="starIcon"
                    alt=""
                    width="17"
                    height="17"
                  />
                  <img
                    class="review__verified"
                    :src="verifiedIcon"
                    alt=""
                    title="Avaliação verificada do Google"
                    width="15"
                    height="15"
                  />
                </div>

                <p
                  ref="textEls"
                  class="review__text"
                  :class="{ 'review__text--open': expanded.has(i) }"
                >
                  {{ review.text }}
                </p>

                <button
                  class="review__more"
                  :class="{ 'review__more--hidden': !clamped.has(i) && !expanded.has(i) }"
                  type="button"
                  :aria-expanded="expanded.has(i)"
                  :tabindex="clamped.has(i) || expanded.has(i) ? 0 : -1"
                  @click="toggleText(i)"
                >
                  {{ expanded.has(i) ? 'Esconder' : 'Leia mais' }}
                </button>
              </article>
            </div>
          </div>
        </div>

        <button
          v-show="!isEnd"
          class="reviews__arrow reviews__arrow--next"
          type="button"
          aria-label="Próxima avaliação"
          @click="swiper?.slideNext()"
        ></button>

        <div class="reviews__line" aria-hidden="true">
          <span class="reviews__line-dot" :style="lineDot"></span>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.reviews__inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-block: 112px;
}

.reviews__title {
  width: 67%;
  margin: 0 0 20px;
  color: var(--navy);
  font-family: var(--font-heading);
  font-size: 42px;
  font-weight: 500;
  line-height: 52px;
  text-align: center;
}

.reviews__subtitle {
  margin: 0;
  color: var(--text);
  font-size: 16px;
  line-height: 24px;
  text-align: center;
}

/* ---------- Carrossel ---------- */
.reviews__slider {
  position: relative;
  width: calc(100% - 20px);
  margin: 44px 0 25px;
  font-family: Poppins, var(--font-base);
}

/* Espaço em cima para o card subir 5px no hover sem ser cortado */
.reviews__swiper {
  margin-inline: 8px;
  padding: 5px 0 1px;
}

/* Cards alinhados pelo topo: "Leia mais" só aumenta o card aberto */
.reviews__swiper :deep(.swiper-wrapper) {
  align-items: flex-start;
}

.swiper-slide {
  height: auto;
  padding-inline: 8px;
}

.review {
  display: flex;
  flex-direction: column;
  padding: 20px;
  border-radius: 12px;
  background: #f4f4f4;
  color: #000;
  font-size: 14px;
  line-height: 1.4;
  transition: transform 0.3s ease;
}

.review:hover {
  transform: translateY(-5px);
}

.review__header {
  position: relative;
  display: flex;
  align-items: center;
}

.review__avatar {
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  margin-right: 15px;
  border-radius: 50%;
  object-fit: cover;
}

.review__who {
  min-width: 0;
}

.review__name {
  overflow: hidden;
  margin: 0;
  padding-right: 25px;
  font-size: 15px;
  font-weight: 600;
  line-height: 21px;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.review__date {
  display: block;
  color: #6b6b6b;
  font-size: 13px;
  line-height: 18.2px;
}

.review__platform {
  position: absolute;
  top: 0;
  right: 0;
  width: 20px;
  height: 20px;
}

.review__stars {
  display: flex;
  align-items: center;
  margin: 11px 0;
  line-height: 17px;
}

.review__stars img {
  width: 17px;
  height: 17px;
  margin-right: 1px;
}

.review__stars .review__verified {
  width: 15px;
  height: 15px;
  margin: 0 0 0 7px;
}

/* 4 linhas fixas: todos os cards ficam com a mesma altura */
.review__text {
  display: -webkit-box;
  overflow: hidden;
  min-height: 87px;
  margin: 0;
  font-size: 15px;
  line-height: 1.45;
  white-space: pre-line;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 4;
  line-clamp: 4;
}

.review__text--open {
  display: block;
  -webkit-line-clamp: unset;
  line-clamp: none;
}

.review__more {
  align-self: flex-start;
  padding: 8px 0 0;
  border: 0;
  background: none;
  color: rgba(0, 0, 0, 0.5);
  font: inherit;
  font-size: 13.5px;
  line-height: 20px;
  cursor: pointer;
}

.review__more:hover {
  color: #000;
}

/* Some mas guarda o espaço, para os cards terem a mesma altura */
.review__more--hidden {
  visibility: hidden;
}

/* ---------- Setas (círculo branco; escuro no hover) ---------- */
.reviews__arrow {
  position: absolute;
  top: 50%;
  z-index: 2;
  width: 30px;
  height: 30px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: var(--white);
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.08);
  color: #575757;
  cursor: pointer;
  transform: translateY(-50%);
  transition:
    background-color 0.2s ease-out,
    color 0.2s ease-out,
    box-shadow 0.2s ease-out;
}

.reviews__arrow::before {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 9px;
  height: 9px;
  border: solid currentColor;
  border-width: 0 0 2px 2px;
}

.reviews__arrow--prev {
  left: 1px;
}

.reviews__arrow--prev::before {
  transform: translate(-30%, -50%) rotate(45deg);
}

.reviews__arrow--next {
  right: 1px;
}

.reviews__arrow--next::before {
  transform: translate(-70%, -50%) rotate(-135deg);
}

.reviews__arrow:hover,
.reviews__arrow:focus-visible {
  background: #4d4d4d;
  box-shadow: 0 5px 25px rgba(0, 0, 0, 0.05);
  color: var(--white);
}

/* Linha de progresso: só no celular */
.reviews__line {
  display: none;
  position: relative;
  width: 150px;
  height: 3px;
  margin: 20px auto 0;
  overflow: hidden;
  border-radius: 3px;
  background: rgba(87, 87, 87, 0.35);
}

.reviews__line-dot {
  position: absolute;
  top: 0;
  height: 100%;
  border-radius: 3px;
  background: #575757;
  transition: left 0.5s ease;
}

@media (prefers-reduced-motion: reduce) {
  .review,
  .reviews__line-dot {
    transition: none;
  }
}

/* ---------- Tablet: sem setas (arrasta com o dedo) ---------- */
@media (max-width: 899px) {
  .reviews__arrow {
    display: none;
  }
}

/* ---------- Mobile ---------- */
@media (max-width: 767px) {
  .reviews__slider {
    width: 100%;
  }

  .reviews__swiper {
    margin-inline: 0;
  }

  .reviews__title {
    width: 100%;
    font-size: 23px;
    line-height: 27.6px;
  }
}

@media (max-width: 599px) {
  .reviews__line {
    display: block;
  }
}
</style>
