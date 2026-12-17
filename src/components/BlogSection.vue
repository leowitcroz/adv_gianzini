<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import Swiper from 'swiper'
import { A11y, Autoplay, Navigation, Pagination } from 'swiper/modules'
import 'swiper/css'
import BaseIcon from './BaseIcon.vue'
import PostCard from './PostCard.vue'
import { posts } from '@/data/posts'

const swiperEl = ref<HTMLElement | null>(null)
const prevEl = ref<HTMLButtonElement | null>(null)
const nextEl = ref<HTMLButtonElement | null>(null)
const paginationEl = ref<HTMLElement | null>(null)

let swiper: Swiper | null = null

onMounted(() => {
  if (!swiperEl.value) return

  // Colunas iguais à grade do original: 3 no desktop, 2 no tablet, 1 no celular
  swiper = new Swiper(swiperEl.value, {
    modules: [Navigation, Pagination, Autoplay, A11y],
    rewind: true,
    speed: 500,
    autoplay: { delay: 5000, disableOnInteraction: true, pauseOnMouseEnter: true },
    slidesPerView: 1,
    spaceBetween: 30,
    breakpoints: {
      768: { slidesPerView: 2 },
      1025: { slidesPerView: 3 },
    },
    navigation: { prevEl: prevEl.value, nextEl: nextEl.value },
    pagination: { el: paginationEl.value, clickable: true },
    a11y: {
      prevSlideMessage: 'Publicação anterior',
      nextSlideMessage: 'Próxima publicação',
      paginationBulletMessage: 'Ir para a publicação {{index}}',
    },
  })
})

onBeforeUnmount(() => swiper?.destroy())
</script>

<template>
  <section id="publicacoes" class="blog" aria-labelledby="blog-title">
    <div class="container">
      <h2 id="blog-title" class="blog__title">Fique por dentro das nossas atualizações.</h2>

      <div class="blog__carousel">
        <button
          ref="prevEl"
          class="blog__arrow blog__arrow--prev"
          type="button"
          aria-label="Publicação anterior"
        >
          <BaseIcon name="chevron-left" />
        </button>

        <div ref="swiperEl" class="swiper blog__swiper">
          <div class="swiper-wrapper">
            <div v-for="post in posts" :key="post.url" class="swiper-slide">
              <PostCard :post="post" />
            </div>
          </div>
        </div>

        <button
          ref="nextEl"
          class="blog__arrow blog__arrow--next"
          type="button"
          aria-label="Próxima publicação"
        >
          <BaseIcon name="chevron-right" />
        </button>

        <div ref="paginationEl" class="blog__pagination"></div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.blog {
  padding: 120px 0 80px;
}

.blog__title {
  width: 87%;
  margin: 0 auto 80px;
  color: var(--navy);
  font-family: var(--font-heading);
  font-size: 51.2px;
  font-weight: 500;
  letter-spacing: 0.2px;
  line-height: 1.2;
  text-align: center;
}

/* ---------- Carrossel ---------- */
.blog__carousel {
  position: relative;
}

/* Respiro para a sombra dos cards não ser cortada. São 15px nas laterais,
   menos que os 30px entre cards: o card seguinte continua escondido. */
.blog__swiper {
  margin: -20px -15px 0;
  padding: 20px 15px 30px;
}

.swiper-slide {
  height: auto;
}

/* Setas e bolinhas no mesmo estilo do carrossel de serviços */
.blog__arrow {
  position: absolute;
  top: 50%;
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
  transition: color 0.2s;
}

.blog__arrow:hover {
  color: var(--nav-link-hover);
}

.blog__arrow :deep(svg) {
  width: 100%;
  height: 100%;
}

.blog__arrow--prev {
  left: -32px;
}

.blog__arrow--next {
  right: -32px;
}

.blog__pagination {
  display: flex;
  justify-content: center;
  margin-top: 4px;
}

.blog__pagination :deep(.swiper-pagination-bullet) {
  width: 6px;
  height: 6px;
  margin: 0 6px;
  border-radius: 50%;
  background: var(--black);
  opacity: 0.2;
  cursor: pointer;
  transition: opacity 0.2s;
}

.blog__pagination :deep(.swiper-pagination-bullet-active) {
  opacity: 1;
}


/* ---------- Mobile: sem setas (arrasta com o dedo) ---------- */
@media (max-width: 767px) {
  .blog__title {
    font-size: 30.4px;
  }

  .blog__arrow {
    display: none;
  }
}
</style>
