# Análise do clone (`src/clone`)

Gerado na Fase 0 (29/11/2026). O clone é um espelho do site de um empreendimento imobiliário de luxo (Webflow), feito pelo VibeCloner. **Daqui só aproveitamos o movimento e a interação.** Nenhum texto, imagem, vídeo, fonte (Typekit/licenciadas) ou layout do original entra no projeto.

## Stack de animação do original

| Biblioteca | Versão | Uso no original | Vamos usar? |
|---|---|---|---|
| GSAP | 3.15 | Todas as animações | **Sim** (`gsap` no npm). Desde a 3.13, todos os plugins são gratuitos, inclusive o SplitText. |
| ScrollTrigger | 3.15 | Reveals, parallax, pins, scrub, troca de tema | **Sim** |
| SplitText | 3.15 | Reveal de títulos (letras) e parágrafos (linhas) | **Sim** |
| CustomEase | 3.15 | As curvas da marca (abaixo) | **Sim** |
| Lenis | 1.3.21 | Smooth scroll global, ligado ao ticker do GSAP | **Sim**, só no desktop (seção 4 do `AGENTS.md`). |
| lottie-web | 5.12.2 | Ícones animados | Não (sem necessidade; os ícones serão SVG com o traço animado). |
| jQuery, Webflow, GTM, FB Pixel | — | Infraestrutura e rastreamento | **Não.** |

Todo o código próprio está em `mirror/assets.slater.app/slater/20164/60900.qo531e0.js` (minificado, ~59 KB). Ele será reescrito em TypeScript tipado, em diretivas.

## Tokens de movimento do original

```js
durS = .4   durM = .8   durL = 1.2   stagger = .1
CustomEase "Out"   = 0.25, 1, 0.5, 1     // entradas (o mais usado: 50×)
CustomEase "InOut" = 0.75, 0, 0.25, 1    // máscaras e transições
CustomEase "In"    = 0.5, 0, 0.75, 0     // saídas
CustomEase "Ease"  = 0.25, 0.1, 0.25, 1
CustomEase "diveIn"= 0.6, 0, 0, 1        // mergulhos de imagem
```

**Adaptação para a clínica:** o original é mais lento (1.2s nos reveals). O `AGENTS.md` pede entradas de 0.5–0.9s. Vamos usar `durS 0.35 · durM 0.6 · durL 0.85`, manter a curva "Out" (`0.25,1,0.5,1`, que é suave e acolhedora, perto de um `expo.out` mais macio) e reduzir os delays para que nada importante espere mais de ~0.3s.

## Inventário de efeitos → o que portar

| Efeito no original (função) | Como funciona | Port para a clínica | Diretiva |
|---|---|---|---|
| **Preloader** (`initPreloader`, `animatePreloaederIntro/Short`) | Intro longa na 1ª visita e curta nas seguintes (`sessionStorage`), com uma máscara revelando a imagem do hero. | Intro ≤ 1s **só na 1ª visita da sessão**: o monograma RR se desenha (traço dourado) e uma máscara em arco revela o hero. O conteúdo do hero já está no HTML (sem atrasar o LCP). | `IntroComponent` |
| **Reveal de título por letra** (`animateTextH`) | SplitText em letras: `opacity 0 → 1`, `yPercent 50 → 0`, `rotateY 90 → 0`, stagger .05. | Título do hero e das seções **por linha** (mais calmo e legível para o público idoso), com máscara `overflow:hidden` e `yPercent 100 → 0`. | `appSplitText` |
| **Reveal de parágrafo por linha** (`animateTextP`) | SplitText em linhas com fade e subida. | Igual, com `once: true`. | `appSplitText` |
| **Linha que se desenha** (`animateLine`) | `clip-path: inset(0 0 100% 0) → inset(0)`. | Divisores dourados e o **fio do cuidado** no celular. | `appReveal` (variante `line`) |
| **Slide de imagem** (`animateSlide`) | `clip-path` em polígono + a imagem interna entrando com `scale 1.5 → 1`. | **Revelação da equipe:** `clip-path: circle()`/arco que se abre + `scale 1.12 → 1`. | `appImageMask`, `appOrganicMask` |
| **Container sobe** (`animateCtn`) | `opacity 0`, `y 3.3rem → 0`, stagger. | Cards de especialidades e blocos de texto. | `appReveal` |
| **Parallax** (`initAllParallax`) | `yPercent -15 → 15` com `scrub .5`; variantes de entrada e saída; liga e desliga por breakpoint (`data-mob="off"`). | Camadas do hero (recortes da equipe + formas orgânicas), com intensidade menor (±8%) e desligado no celular. | `appParallax` |
| **Troca de tema por seção** (`initThemeChange`) | Header/elementos fixos ganham classe `theme_on-light/dark/color` conforme a seção que está sob eles. | Header muda de cor sobre as seções escuras (`#2E3A34`) e sálvia, e o fundo do `body` transiciona entre creme, sálvia e verde-grafite. | `appBgShift` + serviço de tema |
| **Scroll horizontal** (`_horizontalTween`, `containerAnimation`) | Pin + `x` com scrub; os reveals internos usam `containerAnimation`. Títulos em linhas que deslizam em direções opostas (`xPercent` wrap `[-5,25,-15]`). | **Galeria da equipe** no desktop (pin ≤ 250%); no celular, um grid com filtro. O efeito das linhas em direções opostas vira o **marquee de especialidades**. | `appHorizontalScroll`, `appMarquee` |
| **Barra de progresso** (`initScrollBar`) | Barra vertical fixa com o % de rolagem (desktop). | Inspira o **fio do cuidado** (linha SVG que se desenha com o progresso). | `appCareThread` |
| **Botão magnético** (`initMagneticEffect`) | Segue o cursor em `em`, `power4.out` 1.6s, volta com `elastic.out(1, .3)`; só ≥ breakpoint (`gsap.matchMedia`). | Igual nos CTAs principais (desktop), com força menor. | `appMagnetic` |
| **Botão circular / hover de link** (`initBtnCircleHover`, `initLinkHover`) | Preenchimento circular e sublinhado animado. | Preenchimento animado nos botões de WhatsApp e no menu. | CSS + `appMagnetic` |
| **Card com dados no hover** (`initCardParts`) | No hover, título, texto e linha fazem reveal; no leave, hide. | **Card da equipe:** cortina sálvia sobe com nome, registro e o botão "Agendar". No toque e no teclado (`:focus-within`), os dados ficam sempre visíveis. | `TeamCardComponent` |
| **Zoom de imagem** (`initImageZoom`) | Hover `scale 1.1` + legenda deslizando. | Leve zoom (1.04) na foto da equipe e nas fotos da clínica. | CSS |
| **Accordion** (`initAccordion`) | Abre e fecha com altura animada. | **FAQ**, com `<details>` nativo + animação; as respostas ficam no HTML. | `FaqComponent` |
| **Filtro e ordenação** (`initFilter`, `initSort`) | Filtra cards com animação. | **Filtro da equipe por área** (FLIP com o plugin Flip do GSAP), `aria-pressed` e `aria-live`. | `TeamFilterComponent` |
| **Snap de seções** (`initSnapSections`) | Lenis faz snap na seção mais visível. | **Não portar:** prejudica a leitura e a acessibilidade. | — |
| **Logo girando com a rolagem** (`initLogo`) | O selo circular gira com a velocidade do scroll. | Não (a logo da clínica não é circular). A ideia de reagir à velocidade vai para o marquee. | — |
| **Cookies** (`initCookies`) | Banner que sobe. | Só se houver rastreamento (hoje não há). Se houver, banner LGPD discreto. | — |
| **Lenis** (`initLenis`) | `duration 1.2`, easing expo, `lagSmoothing(0)`, ligado ao `ScrollTrigger.update`. | `duration 1.0`, só no desktop e sem `prefers-reduced-motion`. | `ScrollAnimationService` |

## Padrões técnicos a manter

- O estado inicial "escondido" é aplicado **pelo JS** (`animateX(el, "initial")`) antes do reveal, e o original começa com `visibility:hidden` no CSS. **Nós invertemos:** o CSS só esconde sob `.js-anim` (classe adicionada no browser), então o SSR e o JS desligado mostram tudo.
- Agrupamento por wrapper (`data-scroll-reveal="w"`), com itens irmãos animando em stagger e um único trigger: vira `appReveal` no pai com `stagger` por `input()`.
- `gsap.matchMedia()` para desligar efeitos abaixo do breakpoint. Nós também adicionamos `(prefers-reduced-motion: reduce)`.
- Limpeza: o original não destrói nada (é Webflow, sem SPA). Nós usamos `gsap.context()` por diretiva + `ctx.revert()` no `DestroyRef`.

## O que NÃO copiar

- Os textos, as fotos, os vídeos de buganvílias, o selo circular e a tipografia display condensada (ambroise-francois, sloop-script, Maison Neue, que são licenciadas).
- O layout de hero com um título gigante centralizado sobre a foto: a clínica terá uma composição própria (título à esquerda + recortes da equipe sobre formas orgânicas).
- O banner de cookies com o script decorativo.

## Ajustes de configuração necessários (antes do build)

- `tsconfig.app.json`: adicionar `"src/clone/**"` em `exclude` (hoje `include: src/**/*.ts` pegaria arquivos `.ts` do clone, se existissem).
- `angular.json`: `assets` aponta só para `public/`, então o clone não entra. Manter assim.
- O projeto foi criado com **Tailwind** (`tailwindcss`, `@tailwindcss/postcss` e `.postcssrc.json`), mas o `AGENTS.md` pede SCSS sem Tailwind. Proposta: remover o Tailwind e migrar `styles.css` → `styles.scss`.
- Falta `@angular/ssr` (`ng add @angular/ssr`) e as dependências `gsap` e `lenis` (justificadas: são as do clone).

## Mapa seção → efeitos (Fase 2)

| Seção do novo site | Efeitos | Origem no clone | Diretivas |
|---|---|---|---|
| Intro | Monograma desenhado + máscara em arco revelando o hero (≤ 1s, 1×/sessão) | `animatePreloaederIntro/Short` | `IntroComponent` |
| Header | Troca de tema sobre seções escuras; fundo creme com blur ao rolar | `initThemeChange` | `HeaderComponent` |
| Hero | Título por linha; arcos com recortes da equipe abrindo por máscara; parallax em camadas; **início do fio do cuidado** em volta do título | `animateTextH/P`, `animateSlide`, `initAllParallax` | `appSplitText`, `appOrganicMask`, `appParallax`, `appCareThread` |
| Manifesto (escuro) | Palavras acendendo com o scroll (scrub) | `animateTextP` + scrub | `appTextHighlight` |
| Especialidades | Cards em stagger, hover com elevação e brilho dourado; marquee reagindo à velocidade | `animateCtn`, linhas em direções opostas do scroll horizontal | `appReveal`, `appMarquee` |
| Todas as fases da vida | Pin curto (≤ 150%), o fio conecta 4 momentos; no celular, linha do tempo vertical | pins + `containerAnimation` | `appPinSection`, `appCareThread` |
| Equipe | Scroll horizontal com pin (desktop, ≤ 250%); fotos por máscara em arco + zoom-out; cortina sálvia no hover; filtro com FLIP | `_horizontalTween`, `animateSlide`, `initCardParts`, `initFilter` | `appHorizontalScroll`, `appImageMask`, `TeamFilterComponent` |
| Medicina do trabalho (escuro) | Título por linha, linhas douradas desenhando | `animateTextH`, `animateLine` | `appSplitText`, `appReveal` |
| Ultrassonografia | Foto em arco com parallax | `initAllParallax` | `appParallax`, `appImageMask` |
| Localização | Reveals simples | `animateCtn` | `appReveal` |
| FAQ | Acordeão animado | `initAccordion` | `FaqComponent` |
| CTA final (escuro) | Título por linha; **fim do fio do cuidado (laço)**; botão magnético | `animateTextH`, `initMagneticEffect` | `appSplitText`, `appCareThread`, `appMagnetic` |
| Global | Lenis (desktop), troca de cor de fundo entre seções | `initLenis`, `initThemeChange` | `ScrollAnimationService`, `appBgShift` |

## Logo e favicon

- Logo localizada (só em imagem raster; detalhes em `docs/curadoria-imagens.md`).
- **Favicon:** recortar só o monograma RR (sem texto) de `logo-rigo-1-transparente.png` (dourado sobre transparente) e compor sobre o verde-grafite `#2E3A34`. Gerar `favicon.ico` (16/32/48), `apple-touch-icon.png` 180, `icon-192/512`, `icon-maskable-512` (com área de segurança) e `site.webmanifest`. Sem SVG, porque não há logo vetorial.
