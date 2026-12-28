/*
  Email que o escritório recebe quando alguém preenche o formulário do site.

  Vai em duas versões no mesmo email: HTML (bonita) e texto simples.
  O HTML é propositalmente sóbrio: sem imagens, sem logo e sem cara de newsletter,
  que é o que faz o Gmail mandar para a aba Promoções. Tudo com tabelas e estilos
  inline, porque é o que os programas de email entendem.
*/

const NAVY = '#051d41'
const WHATSAPP = '#128c4a'
const TEXT = '#1f2937'
const MUTED = '#6b7280'
const LINE = '#e5e7eb'
const FONT = "Arial, 'Helvetica Neue', Helvetica, sans-serif"

const escapeHtml = (value) =>
  String(value).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])

const formatDate = (date) =>
  new Intl.DateTimeFormat('pt-BR', {
    timeZone: 'America/Sao_Paulo',
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
    .format(date)
    .replace(', ', ' às ')

/** Número com DDD (10 ou 11 dígitos) vira link de WhatsApp; senão, null */
function whatsappUrl(phone, name) {
  let digits = phone.replace(/\D/g, '')
  if (digits.length > 11 && digits.startsWith('55')) digits = digits.slice(2)
  if (digits.length !== 10 && digits.length !== 11) return null
  const firstName = name.split(' ')[0]
  const text = `Olá, ${firstName}! Aqui é do escritório Gianezini Advocacia. Recebemos sua mensagem pelo site.`
  return `https://wa.me/55${digits}?text=${encodeURIComponent(text)}`
}

function button(href, label, color) {
  return `<a href="${escapeHtml(href)}" target="_blank" style="display:inline-block;margin:0 8px 10px 0;padding:12px 20px;background-color:${color};border-radius:6px;font-family:${FONT};font-size:14px;font-weight:bold;color:#ffffff;text-decoration:none">${label}</a>`
}

function field(label, valueHtml) {
  return `<tr>
  <td style="padding:0 0 14px 0">
    <div style="font-family:${FONT};font-size:12px;color:${MUTED};text-transform:uppercase;letter-spacing:.6px;padding-bottom:3px">${label}</div>
    <div style="font-family:${FONT};font-size:16px;color:${TEXT};line-height:1.4">${valueHtml}</div>
  </td>
</tr>`
}

export function buildEmail({ name, phone, email, message }, date = new Date()) {
  const when = formatDate(date)
  const wa = phone ? whatsappUrl(phone, name) : null
  const replyUrl = `mailto:${email}?subject=${encodeURIComponent('Re: Contato pelo site')}`
  const telDigits = phone.replace(/[^\d+]/g, '')

  const subject = `Contato pelo site: ${name}`

  const text = [
    `Novo contato pelo site (${when})`,
    '',
    `Nome: ${name}`,
    `Telefone: ${phone || '(não informado)'}`,
    `Email: ${email}`,
    '',
    'Mensagem:',
    message || '(sem mensagem)',
    '',
    '—',
    'Enviado pelo formulário de contato de gianezini.adv.br.',
    'Para responder ao cliente, é só responder este email.',
  ].join('\n')

  // Texto que o Gmail mostra ao lado do assunto, na lista de emails
  const preview = (message || `${name} pediu contato pelo site`).replace(/\s+/g, ' ').slice(0, 120)

  const phoneHtml = phone
    ? `<a href="tel:${escapeHtml(telDigits)}" style="color:${TEXT};text-decoration:none">${escapeHtml(phone)}</a>`
    : `<span style="color:${MUTED}">não informado</span>`

  const html = `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<title>${escapeHtml(subject)}</title>
</head>
<body style="margin:0;padding:0;background:#f3f4f6">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent">${escapeHtml(preview)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="#f3f4f6">
<tr><td align="center" style="padding:24px 12px">

  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;background:#ffffff;border-radius:10px;border-top:4px solid ${NAVY}">
    <tr><td style="padding:28px 28px 8px 28px">
      <div style="font-family:${FONT};font-size:12px;font-weight:bold;letter-spacing:2px;color:${NAVY}">GIANEZINI ADVOCACIA</div>
      <h1 style="margin:10px 0 4px 0;font-family:${FONT};font-size:22px;line-height:1.3;color:${TEXT}">Novo contato pelo site</h1>
      <div style="font-family:${FONT};font-size:13px;color:${MUTED}">Recebido em ${escapeHtml(when)}</div>
    </td></tr>

    <tr><td style="padding:18px 28px 0 28px">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-top:1px solid ${LINE};padding-top:18px">
        ${field('Nome', `<strong>${escapeHtml(name)}</strong>`)}
        ${field('Telefone', phoneHtml)}
        ${field('Email', `<a href="mailto:${escapeHtml(email)}" style="color:${NAVY}">${escapeHtml(email)}</a>`)}
      </table>
    </td></tr>

    <tr><td style="padding:4px 28px 0 28px">
      <div style="font-family:${FONT};font-size:12px;color:${MUTED};text-transform:uppercase;letter-spacing:.6px;padding-bottom:6px">Mensagem</div>
      <div style="font-family:${FONT};font-size:15px;line-height:1.6;color:${TEXT};background:#f7f8fa;border-left:3px solid ${NAVY};border-radius:4px;padding:14px 16px;white-space:pre-wrap">${
        message ? escapeHtml(message) : `<span style="color:${MUTED}">(sem mensagem)</span>`
      }</div>
    </td></tr>

    <tr><td style="padding:22px 28px 12px 28px">
      ${button(replyUrl, 'Responder por email', NAVY)}${wa ? button(wa, 'Chamar no WhatsApp', WHATSAPP) : ''}
    </td></tr>

    <tr><td style="padding:14px 28px 24px 28px;border-top:1px solid ${LINE}">
      <div style="font-family:${FONT};font-size:12px;line-height:1.5;color:${MUTED}">
        Enviado pelo formulário de contato de gianezini.adv.br.<br>
        Se você responder este email, a resposta vai direto para o cliente.
      </div>
    </td></tr>
  </table>

</td></tr>
</table>
</body>
</html>`

  return { subject, text, html }
}
