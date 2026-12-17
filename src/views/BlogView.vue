<script setup lang="ts">
import bannerImage from '@/assets/blog-banner.webp'
import PostCard from '@/components/PostCard.vue'
import { posts } from '@/data/posts'
</script>

<template>
  <!-- Página "Publicações" (/blog): banner + grade com todos os posts -->
  <section class="banner" :style="{ '--banner-image': `url(${bannerImage})` }">
    <div class="banner__inner container">
      <h1 class="banner__title">Conteúdo Especializado em Direito Imobiliário</h1>
      <p class="banner__text">Fique por dentro das nossas atualizações. Acompanhe por aqui.</p>
    </div>
  </section>

  <section class="posts" aria-label="Publicações">
    <div class="container">
      <ul class="posts__grid">
        <li v-for="post in posts" :key="post.url">
          <PostCard :post="post" />
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped>
/* ---------- Banner (foto com a mesma camada azul do hero) ---------- */
.banner {
  position: relative;
  isolation: isolate;
  display: flex;
  align-items: center;
  min-height: 351px;
  background: var(--navy) var(--banner-image) center top / cover no-repeat;
}

.banner::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background: var(--navy);
  opacity: 0.73;
}

.banner__inner {
  padding-block: 40px;
  text-align: center;
}

/* O original usa Times New Roman neste título */
.banner__title {
  margin: 0;
  color: var(--white);
  font-family: 'Times New Roman', Times, serif;
  font-size: 49px;
  font-weight: 500;
  line-height: 1.5;
}

.banner__text {
  margin: 19px 0 0;
  color: rgba(255, 255, 255, 0.76);
  font-size: 18px;
  line-height: 24px;
}

/* ---------- Grade de posts (3 / 2 / 1 colunas, como no original) ---------- */
.posts {
  padding-block: 80px;
}

.posts__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 35px 30px;
  margin: 0;
  padding: 0;
  list-style: none;
}

@media (max-width: 1024px) {
  .posts__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 767px) {
  .banner {
    min-height: 280px;
  }

  .banner__title {
    font-size: 32px;
    line-height: 1.3;
  }

  .banner__text {
    font-size: 16px;
  }

  .posts {
    padding-block: 50px;
  }

  .posts__grid {
    grid-template-columns: 1fr;
  }
}
</style>
