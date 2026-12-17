import { useRoute, useRouter } from 'vue-router'

/**
 * Links para seções da home (#quemsomos, #contato...) que funcionam em
 * qualquer página: na home rolam suavemente até a seção; em outra página
 * (ex.: /blog) voltam para a home já na seção certa.
 */
export function useSectionNav() {
  const route = useRoute()
  const router = useRouter()

  function goToSection(event: MouseEvent, hash: string) {
    // Ctrl/Cmd/Shift + clique e botão do meio: deixa o navegador abrir em nova aba
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return
    }
    event.preventDefault()

    if (route.path !== '/') {
      router.push({ path: '/', hash })
      return
    }

    if (hash === '#home') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else {
      // scrollIntoView respeita o scroll-margin-top (altura do header fixo)
      document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' })
    }
    if (route.hash !== hash) router.push({ hash })
  }

  return { goToSection }
}
