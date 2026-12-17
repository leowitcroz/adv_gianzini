<script setup lang="ts">
import BaseIcon from './BaseIcon.vue'
import { team } from '@/data/team'
import { whatsappLink } from '@/data/site'
</script>

<template>
  <section id="equipe" class="team">
    <div class="container">
      <h2 class="team__title">Advogados &amp; Advogados Parceiros</h2>

      <div class="team__grid">
        <article v-for="lawyer in team" :key="lawyer.name" class="lawyer">
          <img
            class="lawyer__photo"
            :src="lawyer.photo"
            :alt="lawyer.name"
            width="364"
            height="408"
            loading="lazy"
          />

          <h3 class="lawyer__name">{{ lawyer.name }}</h3>

          <ul class="lawyer__list">
            <li v-for="(item, i) in lawyer.credentials" :key="i">
              <BaseIcon name="check-circle" />
              <!-- Conteúdo fixo de src/data/team.ts (só <b>) -->
              <span v-html="item"></span>
            </li>
          </ul>

          <a
            class="lawyer__cta"
            :href="whatsappLink(lawyer.whatsapp)"
            target="_blank"
            rel="noopener"
          >
            <BaseIcon name="whatsapp" />
            <span>Fale com advogado agora</span>
          </a>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.team {
  padding: 10px 0 50px;
}

.team__title {
  margin: 0 0 20px;
  color: var(--navy);
  font-family: var(--font-heading);
  font-size: var(--fs-section);
  font-weight: 400;
  line-height: 1.2;
  letter-spacing: 0.2px;
  text-align: center;
}

/* Dois cards de 466px centralizados, 20px entre eles, mesma altura */
.team__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 466px));
  justify-content: center;
  gap: 20px;
}

.lawyer {
  display: flex;
  flex-direction: column;
  padding: 40px;
  border-radius: var(--r-card);
  box-shadow: var(--shadow-card);
}

.lawyer__photo {
  display: block;
  width: 305px;
  max-width: 100%;
  height: auto;
  margin: 0 auto 20px;
  border-radius: var(--r-card);
}

.lawyer__name {
  margin: 0 0 19px;
  color: var(--navy);
  font-size: 29px;
  font-weight: 400;
  line-height: 1.5;
  text-align: center;
}

.lawyer__list {
  margin: 0 0 24px;
  padding: 0;
  list-style: none;
}

.lawyer__list li {
  display: flex;
  align-items: flex-start;
  gap: 5px;
  padding-bottom: 5.5px;
  margin-bottom: 6px;
  color: var(--text);
  font-size: 13px;
  line-height: 24px;
}

.lawyer__list li:last-child {
  margin-bottom: 0;
}

.lawyer__list svg {
  flex-shrink: 0;
  width: 17px;
  height: 17px;
  margin-top: 4px;
  color: var(--text);
}

.lawyer__list :deep(b) {
  font-weight: 700;
}

/* Botão em caixinha, sempre na base do card (os dois ficam alinhados) */
.lawyer__cta {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: auto;
  padding: 14px 20px;
  border: 1.5px solid var(--navy);
  border-radius: 10px;
  color: var(--navy);
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.6px;
  line-height: 20px;
  text-decoration: none;
  text-transform: uppercase;
  transition:
    background-color 0.25s,
    color 0.25s,
    box-shadow 0.25s,
    transform 0.25s;
}

.lawyer__cta svg {
  flex-shrink: 0;
  width: 18px;
  height: 18px;
}

.lawyer__cta:hover,
.lawyer__cta:focus-visible {
  background: var(--navy);
  color: var(--white);
  box-shadow: 0 8px 20px rgba(5, 29, 65, 0.25);
  transform: translateY(-2px);
}

/* ---------- Mobile: um card por linha ---------- */
@media (max-width: 767px) {
  .team__grid {
    grid-template-columns: minmax(0, 466px);
  }

  .lawyer {
    padding: 30px 24px;
  }

  .lawyer__name {
    font-size: 24px;
  }
}
</style>
