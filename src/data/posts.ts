// Publicações do blog (mesmas do site original, do mais novo para o mais antigo).
// Os links apontam para os posts no WordPress atual: troque "url" quando os
// posts tiverem página própria no site novo.
import img20250205 from '@/assets/blog/2025-02-05.webp'
import img20250214 from '@/assets/blog/2025-02-14.webp'
import img20250218 from '@/assets/blog/2025-02-18.webp'
import img20250228 from '@/assets/blog/2025-02-28.webp'
import img20250829 from '@/assets/blog/2025-08-29.webp'

export interface Post {
  title: string
  excerpt: string
  image: string
  /** AAAA-MM-DD */
  date: string
  url: string
}

export const posts: Post[] = [
  {
    title: 'Direitos dos autistas: descubra se seu filho tem direito ao benefício BPC LOAS',
    excerpt:
      '💙 Seu filho com autismo nível 2 ou 3 pode ter direito ao BPC LOAS, um benefício assistencial garantido por lei! O Escritório Gianezini Advogados,',
    image: img20250829,
    date: '2025-08-29',
    url: 'https://gianezini.adv.br/2025/08/29/direitos-dos-autistas-descubra-se-seu-filho-tem-direito-ao-beneficio-bpc-loas/',
  },
  {
    title: 'A Importância da Regularização Imobiliária: Proteja e Valorize Seu Patrimônio',
    excerpt:
      'Marcelo Gianezini, Advogado Especializado em Regularização de imóveis. Entenda a Importância da Regularização Imobiliária. Você já ouviu expressões como “este terreno é de posse” ou',
    image: img20250228,
    date: '2025-02-28',
    url: 'https://gianezini.adv.br/2025/02/28/a-importancia-da-regularizacao-imobiliaria-proteja-e-valorize-seu-patrimonio/',
  },
  {
    title: 'O Que Não Pode Faltar em um Contrato de Franquia',
    excerpt:
      'Marcelo Gianezini, Advogado, fala sobre Contrato de Franquia. Para você está em Curitiba-PR/Ponta Grossa-PR e busca informações sobre Contrato de Franquia, aqui trazemos insights valiosos',
    image: img20250218,
    date: '2025-02-18',
    url: 'https://gianezini.adv.br/2025/02/18/554/',
  },
  {
    title: 'Circular de Oferta de Franquia (COF): Entenda Sua Importância e Exigências Legais',
    excerpt:
      'Marcelo Gianezini, advogado em Curitiba-PR, fala sobre Contrato de Franquia. Você que está pensando em ser um franqueado de uma companhia de sucesso, sabe o',
    image: img20250214,
    date: '2025-02-14',
    url: 'https://gianezini.adv.br/2025/02/14/circular-de-oferta-de-franquia-cof-entenda-sua-importancia-e-exigencias-legais/',
  },
  {
    title: 'Advogado | Direito Imobiliário | Franquias | Família e Sucessões | PCD’s e TEA',
    excerpt:
      'Advogado | Consultoria e Assessoria em Contratos de Franquia | Regularização Imobiliária | Documentos Imobiliários | Direito Notarial e Registral | Direito de Família e',
    image: img20250205,
    date: '2025-02-03',
    url: 'https://gianezini.adv.br/2025/02/03/advogado-direito-imobiliario-franquias-familia-e-sucessoes-pcds-e-tea/',
  },
]

const months = [
  'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
  'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro',
]

/** "agosto 29, 2025" (mesmo formato do WordPress original) */
export function formatPostDate(isoDate: string): string {
  const [year, month, day] = isoDate.split('-').map(Number)
  return `${months[(month ?? 1) - 1]} ${day}, ${year}`
}
