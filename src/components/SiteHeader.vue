<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import BaseIcon from './BaseIcon.vue'
import logo from '@/assets/logo.png'
import { nav, site, whatsappLink } from '@/data/site'
import { useSectionNav } from '@/composables/useSectionNav'

const { goToSection } = useSectionNav()

function onSectionClick(event: MouseEvent, hash: string) {
  goToSection(event, hash)
  close()
}

const open = ref(false)

function close() {
  open.value = false
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') close()
}

// Fecha o menu se a tela voltar para o tamanho desktop
const desktop = window.matchMedia('(min-width: 1025px)')
function onBreakpoint(event: MediaQueryListEvent) {
  if (event.matches) close()
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
  desktop.addEventListener('change', onBreakpoint)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  desktop.removeEventListener('change', onBreakpoint)
})
</script>

<template>
  <!--
    A faixa azul fica FORA do header: ela rola junto com a página.
    Só o <header> (barra branca) é sticky e fica preso no topo.
  -->
  <div class="topbar">
    <div class="container topbar__inner">
      <div class="topbar__social">
        <a :href="site.social.linkedin" target="_blank" rel="noopener" aria-label="LinkedIn">
          <BaseIcon name="linkedin" />
        </a>
        <a :href="site.social.facebook" target="_blank" rel="noopener" aria-label="Facebook">
          <BaseIcon name="facebook" />
        </a>
        <a :href="site.social.instagram" target="_blank" rel="noopener" aria-label="Instagram">
          <BaseIcon name="instagram" />
        </a>
      </div>

      <a class="topbar__phone" :href="whatsappLink()" target="_blank" rel="noopener">
        <BaseIcon name="whatsapp" />
        <span>{{ site.phoneDisplay }}</span>
      </a>
    </div>
  </div>

  <header class="header">
    <div class="bar">
      <div class="container bar__inner">
        <a
          href="/"
          class="logo"
          aria-label="Gianezini Advocacia — página inicial"
          @click="onSectionClick($event, '#home')"
        >
          <img :src="logo" :alt="site.name" width="327" height="98" />
        </a>

        <button
          class="menu-toggle"
          type="button"
          :aria-expanded="open"
          aria-controls="menu"
          :aria-label="open ? 'Fechar menu' : 'Abrir menu'"
          @click="open = !open"
        >
          <BaseIcon :name="open ? 'close' : 'menu'" />
        </button>

        <nav id="menu" class="nav" :class="{ 'nav--open': open }" aria-label="Menu principal">
          <template v-for="item in nav" :key="item.label">
            <a
              v-if="item.external"
              :href="item.href"
              class="nav__link"
              target="_blank"
              rel="noopener"
              @click="close"
            >
              {{ item.label }}
            </a>
            <a
              v-else-if="item.href.startsWith('#')"
              :href="`/${item.href}`"
              class="nav__link"
              @click="onSectionClick($event, item.href)"
            >
              {{ item.label }}
            </a>
            <RouterLink v-else :to="item.href" class="nav__link" @click="close">
              {{ item.label }}
            </RouterLink>
          </template>
        </nav>
      </div>
    </div>
  </header>
</template>

<style scoped>
/* Barra branca fixa no topo (só CSS; a faixa azul é irmã e rola normalmente) */
.header {
  position: sticky;
  top: 0;
  z-index: 50;
  background: #fff;
}

/* ---------- Faixa azul (redes sociais + telefone) ---------- */
.topbar {
  background: var(--navy);
  color: #fff;
}

.topbar__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 58px;
}

.topbar__social {
  display: flex;
  align-items: center;
  gap: 18px;
}

.topbar a {
  display: inline-flex;
  align-items: center;
  color: inherit;
  text-decoration: none;
  transition: opacity 0.2s;
}

.topbar a:hover {
  opacity: 0.75;
}

.topbar__social svg {
  width: 15px;
  height: 15px;
}

.topbar__phone {
  gap: 8px;
  font-size: var(--fs-nav);
}

.topbar__phone svg {
  width: 16px;
  height: 16px;
}

/* ---------- Barra branca (logo + menu) ---------- */
.bar {
  border-bottom: 1px solid var(--navy);
}

.bar__inner {
  display: flex;
  align-items: center;
  gap: 32px;
  min-height: 103px;
}

.logo {
  display: inline-flex;
  flex-shrink: 0;
}

.logo img {
  display: block;
  width: auto;
  height: 82px;
}

.nav {
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: flex-start;
  gap: 53px;
  /* Posição igual ao original: links 5px acima do centro da barra */
  margin-bottom: 10px;
  padding-left: 51px;
}

.nav__link {
  color: var(--nav-link);
  font-size: var(--fs-nav);
  font-weight: 700;
  text-decoration: none;
  white-space: nowrap;
  transition: color 0.2s;
}

/* Hover igual ao site de referência: texto fica cinza, sem sublinhado */
.nav__link:hover,
.nav__link:focus-visible {
  color: var(--nav-link-hover);
}

.menu-toggle {
  display: none;
  align-items: center;
  justify-content: center;
  width: 54px;
  height: 54px;
  margin-left: auto;
  padding: 12px;
  border: 0;
  background: var(--navy);
  color: #fff;
  cursor: pointer;
}

.menu-toggle svg {
  width: 100%;
  height: 100%;
}

/* Telas médias: aperta o espaçamento do menu */
@media (max-width: 1280px) {
  .nav {
    justify-content: center;
    gap: 32px;
    padding-left: 0;
  }
}

/* ---------- Mobile / tablet ---------- */
@media (max-width: 1024px) {
  .topbar__inner {
    flex-direction: column;
    justify-content: center;
    gap: 10px;
    padding-block: 14px;
  }

  .topbar__phone {
    font-size: 1.1rem;
  }

  .bar__inner {
    min-height: 92px;
  }

  .logo img {
    height: 64px;
  }

  .menu-toggle {
    display: inline-flex;
  }

  .nav {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    flex-direction: column;
    align-items: stretch;
    gap: 0;
    padding: 4px 20px 16px;
    background: #fff;
    border-bottom: 1px solid var(--navy);
    box-shadow: 0 12px 24px rgba(5, 29, 65, 0.12);
    visibility: hidden;
    opacity: 0;
    transform: translateY(-8px);
    transition:
      opacity 0.2s,
      transform 0.2s,
      visibility 0.2s;
  }

  .nav--open {
    visibility: visible;
    opacity: 1;
    transform: none;
  }

  .nav__link {
    padding: 14px 0;
    border-bottom: 1px solid var(--line);
  }

  .nav__link:last-child {
    border-bottom: 0;
  }
}
</style>
