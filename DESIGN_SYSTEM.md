# Design system — Gianezini Advocacia

Referência: https://gianezini.adv.br (WordPress + Elementor). Valores extraídos do CSS do Elementor e conferidos no navegador (estilos computados) em 16/12/2026.

**Legenda:** **[M]** medido no CSS/navegador · **[P]** confirmado por print · **[E]** estimativa (CSS de plugin não lido ou valor inferido)

---

## ⚠️ Fontes: o que o site declara × o que o visitante vê

O CSS declara **Quattrocento** (títulos), **Inter** (corpo), **Sora** (seções/cards/FAQ), **Roboto**, **Poppins** e **Baloo Chettan 2**. Mas os arquivos `.woff2` dessas fontes apontam para um domínio antigo (`marcelogianezini.gazweb.com.br`) que não existe mais. Resultado: **nenhuma carrega** e o site inteiro aparece na fonte padrão `sans-serif` do navegador (**Arial** no Windows). Isso foi confirmado no navegador: das fontes declaradas, só a Poppins do widget de avaliações carrega.

**Decisão adotada:** reproduzir o que o visitante vê → `--font-base: Arial, Helvetica, sans-serif` em tudo. Os **tamanhos, pesos e line-heights** do CSS continuam valendo. Se um dia quiserem a identidade "pretendida" (Quattrocento + Inter + Sora), basta trocar os tokens `--font-*` (seção 7).

Pesos: em Arial, `500` renderiza como normal e `600` como negrito.

---

## 1. Paleta

### Base [M]

| Token | Hex | Uso |
|---|---|---|
| `--navy` | `#051D41` | Topbar, linha do header, títulos de seção, botão padrão, popup, hambúrguer, submit |
| `--white` | `#FFFFFF` | Fundo da página/header, texto sobre navy |
| `--black` | `#000000` | Links do menu, fundo do footer |
| `--text` | `#7C7C7C` | Corpo de texto |
| `--text-muted` | `#9C9C9C` | Parágrafos de "Quem somos" |
| `--text-hero` | `#D8D8D8` | Parágrafo do hero |
| `--nav-link-hover` | `#757575` | Hover do menu (sem sublinhado) [M+P] |
| `--link-hover-blue` | `#003B93` | Hover de listas com ícone |
| `--gold` | `#AF964A` | Item ativo do acordeão (FAQ) |
| `--tab-active` | `#4D5E91` | Aba ativa/hover (FAQ em abas) |
| `--text-footer` | `#CDCDCD` | Tagline do footer |
| `--text-footer-link` | `#DADADA` | Links pequenos do footer |
| `--footer-line` | `#538A7E` | Linha-gradiente no topo do footer |

### Fundos de seção [M]

| Token | Valor | Uso |
|---|---|---|
| `--bg-gray-1` | `#F0F0F0` | Áreas de atuação |
| `--bg-gray-2` | `#EFEFEF` | Quem somos / equipe |
| `--bg-gray-3` | `#FAFAFA` | FAQ / avaliações |
| `--hero-overlay` | `rgba(5,29,65,.73)` (mobile `.85`) | Camada sobre a foto do hero |
| `--card-overlay` | `#1F1F1FBD` | Camada dos cards de serviço (some no hover) |
| `--grad-final` | `linear-gradient(328deg, #051D41 63%, #000101 100%)` | Seção de contato |
| `--grad-cta` | `radial-gradient(165.91% 647.63% at 45.92% -308.33%, #00BBFD 0%, #1E5468 100%)` | Botões CTA (hero, quem somos, popups) |

### Estados [M]
- Botão padrão: fundo navy → hover fundo branco (só usar sobre fundo escuro).
- Botão do footer: fundo `#FFF` texto `#000` → hover fundo `#000` texto `#FFF`.
- Submit do formulário: navy → hover branco com texto navy.

---

## 2. Tipografia

Família renderizada: **Arial** em tudo (ver aviso acima). Valores medidos no navegador [M]:

| Elemento | Desktop | Tablet ≤1024 | Mobile ≤767 | Peso | line-height |
|---|---|---|---|---|---|
| Menu | 16px | — | — | 600 (negrito) | 24px |
| Topbar (telefone) | 16px | — | — | 400 | 24px |
| Hero título (h1) | 52.8px (3.3rem) | 3.2rem | 1.8em (~28.8px), centralizado | 500 (normal) | 1.3 |
| Hero parágrafo | 19px | 19px | 19px, centralizado | 400 | 24px |
| Botão CTA grande | 19.2px (1.2rem) | — | 1.1rem | 600 (negrito) | 1.5 |
| h1 kit | 4.3rem | 4.3rem | 2.5rem | 500 | 1.3 |
| h2 kit | 3.9rem | 3rem | 2rem | 500 | 1.5 |
| h3 kit | 3.2rem | 3.2rem | 2.1rem | 500 | 1.5 |
| h4 kit | 1.7rem | 1.7rem | 1.7rem | 500 | 1.5 |
| Título de seção (Quem somos, Equipe) | 51.2px (3.2rem) | 3.2rem | 1.9em | 500 | 1.2, letter-spacing .2px, navy |
| "Nossos Serviços" | 43px | 26px | 22px | 600 | 1.5, navy, centralizado |
| Texto sob "Nossos Serviços" | 22px | — | 12px | 400 | ~1.5 [E] |
| Eyebrow ("ÁREAS DE ATUAÇÃO") | 16px | 16px | 16px | 400 | — navy, centralizado |
| Título do card de serviço | 27px | — | 18px | 600 | — |
| Descrição do card | 14px | — | 12px | 400 | 1.5 |
| Botão pequeno / popup | 12px MAIÚSC. | — | 9px | 500 | — |
| Pergunta do FAQ | 14px | — | 14px | 600 | 1.3, ls .3px |
| Resposta do FAQ | 16px | — | 14px | 300 | 1.7 |
| Corpo | 16px | 16px | 16px | 400 | 1.5, `#7C7C7C` |
| Nome na equipe | 29px | — | — | 600 [E] | — navy |
| Título "ENTRAR EM CONTATO" | 39px | — | — | — | — branco |
| Título "Por que nos escolher" | 42px | 23px | — | — | 52px |
| Popup título | 21px | — | 22px | 900 | 1.2 |
| Footer títulos / links / texto | 1.2em / .9em / .7em | — | .8em | 500 / 400 / 300 | — |

---

## 3. Layout

**Container [M]:** 1340px (serviços: 1600px). ≤1024px: 90% da largura. Gap entre widgets: 20px.

**Breakpoints [M]:** mobile ≤767px · tablet ≤1024px.

**Padding vertical das seções [M]:** 80px (tablet 60px + 20px laterais; mobile 40px). Hero: 5em em cima/embaixo, `min-height: 90vh`, margem superior 20px.

**Raios [M]:** cards/imagens/acordeão/mapa 15px · botões pill 40px · botão do footer 30px · inputs 10px · card grande 30px · popup 0.

**Sombras [M]:**
- Cards brancos: `0 0 10px 0 rgba(0,0,0,.5)`, padding 40px
- Acordeão: `0 12px 40px 4px rgba(90,90,90,.2)` + borda `1px rgba(12,12,12,.08)`
- Popup: `2px 8px 23px 3px rgba(0,0,0,.2)`, overlay `rgba(0,0,0,.8)`

---

## 4. Componentes

### 4.1 Header [M/P]: implementado em `src/components/SiteHeader.vue`
- **Topbar:** navy, padding 1em. Ícones sociais brancos 13–15px à esquerda; WhatsApp (ícone + número) à direita. Em ≤1024px vira coluna centralizada.
- **Barra branca:** logo à esquerda, menu com 6 links, borda inferior 1px navy.
- **Links:** `#000`, 16px/600, **hover `#757575` sem sublinhado**, transição .2s.
- **Itens:** Home, Quem somos, Área de atuação, Publicações, Contato, Trabalhe Conosco.
- **Mobile:** hambúrguer quadrado navy de 54px com ícone branco; dropdown branco abaixo.
- **Fixo no topo (sticky) [P]:** ao rolar, a faixa azul sobe e só a barra branca (logo + menu + linha navy) fica presa no topo. Os links do menu param logo abaixo dela (`scroll-margin-top`).

### 4.2 Hero [M]: implementado em `src/components/HeroSection.vue`
- Foto de fundo `hero.webp` (center, cover) com overlay navy .73 (.85 mobile), `min-height: 90vh`.
- Coluna de texto com ~50% da largura no desktop; no mobile tudo centralizado.
- h1 → 3 parágrafos (o 2º em negrito itálico, o 3º em itálico com trechos em negrito) → botão CTA.

### 4.3 Botões

| Variante | Fundo | Texto | Raio | Padding | Hover |
|---|---|---|---|---|---|
| CTA grande (hero, quem somos) | `--grad-cta` | branco, 1.2rem/600 | pill | 16px 32px | brilho animado |
| CTA pequeno (popup, equipe) | `--grad-cta` | branco, 12px/500 maiúsc. | 6px | 19px | brilho animado |
| Padrão | navy | branco | 40px | 16px 32px | fundo branco |
| "Saiba mais" (card) | navy [E] | branco | 15px | 12px 20px [E] | [E] |
| Footer | `#FFF` | `#000` | 30px | 12px 24px [E] | fundo `#000`, texto `#FFF` |
| Submit | navy | branco | 10px [E] | [E] | fundo branco, texto navy |

**Brilho [M]:** pseudo-elemento branco com `box-shadow: 0 0 30px 20px #ffffffaa`, `skewX(-30deg)`, `mix-blend-mode: plus-lighter`. Animação de 3s linear infinita, de `left: 0` (opacidade 0) a `left: 100%` (opacidade 0), com opacidade 1 em 50%. O botão usa `overflow: hidden`.

### 4.4 Cards de área de atuação [M]: implementado em `src/components/ServicesSection.vue`

**Medido no navegador:**
- Carrossel com loop, autoplay de 5s e transição de 0.5s.
- Cada slide tem 10px de padding, então o espaço entre os cards fica em 30px.
- Hover do card:
  - A foto dá zoom de 1.2x (transição de 1.5s).
  - A camada escura passa a `rgba(0,0,0,.3)` (1.5s).
  - Título, texto e botão crescem 1.1x (1s).
- Botão "SAIBA MAIS": contorno branco de 2px, raio 15px, padding 16px 32px, 19.2px/500. O hover dele não foi medido; usei fundo branco com texto navy [E].
- Popups:
  - Mostram ⚖️ antes do título e ícones de check na lista.
  - O botão "PRECISO DE AJUDA" leva ao WhatsApp.
  - O popup de **Trabalhista** no site original mostra por engano a lista de Família. A versão nova usa uma lista própria, a confirmar com o cliente.

**Da especificação original:**
- 9 cards em carrossel: 3 por vez [E] no desktop, 2 no tablet e 1 no mobile, gap 10px, setas pretas.
- Cada card: imagem de fundo, raio 15px, `min-height: 469px`, conteúdo centralizado, overlay `#1F1F1FBD` que some no hover.
- Conteúdo do card: título 27px/600 branco, descrição 14px e botão "SAIBA MAIS", que abre um popup (4.10).

### 4.5 Quem somos [M]
- Fundo `#EFEFEF`, padding 80px, margin-bottom 80px.
- Duas colunas 50/50:
  - Texto: título 3.2rem navy, parágrafos `#9C9C9C`, último parágrafo em negrito e botão CTA.
  - Foto com raio 15px.
- Tablet: coluna única, centralizada.

### 4.6 Equipe [M/E]
- Título "Advogados & Advogados Parceiros", centralizado.
- Cards brancos (sombra de card, raio 15px, padding 40px), dois lado a lado.
- Cada card tem: foto com raio 15px, nome 29px navy, OAB, lista de credenciais com ícones e botão "FALE COM ADVOGADO AGORA".
- Advogados:
  - Dr. Marcelo Gianezini (OAB/PR 122.355, WhatsApp 41 99753-5150).
  - Dr. Maurício M. Maschke (OAB/PR 113.813, WhatsApp 41 99228-0505).

### 4.7 Por que nos escolher [M/E]
- Imagem `por-que.webp` (raio 15px) e lista de diferenciais com ícones navy (hover `#003B93`).
- Título 42px/52px.
- Botão "Fale conosco".

### 4.8 FAQ [M]
- Fundo `#FAFAFA`, padding 80px.
- Acordeão com 18 perguntas; cada item é um card branco com raio 15px, sombra de acordeão e 5px de margem entre itens.
- Pergunta 14px/600 com padding 30px; resposta 16px/300 com line-height 1.7 e padding `0 35px 15px`.
- Item ativo: título e ícone em `#AF964A`.
- No original, a pergunta sobre aluguel verbal aparece duplicada: mostrar uma vez só.

### 4.9 Avaliações Google [E]
- Título: "O escritório tem nota 5 no ranking do Google e os clientes recomendam os nossos serviços."
- Carrossel com 10 avaliações: 3 por vez no desktop, 2 no tablet e 1 no mobile.
- Cada card: branco, raio ~12px, avatar redondo, nome, estrelas `#FBBC05` e selo do Google.

### 4.10 Popups das áreas de atuação [M]
- Largura 640px, fundo navy, borda 1px branca, raio 0, padding 20px, overlay `rgba(0,0,0,.8)`.
- Título 21px/900 branco; lista com ícones brancos e texto `rgba(255,255,255,.75)`.
- Botão CTA pequeno que leva ao WhatsApp.
- Fecha com X, Esc ou clique fora [E].

### 4.11 Blog / Publicações [M/E]
- Título "Fique por dentro das nossas atualizações".
- Grid de 3 colunas [E] com gap de 35px entre linhas e 30px entre colunas.
- Proporção da imagem: 0.66 no desktop e 0.5 no mobile.
- Cada post mostra data, título e link "saiba mais" em navy.
- 5 posts, com imagens em `assets/blog/`.

### 4.12 Contato [M/E]
- Fundo `--grad-final`, padding 80px, título "ENTRAR EM CONTATO" (39px, branco).
- Card branco (raio 15px, padding 40px) com o formulário. Inputs: raio 10px, margem inferior 18px, altura ~48px [E], borda `#D8D8D8` [E].
- Ao lado do formulário: tagline, endereço, horário, telefone e mapa (373px de altura, raio 15px).
- Endereço: Av. Cândido de Abreu, 526, Torre A, 11º andar, Centro Cívico, Curitiba-PR, 80530-905.
- Horário: segunda a sexta, 09:00 às 18:00.

### 4.13 Footer [M]
- Fundo `#000`, borda superior de 2px em gradiente (`transparent → #538A7E → transparent`), conteúdo com no máximo 1180px.
- 5 colunas: logo e tagline, navegação, redes, "Fale Conosco" e botão branco com raio 30px. No mobile vira uma coluna centralizada.
- Embaixo, uma lista das áreas de atuação em fonte pequena (11px, `#DADADA`, letter-spacing .76px).

### 4.14 WhatsApp flutuante [E]: implementado em `src/components/WhatsAppFloat.vue`
- Círculo de 60px `#25D366` com ícone branco, fixo no canto inferior direito e sombra suave.

---

## 5. Seções da home (ordem)

1. Header
2. Hero
3. Áreas de atuação ("Nossos Serviços"), 9 cards com popup:
   - Pessoas com Deficiência
   - Trabalhista
   - Família e Sucessões
   - Imobiliário
   - Consumidor
   - Civil
   - Empresarial
   - Médico
   - Securitário
4. Quem somos
5. Advogados & Advogados Parceiros
6. Por que nos escolher?
7. Dúvidas Frequentes (18 perguntas)
8. Avaliações Google (10)
9. Blog: "Fique por dentro das nossas atualizações" (5 posts)
10. Contato: formulário, endereço e mapa
11. Footer
12. Flutuantes: WhatsApp e popups

---

## 6. Links

- WhatsApp: `https://api.whatsapp.com/send/?phone=5541997535150&text&type=phone_number&app_absent=0` (montado por `whatsappLink()` em `src/data/site.ts`)

---

## 7. Tokens (`:root`)

```css
:root {
  /* Fontes: o site real renderiza tudo em Arial (ver aviso no topo) */
  --font-base: Arial, Helvetica, sans-serif;
  --font-heading: var(--font-base); /* pretendido: 'Quattrocento', serif */
  --font-section: var(--font-base); /* pretendido: 'Sora' */
  --font-body: var(--font-base);    /* pretendido: 'Inter' */

  /* Cores */
  --navy: #051d41;
  --white: #ffffff;
  --black: #000000;
  --text: #7c7c7c;
  --text-muted: #9c9c9c;
  --text-hero: #d8d8d8;
  --text-footer: #cdcdcd;
  --text-footer-link: #dadada;
  --nav-link: #000000;
  --nav-link-hover: #757575;
  --link-hover-blue: #003b93;
  --gold: #af964a;
  --tab-active: #4d5e91;
  --footer-line: #538a7e;
  --whatsapp-green: #25d366;
  --star-yellow: #fbbc05;

  /* Fundos */
  --bg-gray-1: #f0f0f0;
  --bg-gray-2: #efefef;
  --bg-gray-3: #fafafa;
  --hero-overlay: rgba(5, 29, 65, 0.73);
  --card-overlay: #1f1f1fbd;
  --modal-overlay: rgba(0, 0, 0, 0.8);
  --border-soft: rgba(12, 12, 12, 0.08);
  --grad-cta: radial-gradient(165.91% 647.63% at 45.92% -308.33%, #00bbfd 0%, #1e5468 100%);
  --grad-final: linear-gradient(328deg, #051d41 63%, #000101 100%);

  /* Tamanhos */
  --fs-h1: 4.3rem;
  --fs-h2: 3.9rem;
  --fs-h3: 3.2rem;
  --fs-h4: 1.7rem;
  --fs-hero: 3.3rem;
  --fs-hero-text: 19px;
  --fs-section: 3.2rem;
  --fs-section-alt: 43px;
  --fs-body: 1rem;
  --fs-nav: 16px;
  --fs-btn-lg: 1.2rem;
  --fs-btn-sm: 12px;
  --fs-card-title: 27px;
  --fs-card-text: 14px;
  --fs-faq-q: 14px;
  --fs-faq-a: 16px;

  /* Layout */
  --container: 1340px;
  --container-wide: 1600px;
  --container-footer: 1180px;
  --gap: 20px;
  --section-py: 80px;
  --card-min-h: 469px;
  --modal-w: 640px;

  /* Raios */
  --r-card: 15px;
  --r-pill: 40px;
  --r-btn-sm: 6px;
  --r-btn-footer: 30px;
  --r-input: 10px;

  /* Sombras */
  --shadow-card: 0 0 10px 0 rgba(0, 0, 0, 0.5);
  --shadow-faq: 0 12px 40px 4px rgba(90, 90, 90, 0.2);
  --shadow-modal: 2px 8px 23px 3px rgba(0, 0, 0, 0.2);
}

@media (max-width: 1024px) {
  :root {
    --fs-h2: 3rem;
    --fs-hero: 3.2rem;
    --fs-section-alt: 26px;
    --section-py: 60px;
  }
}

@media (max-width: 767px) {
  :root {
    --fs-h1: 2.5rem;
    --fs-h2: 2rem;
    --fs-h3: 2.1rem;
    --fs-hero: 1.8rem;
    --fs-section: 1.9rem;
    --fs-section-alt: 22px;
    --fs-btn-lg: 1.1rem;
    --fs-btn-sm: 9px;
    --fs-card-title: 18px;
    --fs-card-text: 12px;
    --fs-faq-a: 14px;
    --section-py: 40px;
    --hero-overlay: rgba(5, 29, 65, 0.85);
  }
}
```
