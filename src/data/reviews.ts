// Avaliações do Google exibidas no site original (widget Trustindex).
// As fotos foram baixadas para src/assets/reviews para não depender do CDN
// do Google. Para atualizar, troque ou acrescente itens nesta lista.
import anaPaula from '@/assets/reviews/ana-paula-siqueira.png'
import danGomes from '@/assets/reviews/dan-gomes.png'
import danielDea from '@/assets/reviews/daniel-dea.png'
import danieleMota from '@/assets/reviews/daniele-mota.png'
import ismael from '@/assets/reviews/ismael-valerio.png'
import jaqueline from '@/assets/reviews/jaqueline-oliveira.png'
import joana from '@/assets/reviews/joana-mariadossantos.png'
import karina from '@/assets/reviews/karina-de-souza.png'
import kelly from '@/assets/reviews/kelly.png'
import larissa from '@/assets/reviews/larissa-dal-pizzol.png'

export interface Review {
  name: string
  avatar: string
  /** Data da avaliação (AAAA-MM-DD); o site mostra o tempo relativo */
  date: string
  rating: number
  /** Texto da avaliação; "\n" vira quebra de linha */
  text: string
}

export const googleRating = 5

export const reviews: Review[] = [
  {
    name: 'Daniele Mota',
    avatar: danieleMota,
    date: '2025-09-22',
    rating: 5,
    text: 'Excelente atendimento.',
  },
  {
    name: 'Kelly',
    avatar: kelly,
    date: '2025-09-22',
    rating: 5,
    text: 'Excelente advogado, prestativo atencioso. Conseguiu resolver meu problema. Melhor advogado de todos. Recomendo com toda certeza.',
  },
  {
    name: 'Jaqueline Oliveira',
    avatar: jaqueline,
    date: '2025-09-22',
    rating: 5,
    text: 'Profissional excelente, prestativo e principalmente resolutivo.\nSuper recomendo!',
  },
  {
    name: 'Daniel Dea',
    avatar: danielDea,
    date: '2025-09-21',
    rating: 5,
    text: 'Advogado extremamente profissional capacitado e muito competente me ajudou muito nos dois processos que atuou pra mim, super indico não irão se arrepender.',
  },
  {
    name: 'Dan Gomes',
    avatar: danGomes,
    date: '2025-08-21',
    rating: 5,
    text: 'Dr. Gianezini excelente profissional, atencioso e muito competente, resolveu meu litigio de uma forma extraordinária, recomendo seu trabalho.',
  },
  {
    name: 'Larissa Dal Pizzol',
    avatar: larissa,
    date: '2025-05-06',
    rating: 5,
    text: 'Excelente profissional',
  },
  {
    name: 'Joana Mariadossantos',
    avatar: joana,
    date: '2025-04-13',
    rating: 5,
    text: 'Atendimento excelente',
  },
  {
    name: 'Ismael Valério de Miranda',
    avatar: ismael,
    date: '2025-04-06',
    rating: 5,
    text: 'Dr. Marcelo prestou um ótimo atendimento, no primeiro momento com uma boa consultoria e assessoria e suprindo todas as duvidas e um conhecimento ilibado sobre o meu caso em concreto, só tenho que agradecer pelo atendimento e por consequência o êxito do processo.',
  },
  {
    name: 'Karina de Souza',
    avatar: karina,
    date: '2025-04-02',
    rating: 5,
    text: 'Dr.Marcelo é um advogado super atencioso e transparente, explica bem passo a passo sobre seu trabalho com a causa a ser resolvida.. Pegou um processo da minha mãe meio complicado, mais foi até o fim e conseguiu resolver, sempre nos mantinha informados sobre seu trabalho em prol de resolver o problema. Super indico e recomendo..',
  },
  {
    name: 'Ana Paula Siqueira',
    avatar: anaPaula,
    date: '2025-04-01',
    rating: 5,
    text: 'Parabéns pelo excelente profissional, pois com sua dedicação com as pessoas ,por sua responsabilidade e comprometimento consegui vencer,pois meu sobrinho autista teve o benefício negado, e com sua dedicacão teve o benefício aprovado só agradecer o Advogado Marcelo Gianezini.',
  },
]

/** "1 ano atrás", "3 meses atrás", "2 semanas atrás"... (como no widget) */
export function timeAgo(isoDate: string, now = new Date()): string {
  const then = new Date(`${isoDate}T12:00:00`)
  const days = Math.max(0, Math.floor((now.getTime() - then.getTime()) / 86_400_000))
  const months = Math.floor(days / 30.44)
  const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many} atrás`

  if (months >= 12) return plural(Math.floor(months / 12), 'ano', 'anos')
  if (months >= 1) return plural(months, 'mês', 'meses')
  if (days >= 7) return plural(Math.floor(days / 7), 'semana', 'semanas')
  if (days >= 1) return plural(days, 'dia', 'dias')
  return 'hoje'
}
