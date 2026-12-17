<script setup lang="ts">
import logoWhite from '@/assets/logo-branco.png'
import BaseIcon from './BaseIcon.vue'
import { site, whatsappLink } from '@/data/site'
import { useSectionNav } from '@/composables/useSectionNav'

const { goToSection } = useSectionNav()

const quickLinks = [
  { label: 'Início', href: '#home' },
  { label: 'Quem Somos', href: '#quemsomos' },
  { label: 'Área de atuação', href: '#atuacao' },
  { label: 'Contato', href: '#contato' },
  // No original "Assuntos" aponta para uma âncora que não existe;
  // aqui leva para as Dúvidas Frequentes (os assuntos do escritório).
  { label: 'Assuntos', href: '#duvidas' },
]

const socials = [
  { label: 'Linkedin', href: site.social.linkedin, icon: 'linkedin-in' },
  { label: 'Facebook', href: site.social.facebook, icon: 'facebook' },
  { label: 'Instagram', href: site.social.instagram, icon: 'instagram' },
] as const
</script>

<template>
  <footer class="footer">
    <div class="footer__grid">
      <div class="footer__brand">
        <a
          href="/"
          class="footer__logo"
          aria-label="Gianezini Advocacia — voltar ao início"
          @click="goToSection($event, '#home')"
        >
          <img :src="logoWhite" alt="" width="351" height="103" loading="lazy" />
        </a>
        <p class="footer__tagline">Defendendo seus direitos com estratégia, dedicação e resultados.</p>
      </div>

      <section class="footer__col" aria-labelledby="footer-local">
        <h2 id="footer-local" class="footer__heading">Local e Horários</h2>
        <address class="footer__text">
          <strong>Endereço:</strong><br />
          {{ site.address.street }}<br />
          {{ site.address.complement }}<br />
          {{ site.address.city }}<br />
          <br />
          <strong>{{ site.hours.days }}:</strong><br />
          {{ site.hours.time }}
        </address>
      </section>

      <nav class="footer__col" aria-labelledby="footer-links">
        <h2 id="footer-links" class="footer__heading">Links Rápidos</h2>
        <ul class="footer__links">
          <li v-for="link in quickLinks" :key="link.label">
            <a :href="`/${link.href}`" @click="goToSection($event, link.href)">
              {{ link.label }}
            </a>
          </li>
        </ul>
      </nav>

      <section class="footer__col" aria-labelledby="footer-social">
        <h2 id="footer-social" class="footer__heading">Fique com a gente</h2>
        <ul class="footer__icons">
          <li v-for="social in socials" :key="social.label">
            <a :href="social.href" target="_blank" rel="noopener">
              <BaseIcon :name="social.icon" />
              <span>{{ social.label }}</span>
            </a>
          </li>
        </ul>
      </section>

      <section class="footer__col footer__col--talk" aria-labelledby="footer-talk">
        <h2 id="footer-talk" class="footer__heading">Fale conosco</h2>
        <a class="footer__btn" :href="whatsappLink()" target="_blank" rel="noopener">
          <BaseIcon name="whatsapp" />
          Fale Conosco
        </a>
        <ul class="footer__icons">
          <li>
            <a :href="`mailto:${site.email}`">
              <BaseIcon name="mail" />
              <span>{{ site.email }}</span>
            </a>
          </li>
        </ul>
      </section>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  border-top: 2px solid var(--text);
  background: var(--black);
  color: #cdcdcd;
}

/* Colunas com as mesmas larguras do original (260 / 212 / 212 / 212 / 224) */
.footer__grid {
  display: grid;
  grid-template-columns: 260fr 212fr 212fr 212fr 224fr;
  gap: 15px;
  max-width: min(1180px, calc(100% - 40px));
  margin-left: max(20px, calc(50% - 576px));
  padding-block: 63px 64px;
}

.footer__col {
  display: flex;
  flex-direction: column;
  gap: 15px;
  min-width: 0;
}

.footer__col--talk {
  gap: 20px;
}

/* ---------- Marca ---------- */
.footer__brand {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

/* A imagem do logo tem margem transparente à esquerda: o original puxa
   82px para a esquerda, e o desenho fica alinhado com as colunas. */
.footer__logo {
  display: block;
  width: 260px;
  margin-left: -82px;
}

.footer__logo img {
  display: block;
  width: 100%;
  height: auto;
}

.footer__tagline {
  max-width: 185px;
  margin: 0;
  font-size: 11.2px;
  font-weight: 300;
  line-height: 24px;
}

/* ---------- Títulos e textos ---------- */
.footer__heading {
  margin: 0;
  color: var(--white);
  font-family: var(--font-heading);
  font-size: 19.2px;
  font-weight: 500;
  line-height: 28.8px;
}

.footer__text {
  max-width: 185px;
  margin: 0 0 14.4px;
  font-size: 11.2px;
  font-style: normal;
  line-height: 24px;
}

.footer__text strong {
  font-weight: 700;
}

/* ---------- Links rápidos ---------- */
.footer__links {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.footer__links li,
.footer__icons li {
  display: flex;
}

.footer__links a {
  display: block;
  color: #dadada;
  font-size: 11px;
  letter-spacing: 0.76px;
  line-height: 22px;
  text-decoration: none;
  transition: color 0.2s;
}

.footer__links a:hover,
.footer__links a:focus-visible {
  color: var(--white);
}

/* ---------- Redes sociais e email ---------- */
.footer__icons {
  display: flex;
  flex-direction: column;
  gap: 5px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.footer__icons a {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--white);
  font-size: 14.4px;
  line-height: 24px;
  text-decoration: none;
  transition: opacity 0.2s;
}

.footer__icons a:hover,
.footer__icons a:focus-visible {
  opacity: 0.75;
}

.footer__icons svg {
  flex-shrink: 0;
  width: 19px;
  height: 19px;
}

/* ---------- Botão "Fale Conosco" (branco; preto no hover) ---------- */
.footer__btn {
  display: inline-flex;
  align-items: center;
  align-self: flex-start;
  gap: 6px;
  padding: 16px 32px;
  border-radius: 30px;
  background: var(--white);
  color: var(--black);
  font-size: 14.4px;
  font-weight: 500;
  line-height: 21.6px;
  text-decoration: none;
  white-space: nowrap;
  transition:
    background-color 0.3s,
    color 0.3s,
    box-shadow 0.3s;
}

.footer__btn svg {
  width: 15px;
  height: 15px;
}

/* Hover do original (fundo preto, texto branco) + contorno para não sumir */
.footer__btn:hover,
.footer__btn:focus-visible {
  background: var(--black);
  color: var(--white);
  box-shadow: inset 0 0 0 1px var(--white);
}

@media (prefers-reduced-motion: reduce) {
  .footer__links a,
  .footer__icons a,
  .footer__btn {
    transition: none;
  }
}

/* ---------- Tablet: marca em cima, 4 colunas embaixo ---------- */
@media (max-width: 1024px) {
  .footer__grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
    row-gap: 40px;
    width: 90%;
    max-width: none;
    margin-inline: auto;
    padding-block: 60px;
  }

  .footer__brand {
    grid-column: 1 / -1;
  }

  .footer__logo {
    margin-left: -50px;
  }

  .footer__tagline,
  .footer__text {
    max-width: none;
  }
}

/* ---------- Mobile: tudo empilhado e centralizado ---------- */
@media (max-width: 767px) {
  .footer__grid {
    grid-template-columns: 1fr;
    row-gap: 40px;
    text-align: center;
  }

  .footer__brand,
  .footer__col {
    align-items: center;
  }

  .footer__logo {
    width: 230px;
    margin-left: 0;
  }

  .footer__icons {
    align-items: center;
  }

  .footer__links li,
  .footer__icons li {
    justify-content: center;
  }

  .footer__btn {
    align-self: center;
  }
}
</style>
