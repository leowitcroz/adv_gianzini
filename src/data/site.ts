// Informações do escritório usadas em todo o site.

export const site = {
  name: 'Gianezini Advocacia e Consultoria Jurídica',
  phoneDisplay: '41 99753-5150',
  whatsapp: '5541997535150',
  email: 'gianezini.adv@gmail.com',
  address: {
    street: 'Av. Cândido de Abreu, 526',
    complement: 'Torre A, 11º Andar',
    city: 'Centro Cívico, Curitiba – PR, 80530-905',
  },
  hours: { days: 'Segunda à Sexta', time: '09:00 às 18:00' },
  social: {
    linkedin: 'https://www.linkedin.com/in/marcelo-gianezini-21006120b/',
    facebook: 'https://www.facebook.com/people/Gianezini-Advogados/61580064712410/',
    instagram: 'https://www.instagram.com/mgianezini/',
  },
  /** Formulário de contato: o FormSubmit repassa as mensagens para este email */
  formEndpoint: 'https://formsubmit.co/ajax/gianezini.adv@gmail.com',
  /** Mapa do Google (mesma busca do site original) */
  mapEmbed:
    'https://maps.google.com/maps?q=Marcelo%20Gianezini%20Advogados%20-%20Consultoria%20e%20Assessoria%20Jur%C3%ADdica%20bpc&t=m&z=9&output=embed&iwloc=near',
}

/** Link de WhatsApp (número só com dígitos, com DDI 55). */
export function whatsappLink(number: string = site.whatsapp, text = '') {
  const params = new URLSearchParams({
    phone: number,
    text,
    type: 'phone_number',
    app_absent: '0',
  })
  return `https://api.whatsapp.com/send/?${params}`
}

export interface NavItem {
  label: string
  /** "#secao" = seção da home; "/rota" = outra página; ou um link externo */
  href: string
  /** Abre em nova aba (links para fora do site) */
  external?: boolean
}

export const nav: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'Quem somos', href: '#quemsomos' },
  { label: 'Área de atuação', href: '#atuacao' },
  { label: 'Publicações', href: '/blog' },
  { label: 'Contato', href: '#contato' },
  // Currículos e propostas vão direto para o WhatsApp do escritório
  { label: 'Trabalhe Conosco', href: whatsappLink(), external: true },
]
