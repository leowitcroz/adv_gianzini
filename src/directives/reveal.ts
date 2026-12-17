import type { Directive } from 'vue'

type RevealEl = HTMLElement & { _revealIo?: IntersectionObserver }

/**
 * Animação de entrada ao rolar até o elemento (como as do Elementor).
 * Uso: <div v-reveal="'fade-in-up'">. A animação roda uma vez só.
 * Os estilos (.reveal e .reveal--<nome>) ficam em assets/main.css.
 */
export const vReveal: Directive<RevealEl, string | undefined> = {
  mounted(el, binding) {
    const name = binding.value ?? 'fade-in-up'
    el.classList.add('reveal')
    el._revealIo = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        el.classList.add(`reveal--${name}`)
        el._revealIo?.disconnect()
      }
    })
    el._revealIo.observe(el)
  },
  unmounted(el) {
    el._revealIo?.disconnect()
  },
}
