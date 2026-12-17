// Áreas de atuação: cards do carrossel e conteúdo dos popups "SAIBA MAIS".
// Textos copiados do site original (gianezini.adv.br), na mesma ordem.

import pcd from '@/assets/servicos/pcd.webp'
import trabalhista from '@/assets/servicos/trabalhista.webp'
import familia from '@/assets/servicos/familia.webp'
import imobiliario from '@/assets/servicos/imobiliario.webp'
import consumidor from '@/assets/servicos/consumidor.webp'
import civil from '@/assets/servicos/civil.webp'
import empresarial from '@/assets/servicos/empresarial.webp'
import medico from '@/assets/servicos/medico.webp'
import securitario from '@/assets/servicos/securitario.webp'

export interface Service {
  id: string
  /** Título do card */
  title: string
  /** Texto do card */
  summary: string
  image: string
  /** Título do popup (às vezes diferente do card) */
  popupTitle: string
  /** Lista do popup */
  items: string[]
}

export const services: Service[] = [
  {
    id: 'pcd',
    title: 'Direito das Pessoas com Deficiência',
    summary:
      'Atuamos na defesa dos direitos das pessoas com autismo e das pessoas com deficiência, garantindo inclusão, respeito e dignidade. Nossa equipe oferece suporte em casos de preconceito, acesso à educação, à saúde e a benefícios sociais, sempre com seriedade e compromisso para assegurar que cada direito seja efetivamente cumprido.',
    image: pcd,
    popupTitle: 'Defesa dos Direitos das Pessoas com Autismo e Deficiência',
    items: [
      'Apoio jurídico contra preconceito e discriminação',
      'Garantia de vaga em escolas públicas e privadas',
      'Direito a professor auxiliar ou tutor especializado',
      'Solicitação e recurso de BPC/LOAS',
      'Acesso ao FGTS para pessoas com deficiência e autistas',
      'Direito à saúde e terapias multiprofissionais',
      'Defesa contra negativas de tratamento ou limitação de sessões',
    ],
  },
  {
    id: 'trabalhista',
    title: 'Direito Trabalhista',
    summary:
      'Oferecemos proteção jurídica aos trabalhadores em situações de vínculo empregatício, demissão, assédio ou acidentes de trabalho. Nossa atuação busca assegurar justiça, respeito e compensação adequada, defendendo os interesses do profissional em todas as fases da relação trabalhista, sempre com ética, seriedade e atenção às necessidades de cada cliente.',
    image: trabalhista,
    popupTitle: 'Direito Trabalhista',
    // CONFIRMAR COM O CLIENTE: no site original este popup mostra, por engano,
    // a lista de Família e Sucessões. Lista montada a partir do texto do card.
    items: [
      'Reconhecimento de vínculo empregatício',
      'Demissões e verbas rescisórias',
      'Assédio moral e sexual no trabalho',
      'Acidentes de trabalho',
    ],
  },
  {
    id: 'familia',
    title: 'Direito de Família e Sucessões',
    summary:
      'Lidamos com questões familiares e sucessórias com sensibilidade e estratégia. Atuamos em casos de união, divórcio, guarda, pensão e partilha, oferecendo soluções seguras e personalizadas. Nosso objetivo é proteger vínculos, assegurar o patrimônio e conduzir cada processo com ética, cuidado e responsabilidade',
    image: familia,
    popupTitle: 'Direito de Família e Sucessões',
    items: [
      'Consultoria em contratos de união e casamento',
      'Reconhecimento e dissolução de união estável',
      'Divórcios consensuais e litigiosos',
      'Guarda de filhos, visitas e pensão alimentícia',
      'Curatela e tutela de pessoas incapazes',
      'Inventário, partilha e proteção patrimonial',
      'Estratégias para preservação de vínculos familiares',
    ],
  },
  {
    id: 'imobiliario',
    title: 'Direito Imobiliário',
    summary:
      'Oferecemos suporte jurídico de forma preventiva, judicial e extrajudicial, atuando também no contencioso. Com mais de 15 anos de experiência em transações imobiliárias, prestamos assessoria completa em negociações e litígios. Atuamos em compra, venda, locação e disputas de imóveis, garantindo segurança jurídica, agilidade e tranquilidade em cada etapa. Nosso foco é proteger seu patrimônio com soluções técnicas e estratégicas.',
    image: imobiliario,
    popupTitle: 'Direito Imobiliário',
    items: [
      'Due diligence e análise documental de imóveis',
      'Compra, venda, locação e permuta de imóveis',
      'Distratos de contratos e imóveis',
      'Usucapião judicial e extrajudicial',
      'Adjudicação compulsória e regularização',
      'Ações de reintegração, posse e despejo',
      'Cobranças de condomínio e litígios imobiliários',
    ],
  },
  {
    id: 'consumidor',
    title: 'Direito do Consumidor',
    summary:
      'Defendemos consumidores contra abusos, cobranças indevidas, contratos irregulares, produtos defeituosos e falhas na prestação de serviços. Nossa atuação busca assegurar respeito, liberdade de escolha e reparação de danos, garantindo que os direitos de cada cliente sejam preservados e cumpridos. Trabalhamos com dedicação e seriedade em cada caso.',
    image: consumidor,
    popupTitle: 'Direito do Consumidor',
    items: [
      'Análise de contratos e cláusulas abusivas',
      'Garantias e vícios de produtos ou serviços',
      'Produtos defeituosos (celulares, eletrodomésticos, veículos)',
      'Falhas na prestação de serviços',
      'Cobranças indevidas ou repetidas',
      'Descumprimento de contratos e práticas desleais',
      'Reparação de danos e perda de tempo útil',
      'Atraso ou cancelamento de voo e extravio de bagagem',
    ],
  },
  {
    id: 'civil',
    title: 'Direito Civil',
    summary:
      'Atuamos em disputas envolvendo danos morais e materiais, acidentes de trânsito, planos de saúde e descumprimentos contratuais. Nosso trabalho é direcionado à proteção dos interesses de cada cliente, com ética, seriedade e compromisso em buscar soluções rápidas, eficazes e seguras para prevenir e resolver conflitos civis.',
    image: civil,
    popupTitle: 'Direito Civil',
    items: [
      'Reparação por danos morais e materiais',
      'Indenizações por lucros cessantes',
      'Ações de acidentes de trânsito',
      'Distratos e rescisões contratuais',
      'Conflitos com planos de saúde',
      'Disputas contratuais e inadimplência',
      'Contratos de aluguel e mútuo não cumpridos',
    ],
  },
  {
    id: 'empresarial',
    title: 'Direito Empresarial',
    summary:
      'Oferecemos consultoria e assessoria a empresários e franqueados, cuidando de contratos, disputas comerciais e responsabilidades civis. Nossa atuação estratégica garante segurança nas decisões, proteção da marca e fortalecimento dos negócios, promovendo estabilidade e crescimento sustentável no ambiente corporativo.',
    image: empresarial,
    popupTitle: 'Direito Empresarial',
    items: [
      'Consultoria a franqueados e empresários',
      'Análise e elaboração de contratos',
      'Assessoria em franquias e franchising',
      'Cláusulas de não concorrência e exclusividade',
      'Uso e proteção da marca empresarial',
      'Defesa em disputas comerciais e contratuais',
      'Apoio em questões trabalhistas e responsabilidade civil',
    ],
  },
  {
    id: 'medico',
    title: 'Direito Médico',
    summary:
      'Defendemos pacientes em casos de erros médicos, negativas de tratamento e cobertura por planos de saúde, garantindo o acesso a cuidados de saúde com segurança e dignidade.',
    image: medico,
    popupTitle: 'Direito Médico',
    items: [
      'Responsabilidade civil na área de Direito Médico',
      'Restituição de contribuições sociais pagas em duplicidade',
    ],
  },
  {
    id: 'securitario',
    title: 'Direito Securitário',
    summary:
      'Atuamos na defesa dos segurados em situações de negativa de indenização, revisão de contratos e cobranças abusivas, assegurando o cumprimento dos direitos previstos em sua apólice.',
    image: securitario,
    popupTitle: 'Direito Securitário',
    items: [
      'Ações indenizatórias decorrentes de acidentes de trânsito e outras naturezas',
      'Pedido de isenção de Imposto de Renda por doença grave.',
    ],
  },
]
