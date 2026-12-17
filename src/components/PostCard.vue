<script setup lang="ts">
import { formatPostDate, type Post } from '@/data/posts'

// Card de publicação: usado no carrossel da home e na página /blog
defineProps<{ post: Post }>()
</script>

<template>
  <article class="post">
    <a
      class="post__thumb"
      :href="post.url"
      target="_blank"
      rel="noopener"
      tabindex="-1"
      aria-hidden="true"
    >
      <img :src="post.image" alt="" loading="lazy" />
    </a>

    <div class="post__body">
      <h3 class="post__title">
        <a :href="post.url" target="_blank" rel="noopener">{{ post.title }}</a>
      </h3>
      <p class="post__excerpt">{{ post.excerpt }}</p>
    </div>

    <footer class="post__meta">
      <time :datetime="post.date">{{ formatPostDate(post.date) }}</time>
      <span class="post__sep" aria-hidden="true">•</span>
      <span>Nenhum comentário</span>
    </footer>
  </article>
</template>

<style scoped>
.post {
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
  border-radius: 3px;
  background: var(--white);
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.15);
  transition: box-shadow 0.25s;
}

.post:hover {
  box-shadow: 0 0 30px rgba(0, 0, 0, 0.15);
}

.post__thumb {
  display: block;
  aspect-ratio: 427 / 282;
  overflow: hidden;
}

.post__thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* O espaço de baixo (44px) é o do "Leia mais" invisível do original */
.post__body {
  flex: 1;
  padding: 39px 30px 44px;
}

.post__title {
  margin: 0 0 25px;
  font-family: var(--font-heading);
  font-size: 21px;
  font-weight: 500;
  line-height: 1.5;
}

.post__title a {
  color: var(--navy);
  text-decoration: none;
  transition: color 0.2s;
}

.post__title a:hover,
.post__title a:focus-visible {
  color: var(--link-hover-blue);
}

.post__excerpt {
  margin: 0;
  color: #777;
  font-size: 14px;
  line-height: 1.5;
}

.post__meta {
  padding: 15px 30px;
  border-top: 1px solid #eaeaea;
  color: #adadad;
  font-size: 12px;
  line-height: 1.3;
}

.post__sep {
  margin-inline: 5px;
}

@media (prefers-reduced-motion: reduce) {
  .post,
  .post__title a {
    transition: none;
  }
}

@media (max-width: 767px) {
  .post__thumb {
    aspect-ratio: 2 / 1;
  }
}
</style>
