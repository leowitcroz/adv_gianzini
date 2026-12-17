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

O formulário envia por email com o [FormSubmit](https://formsubmit.co) para o endereço em `site.formEndpoint`. Na primeira mensagem, o FormSubmit manda um email de ativação para essa caixa: é preciso clicar em **Activate Form** uma vez.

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
