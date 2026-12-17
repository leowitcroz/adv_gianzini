// Advogados & Advogados Parceiros. Textos copiados do site original.
// `credentials` aceita <b> para negrito (conteúdo fixo, renderizado com v-html).

import marcelo from '@/assets/equipe/marcelo.webp'
import mauricio from '@/assets/equipe/mauricio.webp'

export interface Lawyer {
  name: string
  photo: string
  /** Número do WhatsApp (só dígitos, com DDI 55) */
  whatsapp: string
  credentials: string[]
}

export const team: Lawyer[] = [
  {
    name: 'Dr. Marcelo Gianezini',
    photo: marcelo,
    whatsapp: '5541997535150',
    credentials: [
      '<b>Advogado OAB/PR 122.355</b>',
      'Graduado em Direito pela Universidade Positivo. <b>Pós-graduando em Direito do Trabalho pela EBRADI (Escola Brasileira de Direito).</b>',
      'Membro ativo da Comissão de Direito do Trabalho da OAB/PR.',
      'É especialista em <b>Direito Notarial e Registral, Direito Imobiliário,</b> atuando há mais de 15 anos, com amplo conhecimento em procedimentos de cartórios.',
      'Especialização em Direito dos Autistas e das Pessoas com Deficiência PcD’s. Motivado pelo desejo de ajudar famílias e pessoas em situação de vulnerabilidade, atua, diariamente, em causas ligadas ao BPC/LOAS e outras demandas essenciais para a garantia dos direitos à saúde (terapias, medicamentos etc), assistência e à vida.',
    ],
  },
  {
    name: 'Dr. Maurício M. Maschke',
    photo: mauricio,
    whatsapp: '5541992280505',
    credentials: [
      '<b>Advogado OAB/PR 113.813</b>',
      'Graduado em Direito pela Universidade Positivo. <b>Mestrando em Direito pela Universidade Positivo.</b>',
      'Foi pesquisador no Programa de Iniciação Científica, com foco em Teoria do Direito e Processo Civil (2018-2019), além de membro do Grupo de Estudos em Processo Civil (2019). <b>Na Universidade Positivo</b>',
      'Atuou como monitor em diversas disciplinas, entre elas Direito e Linguagem, Direito Constitucional, Direito Penal II e Processo Civil III <b>na Universidade Positivo.</b>',
      '1º lugar no V Intercâmbio de Sustentação Oral no STJ e participou da II e III Competição Brasileira de Processo Civil.',
    ],
  },
]
