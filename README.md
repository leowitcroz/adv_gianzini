# adv_gianzini

Site da **Gianezini Advocacia e Consultoria Jurídica** (gianezini.adv.br), refeito em **Vue 3 + Vite + TypeScript** no lugar do antigo WordPress. É um site estático: não usa banco de dados nem servidor de aplicação.

## Rodar localmente

```sh
npm install
npm run dev      # http://localhost:5173
```

## Gerar a versão de produção

```sh
npm run build    # checa os tipos e gera a pasta dist/
npm run preview  # serve a dist/ localmente para conferir
```

## Páginas

| Rota    | Conteúdo                                                                   |
| ------- | -------------------------------------------------------------------------- |
| `/`     | Home: hero, áreas de atuação, quem somos, equipe, FAQ, avaliações, blog, contato |
| `/blog` | Publicações (banner + todos os posts)                                      |

As rotas usam o histórico do navegador (`createWebHistory`). **O servidor precisa devolver o `index.html` para qualquer caminho que não seja um arquivo** (ex.: acessar `/blog` direto). No Caddy: `try_files {path} /index.html`.

## Onde editar o conteúdo

Quase todo texto fica em `src/data/`:

- `site.ts`: telefone, WhatsApp, email, endereço, horário, redes sociais, menu e mapa
- `services.ts`: áreas de atuação (cards e popups)
- `team.ts`: advogados
- `faq.ts`: dúvidas frequentes (abas e perguntas)
- `reviews.ts`: avaliações do Google (fotos em `src/assets/reviews/`)
- `posts.ts`: publicações do blog (imagens em `src/assets/blog/`)

## Formulário de contato

O formulário faz `POST /api/contact`. Quem responde é a API em `server/contact.mjs` (Node, sem framework), que valida os dados e envia o email pelo **Amazon SES**. O "responder para" do email é o endereço do visitante.

No servidor:

- serviço `gianezini-contact` (systemd), em `127.0.0.1:3001`; o nginx repassa só `/api/contact` e limita a 6 envios por minuto por IP
- configuração e chaves AWS em `/etc/gianezini/contact.env` (fora do repositório): `AWS_REGION`, `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `MAIL_FROM` (remetente verificado no SES) e `MAIL_TO` (quem recebe)
- logs: `sudo journalctl -u gianezini-contact -f`
- o `deploy-gianezini` também atualiza a API

Em `npm run dev`, o Vite repassa `/api` para o site em produção, então o formulário envia email de verdade.

## Estrutura

```
src/
  views/        páginas (HomeView, BlogView)
  components/   seções e peças reutilizáveis (header, footer, cards...)
  data/         conteúdo do site
  composables/  navegação para as seções da home
  directives/   animação de entrada ao rolar (v-reveal)
  router.ts     rotas e rolagem para as seções
public/         favicon e ícones
DESIGN_SYSTEM.md  cores, fontes e medidas tiradas do site original
```
