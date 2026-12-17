<script setup lang="ts">
import BaseIcon from './BaseIcon.vue'
import photo from '@/assets/por-que.webp'
import { whatsappLink } from '@/data/site'

const reasons = [
  'Advocacia Humanizada',
  'Resolução de problemas com ética, profissionalismo, estratégia e agilidade.',
  'Atuação focada em prevenção, resultados e inclusão.',
  'Contato direto com o advogado do seu caso.',
  'Análise do problema e da situação com estratégia específica e personalizada para cada caso.',
  'Objetivamos o fazer valer e o cumprimento do seu direito com seriedade, ética e agilidade.',
  'Advogados especialistas em Direito imobiliário, Direito do Trabalho e Direito da PcD',
  'Com anos de Experiência nas áreas, entregamos atendimento de qualidade aos nossos clientes.',
]
</script>

<template>
  <section id="por-que" class="why">
    <div class="container why__grid">
      <div class="why__text">
        <h2 class="why__title">Por Que Nos Escolher?</h2>

        <ul class="why__list">
          <li v-for="reason in reasons" :key="reason">
            <BaseIcon name="check-circle" />
            <span>{{ reason }}</span>
          </li>
        </ul>

        <a class="why__cta shine" :href="whatsappLink()" target="_blank" rel="noopener">
          <BaseIcon name="phone-square" />
          <span>Fale conosco</span>
        </a>
      </div>

      <div class="why__media">
        <img
          :src="photo"
          alt="Dr. Marcelo Gianezini na recepção do escritório"
          width="621"
          height="931"
          loading="lazy"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.why {
  padding-block: 90px;
  background: var(--bg-gray-3);
}

/* Duas colunas de 650px (10px de respiro cada), texto centralizado na altura */
.why__grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
}

.why__text,
.why__media {
  padding-inline: 10px;
}

.why__title {
  margin: 0 0 21px;
  color: var(--navy);
  font-family: var(--font-heading);
  font-size: var(--fs-section);
  font-weight: 400;
  line-height: 1.2;
  letter-spacing: 0.2px;
}

.why__list {
  margin: 0 0 30px;
  padding: 0;
  list-style: none;
}

.why__list li {
  display: flex;
  align-items: flex-start;
  gap: 5px;
  color: var(--text);
  font-size: 16px;
  line-height: 24px;
}

.why__list svg {
  flex-shrink: 0;
  width: 14px;
  height: 14px;
  margin-top: 1px;
  margin-right: 4px;
  color: var(--navy);
}

/* Botão pequeno com gradiente e brilho (CTA pequeno do design system) */
.why__cta {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  padding: 19px;
  overflow: hidden;
  border-radius: 6px;
  background: var(--grad-cta);
  color: var(--white);
  font-size: 12px;
  font-weight: 700;
  line-height: 18px;
  text-decoration: none;
  text-transform: uppercase;
  transition: box-shadow 0.2s;
}

.why__cta svg {
  width: 12px;
  height: 12px;
}

.why__cta:hover {
  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.25);
}

.why__media img {
  display: block;
  width: 514px;
  max-width: 100%;
  height: auto;
  margin-inline: auto;
  border-radius: var(--r-card);
}

/* ---------- Tablet e mobile: uma coluna, foto embaixo ---------- */
@media (max-width: 1024px) {
  .why {
    padding-block: 60px;
  }

  .why__grid {
    grid-template-columns: 1fr;
    gap: 40px;
  }
}

@media (max-width: 767px) {
  .why {
    padding-block: 40px;
  }

  .why__cta {
    width: 100%;
    justify-content: center;
  }
}
</style>
