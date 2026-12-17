import { createRouter, createWebHistory } from 'vue-router'
import HomeView from './views/HomeView.vue'

const siteTitle = 'Gianezini Advocacia e Consultoria Jurídica'

/** Altura da barra branca fixa (para a seção não ficar escondida atrás dela) */
function stickyHeaderHeight() {
  return document.querySelector<HTMLElement>('.header')?.offsetHeight ?? 0
}

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    {
      // Mesmo endereço do site original (gianezini.adv.br/blog)
      path: '/blog',
      name: 'blog',
      component: () => import('./views/BlogView.vue'),
      meta: { title: `Publicações | ${siteTitle}` },
    },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition

    // Na mesma página, quem rola é o useSectionNav (com animação suave)
    if (from.matched.length && to.path === from.path) return false

    // Vindo de outra página (ex.: /blog → /#contato): espera a home montar
    if (to.hash && to.hash !== '#home') {
      return new Promise((resolve) => {
        setTimeout(() => resolve({ el: to.hash, top: stickyHeaderHeight() }), 60)
      })
    }

    return { top: 0 }
  },
})

router.afterEach((to) => {
  document.title = (to.meta.title as string | undefined) ?? siteTitle
})
