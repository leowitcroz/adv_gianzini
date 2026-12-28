<script setup lang="ts">
import { reactive, ref } from 'vue'
import contactBg from '@/assets/contato.webp'
import { site, whatsappLink } from '@/data/site'

const form = reactive({ name: '', phone: '', email: '', message: '' })
// Campo invisível: pessoas não preenchem, robôs de spam sim
const honeypot = ref('')

type Status = 'idle' | 'sending' | 'sent' | 'error'
const status = ref<Status>('idle')

/** Máscara de telefone: (41) 3333-4444 ou (41) 99999-8888 */
function formatPhone(value: string) {
  let d = value.replace(/\D/g, '')
  // Número colado com o código do país: +55 41 99999-8888
  if (d.length > 11 && d.startsWith('55')) d = d.slice(2)
  d = d.slice(0, 11)
  if (!d) return ''
  if (d.length <= 2) return `(${d}`
  const ddd = d.slice(0, 2)
  const num = d.slice(2)
  if (num.length <= 4) return `(${ddd}) ${num}`
  const split = d.length === 11 ? 5 : 4
  return `(${ddd}) ${num.slice(0, split)}-${num.slice(split)}`
}

function onPhoneInput(event: Event) {
  const input = event.target as HTMLInputElement
  form.phone = formatPhone(input.value)
  // Garante a máscara na tela mesmo quando o valor formatado não mudou
  input.value = form.phone
}

// Se o servidor não responder, o botão não pode ficar "Enviando…" para sempre
const SEND_TIMEOUT_MS = 20000

/*
  O formulário envia para a API do próprio site (/api/contact, pasta server/),
  que manda o email pelo Amazon SES para a caixa configurada no servidor.
*/
async function onSubmit() {
  if (status.value === 'sending') return
  status.value = 'sending'

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), SEND_TIMEOUT_MS)

  try {
    const response = await fetch(site.formEndpoint, {
      method: 'POST',
      signal: controller.signal,
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        name: form.name.trim(),
        phone: form.phone.trim(),
        email: form.email.trim(),
        message: form.message.trim(),
        website: honeypot.value,
      }),
    })
    const result = (await response.json().catch(() => ({}))) as { ok?: boolean }

    if (!response.ok || result.ok !== true) throw new Error('Envio recusado')

    status.value = 'sent'
    Object.assign(form, { name: '', phone: '', email: '', message: '' })
  } catch {
    status.value = 'error'
  } finally {
    clearTimeout(timer)
  }
}
</script>

<template>
  <section
    id="contato"
    class="contact"
    aria-labelledby="contact-title"
    :style="{ '--contact-bg': `url(${contactBg})` }"
  >
    <div class="contact__inner container">
      <div class="contact__col">
        <div class="contact__box">
          <h2 id="contact-title" class="contact__title">
            Para qualquer outra situação ou solicitação, preencha os dados abaixo:
          </h2>

          <form class="contact__form" @submit.prevent="onSubmit">
            <div class="contact__row">
              <label class="contact__field">
                <span class="visually-hidden">Nome completo</span>
                <input
                  v-model="form.name"
                  type="text"
                  name="name"
                  placeholder="Nome Completo"
                  autocomplete="name"
                  required
                />
              </label>
              <label class="contact__field">
                <span class="visually-hidden">Telefone</span>
                <input
                  :value="form.phone"
                  type="tel"
                  name="phone"
                  placeholder="Telefone"
                  autocomplete="tel"
                  inputmode="numeric"
                  pattern="\(\d{2}\) \d{4,5}-\d{4}"
                  title="Telefone com DDD, ex.: (41) 99999-8888"
                  @input="onPhoneInput"
                />
              </label>
            </div>

            <label class="contact__field">
              <span class="visually-hidden">Email</span>
              <input
                v-model="form.email"
                type="email"
                name="email"
                placeholder="Email"
                autocomplete="email"
                required
              />
            </label>

            <label class="contact__field">
              <span class="visually-hidden">Mensagem</span>
              <textarea
                v-model="form.message"
                name="message"
                placeholder="Mensagem"
                rows="4"
              ></textarea>
            </label>

            <!-- Armadilha para robôs (escondida de pessoas e leitores de tela) -->
            <input
              v-model="honeypot"
              class="contact__honey"
              type="text"
              name="website"
              tabindex="-1"
              autocomplete="off"
              aria-hidden="true"
            />

            <button class="contact__submit" type="submit" :disabled="status === 'sending'">
              {{ status === 'sending' ? 'Enviando…' : 'Entrar em contato' }}
            </button>

            <p v-if="status === 'sent'" class="contact__status contact__status--ok" role="status">
              Mensagem enviada! Em breve entraremos em contato.
            </p>
            <p v-else-if="status === 'error'" class="contact__status contact__status--error" role="alert">
              Não foi possível enviar agora. Tente de novo ou
              <a :href="whatsappLink()" target="_blank" rel="noopener">fale pelo WhatsApp</a>.
            </p>
          </form>
        </div>
      </div>

      <div class="contact__col contact__col--map">
        <div class="contact__map">
          <iframe
            :src="site.mapEmbed"
            title="Mapa: localização do escritório Gianezini Advogados"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Fundo azul com a foto da balança bem apagada (8%), como no original */
.contact {
  position: relative;
  isolation: isolate;
  background: var(--navy);
}

.contact::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  background: var(--contact-bg) center;
  opacity: 0.08;
}

.contact__inner {
  display: flex;
  align-items: center;
  gap: 20px;
  padding-block: 80px;
}

.contact__col {
  flex: 1 1 0;
  min-width: 0;
  padding: 10px;
}

/* ---------- Formulário ---------- */
.contact__box {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 40px 40px 60px;
  border-radius: var(--r-card);
  background: var(--white);
}

.contact__title {
  margin: 0;
  color: var(--black);
  font-size: 29px;
  font-weight: 600;
  line-height: 1;
  text-align: center;
}

.contact__form {
  display: flex;
  flex-direction: column;
  gap: 18px;
}

.contact__row {
  display: flex;
  gap: 10px;
}

.contact__row .contact__field {
  flex: 1 1 0;
  min-width: 0;
}

.contact__field {
  display: block;
}

.contact__field input,
.contact__field textarea {
  display: block;
  width: 100%;
  min-height: 72px;
  padding: 8px 24px;
  border: 1px solid #69727d;
  border-radius: var(--r-input);
  background: var(--white);
  color: #1f2124;
  font: inherit;
  font-size: 20px;
  line-height: 28px;
  transition:
    border-color 0.3s,
    box-shadow 0.3s;
}

.contact__field textarea {
  height: 130px;
  padding-top: 14px;
  resize: vertical;
}

.contact__field input::placeholder,
.contact__field textarea::placeholder {
  color: rgba(31, 33, 36, 0.6);
}

.contact__field input:focus,
.contact__field textarea:focus {
  border-color: var(--navy);
  box-shadow: inset 0 0 0 1px var(--navy);
  outline: none;
}

.contact__submit {
  min-height: 61px;
  padding: 16px 32px;
  border: 0;
  border-radius: var(--r-pill);
  background: var(--navy);
  color: var(--white);
  font: inherit;
  font-size: 19.2px;
  font-weight: 600;
  line-height: 1.5;
  text-transform: uppercase;
  cursor: pointer;
  transition:
    background-color 0.3s,
    color 0.3s,
    box-shadow 0.3s;
}

/* Hover do original (fundo branco, texto azul) + contorno para não sumir */
.contact__submit:hover,
.contact__submit:focus-visible {
  background: var(--white);
  color: var(--navy);
  box-shadow: inset 0 0 0 2px var(--navy);
  outline: none;
}

.contact__submit:disabled {
  cursor: wait;
  opacity: 0.7;
}

.contact__status {
  margin: 0;
  font-size: 15px;
  text-align: center;
}

.contact__status--ok {
  color: #1f7a3d;
}

.contact__status--error {
  color: #b3261e;
}

.contact__status a {
  color: inherit;
  font-weight: 700;
}

.contact__honey {
  display: none;
}

/* ---------- Mapa ---------- */
.contact__map {
  overflow: hidden;
  height: 373px;
  border-radius: var(--r-card);
  background: #e5e3df;
}

.contact__map iframe {
  display: block;
  width: 100%;
  height: 100%;
  border: 0;
}

.visually-hidden {
  position: absolute;
  overflow: hidden;
  width: 1px;
  height: 1px;
  clip-path: inset(50%);
  white-space: nowrap;
}

@media (prefers-reduced-motion: reduce) {
  .contact__submit,
  .contact__field input,
  .contact__field textarea {
    transition: none;
  }
}

/* ---------- Tablet: formulário em cima, mapa embaixo ---------- */
@media (max-width: 1024px) {
  .contact__inner {
    flex-direction: column;
    align-items: stretch;
  }

  .contact__col {
    width: 100%;
    max-width: 680px;
    margin-inline: auto;
  }
}

/* ---------- Mobile ---------- */
@media (max-width: 767px) {
  .contact__col {
    padding: 0;
  }

  .contact__box {
    padding: 40px 20px;
  }

  .contact__title {
    font-size: 21px;
    line-height: 1.2;
  }

  .contact__row {
    flex-direction: column;
    gap: 18px;
  }

  .contact__field input,
  .contact__field textarea {
    font-size: 18px;
  }

  .contact__submit {
    min-height: 50px;
    padding: 12px 20px;
    font-size: 16px;
  }
}
</style>
