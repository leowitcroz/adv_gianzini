<script setup lang="ts">
import BaseIcon from './BaseIcon.vue'
import heroImage from '@/assets/hero.webp'
import { whatsappLink } from '@/data/site'
</script>

<template>
  <section id="home" class="hero" :style="{ '--hero-image': `url(${heroImage})` }">
    <div class="container hero__inner">
      <div class="hero__content">
        <h1 class="hero__title">Defendendo seus direitos com estratégia, dedicação e resultados.</h1>

        <div class="hero__text">
          <p>
            Cada cliente tem uma história única, e cada caso exige uma estratégia exclusiva. Nosso
            compromisso é oferecer um
            <strong>atendimento próximo, humanizado e direto com o advogado</strong>, garantindo
            segurança e clareza em todas as etapas do processo.
          </p>

          <p class="hero__highlight">Atuamos nos momentos mais importantes da sua história!</p>

          <p class="hero__areas">
            Consultoria especializada em Direito Civil e de Família, acompanhando você desde a
            <strong>relação trabalhista</strong>, passando pela
            <strong>assinatura de contratos, compra e venda de imóveis</strong>,
            <strong>pacto antenupcial</strong>, <strong>união estável</strong>,
            <strong>casamento</strong>, <strong>divórcio</strong>, até
            <strong>testamentos</strong> e <strong>inventário.</strong>
          </p>
        </div>

        <a class="btn-cta btn-whatsapp shine" :href="whatsappLink()" target="_blank" rel="noopener">
          <BaseIcon name="whatsapp" />
          <span>Fale com o advogado agora</span>
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  display: flex;
  align-items: center;
  /* Colado na linha do header; altura ~800px vem do conteúdo + padding */
  background-color: var(--navy);
  background-image: linear-gradient(var(--hero-overlay), var(--hero-overlay)), var(--hero-image);
  background-position: center left;
  background-size: cover;
  color: var(--white);
}

.hero__inner {
  padding-block: 80px 96px;
}

/* Coluna de texto ocupa metade do container no desktop */
.hero__content {
  max-width: 670px;
}

.hero__title {
  margin: 0 0 56px;
  color: var(--white);
  font-family: var(--font-heading);
  font-size: var(--fs-hero);
  font-weight: 400;
  line-height: 1.3;
}

.hero__text {
  color: var(--text-hero);
  font-size: var(--fs-hero-text);
  line-height: 24px;
}

.hero__text p {
  margin: 0 0 14px;
}

.hero__text strong {
  font-weight: 700;
}

.hero__highlight {
  font-style: italic;
  font-weight: 700;
}

.hero__areas {
  font-style: italic;
}

/* Botão CTA: base em .btn-cta (main.css); no hero ele é um pouco menor */
.btn-whatsapp {
  min-height: 55px;
  margin-top: 56px;
  padding: 15px 30px;
  font-size: 17px;
}

/* ---------- Tablet ---------- */
@media (max-width: 1024px) {
  .hero {
    background-position: center;
  }

  .hero__content {
    max-width: none;
  }

  .hero__title {
    margin-bottom: 40px;
  }

  .btn-whatsapp {
    margin-top: 40px;
  }
}

/* ---------- Mobile: tudo centralizado ---------- */
@media (max-width: 767px) {
  .hero__content {
    text-align: center;
  }

  .btn-whatsapp {
    width: 100%;
    justify-content: center;
    padding-inline: 20px;
  }
}
</style>
