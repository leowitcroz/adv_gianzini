<script setup lang="ts">
import BaseIcon from './BaseIcon.vue'
import photo from '@/assets/quem-somos.webp'
import { site, whatsappLink } from '@/data/site'
</script>

<template>
  <section id="quemsomos" class="about">
    <div class="container about__grid">
      <div class="about__text">
        <h2 class="about__title">Quem somos</h2>

        <p>
          <strong>
            O Escritório Gianezini Advocacia e consultoria jurídica foi fundado pelo Doutor Marcelo
            Gianezini
          </strong>
          com a intenção de proporcionar clareza, conhecimento e voz àqueles que se sentem
          injustiçados e que tenham tido seus direitos ameaçados ou violados.
        </p>

        <p>
          O Escritório conta com profissionais com amplo conhecimento na
          <strong>elaboração e análise de contratos</strong>, se destacando por oferecer atendimento
          ágil e <strong>segurança jurídica e soluções personalizadas</strong> para empresas e
          pessoas físicas.
        </p>

        <p>
          <strong>
            Oferecemos atendimento jurídico personalizado e estratégico, com foco na excelência
            técnica e na resolução definitiva de conflitos. Cada caso é tratado com dedicação
            singular, garantindo soluções eficazes e resultados que constroem a reputação do
            escritório como referência em advocacia comprometida e humanizada.
          </strong>
        </p>

        <a class="btn-cta shine about__cta" :href="whatsappLink()" target="_blank" rel="noopener">
          <BaseIcon name="whatsapp" />
          <span>Fale com o advogado agora</span>
        </a>
      </div>

      <div class="about__media">
        <img
          :src="photo"
          :alt="`Dr. Marcelo Gianezini no escritório da ${site.name}`"
          width="1200"
          height="800"
          loading="lazy"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.about {
  margin-bottom: 80px;
  padding-block: 80px;
  background: var(--bg-gray-2);
}

/* Duas colunas de 650px com 10px de respiro cada (20px entre elas) */
.about__grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  align-items: center;
}

.about__text,
.about__media {
  padding: 10px;
}

.about__title {
  margin: 0 0 20px;
  color: var(--navy);
  font-family: var(--font-heading);
  font-size: var(--fs-section);
  font-weight: 400;
  line-height: 1.2;
  letter-spacing: 0.2px;
}

.about__text p {
  margin: 0 0 14.4px;
  color: var(--text-muted);
  font-size: 16px;
  line-height: 24px;
}

.about__text strong {
  font-weight: 700;
}

.about__cta {
  min-height: 61px;
  margin-top: 20px;
}

.about__media img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: var(--r-card);
}

/* ---------- Tablet e mobile: uma coluna, texto centralizado ---------- */
@media (max-width: 1024px) {
  .about {
    padding-block: 60px;
  }

  .about__grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }

  .about__text {
    text-align: center;
  }
}

@media (max-width: 767px) {
  .about {
    margin-bottom: 40px;
    padding-block: 40px;
  }

  .about__cta {
    width: 100%;
    justify-content: center;
    padding-inline: 20px;
  }
}
</style>
