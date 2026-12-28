/*
  API do formulário de contato: recebe POST /api/contact e envia o email pelo Amazon SES.

  Roda no servidor atrás do nginx (que repassa só /api/contact para cá e limita a taxa).
  Configuração por variáveis de ambiente (no servidor: /etc/gianezini/contact.env):
    AWS_REGION, AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY  credenciais do usuário IAM (só ses:SendEmail)
    MAIL_FROM   remetente verificado no SES, ex.: "Site Gianezini <contato@gianezini.adv.br>"
    MAIL_TO     quem recebe as mensagens, ex.: gianezini.adv@gmail.com
    PORT        porta local (padrão 3001)
*/
import { createServer } from 'node:http'
import { SESv2Client, SendEmailCommand } from '@aws-sdk/client-sesv2'

const PORT = Number(process.env.PORT || 3001)
const MAIL_FROM = process.env.MAIL_FROM
const MAIL_TO = process.env.MAIL_TO
const MAX_BODY = 16 * 1024

if (!MAIL_FROM || !MAIL_TO) {
  console.error('MAIL_FROM e MAIL_TO são obrigatórios')
  process.exit(1)
}

const ses = new SESv2Client({})

// Limite simples por IP, além do limite do nginx: 5 mensagens a cada 10 minutos
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5
const hits = new Map()

function rateLimited(ip) {
  const now = Date.now()
  const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS)
  recent.push(now)
  hits.set(ip, recent)
  return recent.length > MAX_PER_WINDOW
}

setInterval(() => {
  const now = Date.now()
  for (const [ip, times] of hits) {
    if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(ip)
  }
}, WINDOW_MS).unref()

const EMAIL_RE = /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[^\s@<>()",;:]{2,}$/

function clean(value, max, { singleLine = false } = {}) {
  if (typeof value !== 'string') return ''
  let text = value.replace(/\r\n?/g, '\n').trim()
  if (singleLine) text = text.replace(/\s+/g, ' ')
  // Remove caracteres de controle (menos quebra de linha e tab)
  text = text.replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g, '')
  return text.slice(0, max)
}

/*
  Email só em texto simples, como uma mensagem escrita à mão: HTML com tabela e
  cores faz o Gmail classificar como propaganda (aba Promoções).
*/
function buildEmail({ name, phone, email, message }) {
  return [
    `Nome: ${name}`,
    `Telefone: ${phone || '(não informado)'}`,
    `Email: ${email}`,
    '',
    'Mensagem:',
    message || '(sem mensagem)',
    '',
    '—',
    'Enviado pelo formulário de contato do site. Para responder ao cliente, é só responder este email.',
  ].join('\n')
}

function send(res, status, body) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' })
  res.end(JSON.stringify(body))
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let size = 0
    const chunks = []
    // Corpo grande demais: descarta o resto e responde 413 no final
    req.on('data', (chunk) => {
      size += chunk.length
      if (size <= MAX_BODY) chunks.push(chunk)
    })
    req.on('end', () => {
      if (size > MAX_BODY) reject(Object.assign(new Error('too large'), { status: 413 }))
      else resolve(Buffer.concat(chunks).toString('utf8'))
    })
    req.on('error', reject)
  })
}

const server = createServer(async (req, res) => {
  if (req.url !== '/api/contact') return send(res, 404, { ok: false })
  if (req.method !== 'POST') return send(res, 405, { ok: false })
  if (!String(req.headers['content-type'] || '').includes('application/json')) {
    return send(res, 415, { ok: false })
  }

  const ip = String(req.headers['x-real-ip'] || req.socket.remoteAddress || '')

  let data
  try {
    data = JSON.parse(await readBody(req))
  } catch (err) {
    return send(res, err.status || 400, { ok: false })
  }

  // Armadilha para robôs: finge que deu certo e descarta
  if (data && typeof data.website === 'string' && data.website.trim() !== '') {
    return send(res, 200, { ok: true })
  }

  const fields = {
    name: clean(data?.name, 120, { singleLine: true }),
    phone: clean(data?.phone, 40, { singleLine: true }),
    email: clean(data?.email, 200, { singleLine: true }),
    message: clean(data?.message, 5000),
  }

  if (!fields.name || !EMAIL_RE.test(fields.email)) {
    return send(res, 422, { ok: false, error: 'invalid' })
  }

  if (rateLimited(ip)) return send(res, 429, { ok: false, error: 'rate' })

  const text = buildEmail(fields)

  try {
    await ses.send(
      new SendEmailCommand({
        FromEmailAddress: MAIL_FROM,
        Destination: { ToAddresses: [MAIL_TO] },
        ReplyToAddresses: [fields.email],
        Content: {
          Simple: {
            Subject: { Data: `Contato pelo site: ${fields.name}`, Charset: 'UTF-8' },
            Body: {
              Text: { Data: text, Charset: 'UTF-8' },
            },
          },
        },
      }),
    )
    console.log(`enviado: ip=${ip}`)
    send(res, 200, { ok: true })
  } catch (err) {
    console.error(`falha no SES: ${err.name}: ${err.message}`)
    send(res, 500, { ok: false })
  }
})

server.listen(PORT, '127.0.0.1', () => console.log(`contact API em 127.0.0.1:${PORT}`))
