# AGENTS.md — Clínica Rigno (Piatã, Salvador)

Guia de trabalho para qualquer agente de IA (Claude, Codex, Cursor etc.) neste repositório. **Leia este arquivo inteiro antes de qualquer alteração.**

> **Grafia do nome:** a mensagem original escreve "Rigo Rigno", "Lara Rigno" e "Nathalia Rigo". Confirme a grafia exata do nome da clínica e dos sobrenomes antes de publicar (ver PROMPT.md, Fase 0). Até lá, use **Clínica Rigno** como nome provisório, centralizado em `site-content.ts`.

## 1. Visão geral do projeto

Landing page da Clínica Rigno, clínica médica multiprofissional em Piatã, Salvador – BA, com uma equipe de médicos e profissionais de saúde.

| Item | Valor |
|---|---|
| Clínica | Clínica Rigno (grafia a confirmar) |
| Posicionamento | "Saúde e bem-estar com atendimento humanizado." |
| Local | Piatã, Salvador – BA (endereço completo, CEP e horário: TODO) |
| Especialidades citadas pela clínica | Ultrassonografia · Clínica médica · Medicina do trabalho · Dermatologia · Otorrinolaringologia · Pediatria · Geriatria |
| Especialidades na equipe (além dessas) | Endocrinologia · Cardiologia e ecocardiografia · Ginecologia · Nutrição clínica · Enfermagem |
| Diretor(a) técnico(a) médico(a) | TODO: obrigatório na publicidade da clínica (ver a seção 6) |
| CNPJ e registro da clínica no CRM-BA | TODO |
| WhatsApp, Instagram, convênios | TODO (os botões funcionam sem número; ver a seção 7) |
| Idioma | Português do Brasil (pt-BR) |
| Objetivo do site | Transmitir acolhimento, confiança e competência, apresentar as especialidades e cada profissional com foto e dados corretos e levar o paciente a agendar pelo WhatsApp (por especialidade ou por profissional) |
| Tom | Humano, acolhedor, claro e calmo. Fala com famílias de todas as idades (das crianças aos idosos) e também com empresas (medicina do trabalho) |

### Conceito: "cuidado em todas as fases da vida"

A clínica atende da pediatria à geriatria, com uma equipe que trabalha junta. O site traduz isso:

- **um fio de cuidado:** uma linha fina verde-sálvia que percorre a página e se desenha com a rolagem, ligando as seções (`appCareThread`), como o cuidado que acompanha o paciente;
- **formas suaves e orgânicas:** cantos arredondados, folhas e círculos em sálvia e dourado, muita luz e respiro;
- **pessoas em primeiro lugar:** a equipe e os pacientes são os protagonistas visuais.

O diferencial do projeto são as **animações de scroll**, vindas do site de referência clonado em `src/clone`, num nível premium, sem abrir mão de desempenho, acessibilidade e SEO. Para uma clínica de saúde, o movimento deve ser suave e acolhedor, mas marcante.

## 2. Stack e convenções

- Angular (versão do `package.json`, sem downgrade nem upgrade de versão maior sem pedir) com TypeScript em modo strict.
- Standalone components, signals, `inject()`, control flow nativo (`@if`, `@for`, `@defer`) e OnPush.
- SSR e prerender com `@angular/ssr` (`ng add @angular/ssr` se faltar) e prerender da rota `/`.
- Estilos em SCSS, com design tokens em CSS custom properties (`src/styles/_tokens.scss`). Sem Bootstrap ou Tailwind, a não ser que o usuário peça.
- Imagens com `NgOptimizedImage` (`ngSrc`, `srcset`/`sizes`, `priority` só no hero), em WebP/AVIF.
- Nomes de arquivos em kebab-case. Código em inglês. Todo o texto visível em português.
- Não adicione dependências sem justificar. Bibliotecas de animação só se o clone já usar a mesma.

### Estrutura de pastas esperada

```
src/
├── app/
│   ├── core/
│   │   ├── animations/        # serviço e diretivas de scroll (port do clone)
│   │   ├── seo/               # SeoService, JSON-LD
│   │   ├── contact/           # whatsapp.service.ts
│   │   └── data/              # site-content.ts, team.ts, specialties.ts, testimonials.ts
│   ├── sections/              # hero, manifesto, specialties, team, occupational, life-stages, location, faq, contact
│   ├── shared/                # header, footer, whatsapp-button, whatsapp-fab, team-card, team-filter, ícones
│   └── app.*.ts
├── clone/                     # SOMENTE REFERÊNCIA, nunca entra no bundle
└── styles/
public/                        # logo, fotos da equipe (uma por profissional, nomeadas pelo nome), fotos da clínica
docs/
├── clone-analysis.md          # gerado na Fase 0
├── equipe-mapeamento.md       # gerado na Fase 0: foto ↔ profissional
└── curadoria-imagens.md       # gerado na Fase 0
```

## 3. A pasta `src/clone` (referência)

- Só para estudo. **Nunca** importe, referencie ou empacote arquivos de `src/clone`. Garanta que ela fique fora do build:
  - em `tsconfig.app.json`: `"exclude": ["src/clone/**"]`;
  - não inclua `src/clone` em `assets` nem em `styles`.
- Aproveite apenas o comportamento de movimento e de interação (pin, parallax, reveal, split text, máscaras, scrub, scroll horizontal, troca de cor de fundo, zoom, marquee, smooth scroll, loader, menu, hovers, cursor).
- **Não copie a identidade do site original:** nenhum texto, imagem, logo, fonte licenciada ou layout idêntico.
- Antes de programar, gere `docs/clone-analysis.md` (ver PROMPT.md, Fase 0).
- Código minificado do clone deve ser reescrito em TypeScript limpo e tipado.

## 4. Animações (premium, acolhedoras e rápidas)

### Arquitetura

Centralize em `src/app/core/animations/`:

- `scroll-animation.service.ts`: inicializa a biblioteca (ex.: GSAP + ScrollTrigger, Lenis), registra plugins, faz o refresh;
- diretivas reutilizáveis, por exemplo `appReveal`, `appSplitText`, `appParallax`, `appImageMask`, `appOrganicMask`, `appCareThread`, `appPinSection`, `appHorizontalScroll`, `appBgShift`, `appMarquee`, `appMagnetic`, `appTextHighlight`, `appCounter`, configuráveis por `input()`.

### Assinaturas da marca

- **`appCareThread` ("o fio do cuidado"):** uma linha SVG fina em verde-sálvia que se desenha com a rolagem (`stroke-dashoffset` com scrub), passando discretamente pelas seções e "abraçando" os elementos-chave (o título do hero, os cards de especialidade, a foto da equipe). No celular, vira divisores curtos entre as seções.
- **Equipe com revelação suave:** as fotos dos profissionais surgem por uma máscara arredondada (círculo ou arco que se abre) com leve zoom-out. No hover, a foto ganha um leve zoom e o card revela os dados com uma cortina sálvia.
- **Manifesto humanizado:** a frase "Saúde e bem-estar com atendimento humanizado." em tipografia grande, com as palavras acendendo no scroll.

### Efeitos premium (escolha os mais impactantes do clone e combine)

- Intro com a logo (≤ 1s, uma vez por sessão) e uma máscara suave revelando o hero. Nunca atrasa o LCP.
- Hero com título em reveal por linha, foto (equipe ou recepção) com máscara orgânica e parallax em camadas.
- Especialidades em grid com reveal em stagger e hover com elevação, ícone animado e brilho dourado; ou marquee com os nomes das especialidades em tipografia grande, reagindo à velocidade do scroll.
- "Todas as fases da vida": pin curto em que a linha do cuidado conecta 4 momentos (infância → vida adulta → trabalho → maturidade), cada um com as especialidades correspondentes.
- Equipe: galeria em scroll horizontal com pin no desktop ou grid com filtro por especialidade e transição suave entre os cards (FLIP).
- Botões magnéticos e com preenchimento animado (desktop); transições suaves de cor de fundo entre seções.

### Ritmo e regras

- Entradas de 0.5–0.9s com `expo.out`/`power3.out` e stagger curto. Nenhum conteúdo importante espera mais de ~0.3s.
- Gatilhos cedo (`start: "top 85%"`) e `once: true` nos reveals de entrada.
- Pins curtos (no máximo ~150% da altura da tela; o horizontal da equipe pode ter até ~250%).
- Smooth scroll (Lenis, se houver) leve no desktop e desligado no celular.
- Celular: reveals e máscaras, sem pins longos, cursor ou efeitos magnéticos.
- Compatível com SSR: use `afterNextRender()`/`isPlatformBrowser()`, `NgZone.runOutsideAngular()` e limpeza com `gsap.context()` + `ctx.revert()`.
- Conteúdo visível sem JS: o estado "escondido" só é aplicado depois que o JS iniciar (classe `.js-anim`).
- Nenhuma seção pode ficar vazia sem a animação (JS desligado, `prefers-reduced-motion` ou print de página inteira).
- `prefers-reduced-motion`: tudo visível e estático, com fades curtos.
- Desempenho: anime só `transform`, `opacity`, `clip-path` e `stroke-dashoffset`; 60 fps num celular intermediário; sem CLS (`aspect-ratio`).
- Âncoras: os links do menu rolam até a seção certa, compensando o header fixo, e o foco vai para a seção.

## 5. Design (nível premium)

### Paleta (definida pelo cliente) + tons derivados para contraste

As três cores do cliente são claras. Sozinhas, não dão contraste para texto e botões (sálvia sobre creme = 2.3:1; texto branco sobre sálvia = 2.6:1). Por isso, use-as como base e identidade e derive tons escuros da própria sálvia para texto, botões e seções de impacto:

| Token | HEX | Origem | Papel |
|---|---|---|---|
| `--color-bg` | `#F5F2E6` | cliente (off-white/creme) | Fundo principal |
| `--color-sage` | `#92A49B` | cliente (verde sálvia) | Fundos de seções e cards, ilustrações, o fio do cuidado, ícones, bordas |
| `--color-gold` | `#D0C396` | cliente (bege dourado) | Detalhes, linhas, selos, fundos de destaque, hovers |
| `--color-ink` | `#2E3A34` | derivado (verde-grafite) | Textos e títulos (10.6:1 sobre o creme) e fundo das seções escuras |
| `--color-sage-deep` | `#4F6359` | derivado (sálvia profunda) | Botões e links (texto branco sobre ele: 6.4:1; ele sobre o creme: 5.7:1) |
| `--color-gold-text` | `#7A6B3A` | derivado (dourado escuro) | Itálicos ou destaques em texto pequeno sobre o creme (4.7:1), se necessário |
| `--color-white` | `#FFFFFF` | — | Cards e respiro |

**Regras de contraste (WCAG AA):**

- Sálvia `#92A49B` e bege dourado `#D0C396` **nunca** são cor de texto sobre fundos claros. Sobre fundo `#2E3A34`, funcionam em texto (4.5:1 e 6.7:1).
- Botões: fundo `#4F6359` com texto branco. O verde-sálvia original fica em fundos, ilustrações e no fio do cuidado.
- Seções escuras de impacto: fundo `#2E3A34` com texto creme `#F5F2E6` (10.6:1) e detalhes em dourado e sálvia. Use em 2–3 seções-chave (manifesto, medicina do trabalho e CTA final, por exemplo).
- Seções em sálvia: só com texto `#2E3A34` (4.5:1) em tamanho confortável (≥ 18px) e títulos grandes.

**Como deixar a paleta viva e premium:** alterne creme, branco, sálvia e as seções escuras em verde-grafite; use o dourado com intenção (linhas, selos, hovers); fotografia luminosa; formas orgânicas em sálvia translúcida; nada de página inteira em tons claros sem contraste.

### Direção de arte

- Clínica moderna, acolhedora e de alto padrão: fotografia luminosa e humana (equipe sorrindo, recepção, consultórios), tipografia elegante, muito respiro, cantos arredondados e formas orgânicas.
- Cada seção tem uma composição própria. Nada da sequência repetitiva "foto à esquerda + texto à direita".
- **Sem eyebrows:** não use textos pequenos em caixa-alta acima dos títulos. O título abre a seção.

### Tipografia

- Títulos com uma serifada suave e acolhedora (ex.: Fraunces, DM Serif Display ou Lora) ou uma sans elegante (ex.: Manrope ExtraBold), grande e fluida (`clamp(2.75rem, 7vw, 6.5rem)` no hero desktop), em `#2E3A34`, com itálico pontual em "humanizado".
- Texto em sans muito legível (ex.: Inter, Nunito Sans ou Manrope), em `#2E3A34`, com no mínimo 16px (o público inclui idosos: prefira 17–18px no corpo).
- `font-display: swap` e fontes locais com licença livre.

### Imagens

- Use somente as de `public/`. Abra e veja cada imagem antes de decidir onde usar. Nunca invente caminhos.
- Nada de agulhas, sangue, procedimentos ou pacientes identificáveis sem autorização. Fotos de crianças só com autorização dos responsáveis.

### Hero no celular (obrigatório)

- Toda a hero cabe na área visível: `min-height: 100svh` (fallback `100vh`), `padding-bottom: calc(<espaço> + env(safe-area-inset-bottom))`, `viewport-fit=cover` e ~80–100px livres embaixo.
- Na hero mobile: título, uma frase curta e o CTA. Teste em 375×667, 390×844, 430×932 e 360×800.

### Favicon

A partir da logo em `public/` (símbolo, sem texto pequeno): `favicon.ico` (16/32/48), `favicon.svg` (se houver SVG), `apple-touch-icon.png` 180×180 com fundo creme ou verde-grafite, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `site.webmanifest` (`theme_color #2E3A34`, `background_color #F5F2E6`) e links com `?v=1`. Remova o favicon padrão do Angular. Não redesenhe a logo. Se não houver logo, avise.

### Responsividade

Teste em 320, 375, 414, 768, 1024, 1280, 1440, 1920 e 2560px. Mobile-first, áreas de toque com no mínimo 44×44px e sem rolagem horizontal involuntária.

## 6. A equipe: dados, fotos e ética (o ponto mais importante do projeto)

### 6.1 Dados da equipe (fonte da verdade, exatamente como o usuário informou)

| # | Nome (como informado) | Profissão / área informada | Registro informado | Observações |
|---|---|---|---|---|
| 1 | Dra. Lara Rigno | Ultrassonografia | CRM 43391 | UF a confirmar (BA?); RQE não informado |
| 2 | Dra. Nathalia Rigo | Dermatologia | CRM 43392 | UF a confirmar (BA?); RQE não informado; grafia "Rigo"/"Rigno" a confirmar |
| 3 | Dr. Anderson Barreto | Médico | CRM-BA 25424 | Sem especialidade informada |
| 4 | Dr. Vinicius Ramos | Medicina do trabalho / geral | CRM 34545 | UF a confirmar (BA?); RQE não informado |
| 5 | Dra. Mirtes Castro | Endocrinologia | CRM-BA 40175 | RQE não informado |
| 6 | Dr. Tiago Xavier | Cardiologia e ecocardiografia | CRM 29756 · RQE 28729 | UF a confirmar (BA?); confirmar a qual especialidade/área o RQE se refere (cardiologia e/ou ecocardiografia; se houver dois RQEs, pedir o segundo) |
| 7 | Tamires Anjos | Nutricionista clínica | CRN 514810 | Região do CRN a confirmar (ex.: CRN-5) |
| 8 | Dra. Isabela Oliveira | Clínica geral | CRM-BA 52686 | RQE não informado |
| 9 | Dra. Larley Araújo | Ginecologia | CRM 19094 | UF a confirmar (BA?); RQE não informado |
| 10 | Dra. Adrielle Cury | Pediatria | CRM 38036 | UF a confirmar (BA?); RQE não informado |
| 11 | Cindy Matos | Enfermagem (a confirmar: enfermeira? técnica?) | COREN-BA 656174 | Cargo/função a confirmar |

Centralize em `src/app/core/data/team.ts`:

```ts
export interface TeamMember {
  id: string;               // slug, ex.: 'lara-rigno'
  name: string;             // nome exatamente como confirmado
  title: 'Dra.' | 'Dr.' | ''; // tratamento (sem "Dr./Dra." para não médicos, salvo confirmação)
  profession: 'Médica' | 'Médico' | 'Nutricionista' | 'Enfermeira' | string;
  area: string;             // área informada (ex.: 'Dermatologia')
  council: string;          // ex.: 'CRM-BA 43392'
  rqe?: string;             // ex.: 'RQE 28729'
  rqeSpecialty?: string;    // especialidade a que o RQE se refere
  photo: string | null;     // ex.: '/equipe/nathalia-rigo.webp' (null = sem foto confirmada)
  photoAlt: string;         // ex.: 'Retrato da Dra. Nathalia Rigo'
  bio?: string;             // só com texto fornecido pelo usuário
  whatsappMessage: string;  // ex.: 'Olá! Gostaria de agendar uma consulta com a Dra. Nathalia Rigo.'
  order: number;
  enabled: boolean;
}
```

**Nunca invente** biografia, formação, idade, anos de experiência, idiomas ou horários. Sem bio fornecida, o card mostra só nome, profissão, área permitida (6.3) e registro.

### 6.2 Fotos da equipe: mapeamento foto ↔ profissional (zero erros)

O usuário vai salvar uma foto por profissional em `public/`, com o nome da pessoa no arquivo. **A troca de fotos entre profissionais é o erro mais grave possível neste site.** Regras:

1. Liste todos os arquivos de imagem de `public/` (e subpastas).
2. Normalize os nomes para comparar: minúsculas, sem acentos, sem "dr"/"dra", sem extensão, com espaços, hífens e underscores equivalentes (ex.: `Dra. Nathália Rigo.jpg` → `nathalia-rigo`).
3. Associe cada profissional da tabela 6.1 a um arquivo **somente quando o nome bater de forma inequívoca** (nome + sobrenome). Exemplos de problema que não podem ser resolvidos por palpite:
   - dois arquivos que servem para a mesma pessoa;
   - um arquivo com só o primeiro nome que serve para duas pessoas (ex.: "leticia");
   - grafias diferentes (ex.: "rigo" × "rigno");
   - um arquivo sem profissional correspondente, ou um profissional sem arquivo.
4. Abra e veja cada foto para conferir que é um retrato utilizável (rosto visível, boa resolução, enquadramento) e anote problemas (foto de grupo, baixa resolução, fundo muito diferente). **Não tente "deduzir" quem é a pessoa pela aparência:** a associação vem só do nome do arquivo e da confirmação do usuário.
5. Gere `docs/equipe-mapeamento.md` com a tabela: profissional · arquivo encontrado · status (✅ associado / ⚠️ ambíguo / ❌ sem foto) · observações da foto.
6. Só use uma foto quando o status for ✅. Ambíguos e sem foto ficam com `photo: null` e o card usa um avatar elegante com as iniciais sobre fundo sálvia (nunca foto de outra pessoa, nunca banco de imagens).
7. Padronize as fotos sem alterar a pessoa:
   - copie as originais para `public/equipe/` com o nome do id (ex.: `nathalia-rigo.webp`), sem sobrescrever os originais;
   - recorte todas no mesmo formato (ex.: 4:5), centralizando o rosto, e converta para WebP em tamanhos responsivos;
   - não use IA, filtros de beleza nem troca de fundo sem autorização do usuário.
8. No fim, um teste automatizado (ou script) confere que cada `photo` em `team.ts` existe, que nenhum arquivo é usado por duas pessoas e que o `photoAlt` contém o nome da própria pessoa.

### 6.3 Ética: CFM, CRN, COREN e Código de Defesa do Consumidor

A publicidade segue a Resolução CFM nº 2.336/2023 (médicos e clínicas), o Código de Ética Médica, as normas do CFN/CRN (nutricionistas), do Cofen/COREN (enfermagem), o CDC e a LGPD. Recomende ao usuário revisar com o diretor técnico e, na dúvida, com o CREMEB.

**Clínica (pessoa jurídica):**

- a publicidade da clínica deve trazer o nome do diretor técnico médico com CRM (e RQE, se houver) e os dados da clínica (CNPJ e registro no CRM-BA). Tudo TODO até o usuário informar; pergunte na Fase 0.

**Especialidade só com RQE (regra central):**

- Pelo CFM, o médico só pode ser anunciado como especialista (ou com o nome de uma especialidade ou área de atuação, como "Dermatologia" ou "Ultrassonografia") com o RQE correspondente informado junto.
- Hoje, só o Dr. Tiago Xavier tem RQE informado (RQE 28729). Para os demais médicos:
  - peça os RQEs na Fase 0;
  - até lá, o card mostra **Dra. Nathalia Rigo — Médica — CRM-BA 43392**, sem o nome da especialidade; a área fica salva em `team.ts` e aparece automaticamente quando o RQE for preenchido (`@if (member.rqe)`);
  - nunca escreva "dermatologista", "pediatra", "ginecologista", "endocrinologista", "especialista em…" sem RQE.
- "Clínica geral" e "médico geral" não são especialidades. A especialidade é "Clínica Médica" (exige RQE). Para a Dra. Isabela e o Dr. Anderson, sem RQE, use apenas "Médica/Médico — CRM".
- Medicina do trabalho também é especialidade (exige RQE).
- Especialidades da clínica: a seção "Especialidades" só lista áreas com profissional da equipe habilitado e RQE confirmado, ou deixa claro o serviço sem atribuí-lo a um médico sem RQE. Otorrinolaringologia e Geriatria foram citadas pela clínica, mas não há profissional dessas áreas na lista: pergunte e não as exiba até a confirmação.

**Não médicos:**

- Tamires Anjos: "Nutricionista — CRN-X 514810" (confirme a região do CRN). Use "Nutrição clínica" como área. Sem "Dra." a menos que o usuário confirme doutorado e queira usar.
- Cindy Matos: confirme a função (enfermeira, técnica de enfermagem etc.) e use o título correto com COREN-BA 656174.

**Proibido:**

- promessas de resultado ou cura, superlativos ("a melhor clínica de Salvador"), comparação com outros profissionais ou clínicas;
- preços, descontos, "consulta grátis", pacotes e sorteios (a resolução permite alguns casos com regras; só entram se o usuário pedir, com revisão);
- fotos de pacientes, inclusive crianças, sem autorização por escrito;
- depoimentos inventados (só reais, fornecidos pelo usuário, com flag `enabled`).

**Dados que não podem ser inventados**

RQEs, UFs dos CRMs, região do CRN, função da Cindy, diretor técnico, CNPJ, endereço completo, CEP, horários, WhatsApp, Instagram, convênios, exames oferecidos (ex.: quais ultrassonografias), serviços de medicina do trabalho (ex.: exames admissionais, ASO, PCMSO), biografias e números. Tudo com `TODO` no código.

**Placeholders nunca aparecem na tela**

O visitante nunca vê "TODO", "XXXXX" ou telefones falsos: campos sem dado ficam ocultos (`@if`) ou com texto neutro. No fim de cada tarefa, liste os TODOs pendentes.

## 7. Botões de WhatsApp (obrigatório, mesmo sem número)

Botões em:

- header;
- hero;
- cada especialidade;
- cada card da equipe ("Agendar com a Dra. …");
- seção de medicina do trabalho ("Atendimento para empresas");
- localização;
- contato;
- rodapé;
- botão flutuante.

Centralize em `site-content.ts`:

```ts
export const WHATSAPP = {
  number: '', // TODO: DDI + DDD + número, só dígitos. Ex.: '5571999999999'
  messages: {
    default: 'Olá! Vim pelo site da Clínica Rigno e gostaria de agendar uma consulta.',
    specialty: 'Olá! Gostaria de agendar uma consulta de {especialidade} na Clínica Rigno.',
    professional: 'Olá! Gostaria de agendar uma consulta com {profissional}.',
    companies: 'Olá! Sou de uma empresa e gostaria de informações sobre medicina do trabalho.',
  },
};
```

`core/contact/whatsapp.service.ts` gera os links:

- com número: `https://wa.me/<number>?text=<mensagem codificada>`;
- sem número: `https://wa.me/?text=<mensagem codificada>` + `console.warn` em desenvolvimento.

Nenhum componente monta o link sozinho. Trocar o número = editar uma linha.

**Visual nítido e profissional:**

- ícone em SVG inline (`fill="currentColor"`, tamanho inteiro em px), nunca PNG/JPG;
- sem `filter: blur`, sem sombra difusa demais e sem `scale` fracionado permanente;
- botão flutuante circular de 56×56 (mobile) / 60×60 (desktop) em `#4F6359` com ícone branco, sombra sutil, `bottom: calc(20px + env(safe-area-inset-bottom))`, aparece depois do hero e não cobre CTAs;
- hover com leve elevação e rótulo deslizante no desktop ("Agendar consulta");
- sem pulsação agressiva.

Teste em DPR 2 e 3.

`<a target="_blank" rel="noopener">`, `aria-label` claro, área de toque ≥ 44×44px e `data-cta="whatsapp-<local>"`.

## 8. SEO (obrigatório)

- `<html lang="pt-BR">`, um único `<h1>` (ex.: `<h1>` "Clínica médica em Piatã, Salvador", com "Saúde e bem-estar com atendimento humanizado." como título visual), hierarquia correta e HTML semântico.
- `SeoService` com title (até ~60 caracteres), description (140–160), canonical, robots e theme-color (`#2E3A34`).
- Title sugerido: **Clínica Rigno | Clínica Médica em Piatã, Salvador**.
- Description sugerida: "Clínica em Piatã, Salvador, com atendimento humanizado: equipe médica, exames de ultrassonografia, medicina do trabalho, nutrição e cuidado para todas as idades. Agende pelo WhatsApp." (ajuste às especialidades confirmadas).
- Open Graph e Twitter Card com `og-image.jpg` (1200×630), de preferência com a equipe ou a fachada.
- JSON-LD no SSR:
  - `MedicalClinic` com nome, logo, endereço (Piatã, Salvador, BA, BR, com rua e CEP só se informados), geo, telefone, horário, `medicalSpecialty` (só as confirmadas com RQE na equipe) e `sameAs`;
  - um `Physician` por médico, com `name`, `identifier` (CRM) e `memberOf`/`worksFor` → a clínica, e `medicalSpecialty` só com RQE;
  - `Person` para a nutricionista e a profissional de enfermagem, com o registro no conselho;
  - `FAQPage` e `WebSite`.
  - Sem `AggregateRating`/`Review` e sem campos inventados.
- SEO local: NAP idêntico no site, no schema e no Google Business Profile; mapa com carregamento lazy e "Como chegar".
- Palavras-chave naturais: "clínica médica Piatã", "clínica em Piatã Salvador", "ultrassonografia Piatã", "medicina do trabalho Salvador", "exame admissional Piatã" (só se confirmado), "nutricionista Piatã", "clínica médica Salvador" e as especialidades confirmadas + "Piatã".
- Enquanto não houver domínio e dados reais: `noindex, nofollow` controlado por `SITE.launched = false`; `robots.txt` e sitemap sem domínio de exemplo. Ao lançar: `launched = true`.
- Core Web Vitals: LCP < 2,5s, CLS < 0,1, INP < 200ms. Lighthouse ≥ 90 em Performance e ≥ 95 em Acessibilidade, Boas Práticas e SEO (mobile).

## 9. Acessibilidade e LGPD

- WCAG 2.2 AA, com atenção ao público idoso:
  - contraste conforme a seção 5;
  - corpo de texto de 17–18px;
  - botões grandes e textos claros;
  - foco visível e navegação completa por teclado;
  - link "Pular para o conteúdo";
  - `aria-label` no logo do header ("Clínica Rigno, início").
- Equipe: cada card é acessível (nome como heading, foto com alt "Retrato de {nome}", botão de WhatsApp com `aria-label` "Agendar com {nome} pelo WhatsApp"). O filtro por especialidade é um grupo de botões com `aria-pressed`, e o resultado é anunciado em `aria-live`.
- Menu mobile acessível (`aria-expanded`, trap de foco, fechar com Esc). Carrosséis e FAQ acessíveis por teclado e leitor de tela. Respostas do FAQ renderizadas no HTML mesmo fechadas.
- Formulário opcional (além do WhatsApp):
  - nome, telefone, especialidade ou profissional de interesse e melhor período, com consentimento LGPD;
  - sem campos de histórico clínico;
  - envio desacoplado num `ContactService` com TODO e mensagem de sucesso/erro clara.
- Política de privacidade (dados de saúde) com texto-base TODO.

## 10. Definição de pronto

- [ ] `npm run build` termina sem erros; o HTML pré-renderizado tem todo o texto, as metatags e o JSON-LD.
- [ ] Cada profissional aparece com a foto e os dados corretos: o `docs/equipe-mapeamento.md` está completo, o teste de fotos passa e nenhuma foto está associada à pessoa errada ou usada duas vezes.
- [ ] Nenhuma especialidade aparece para um médico sem RQE; o diretor técnico e os dados da clínica aparecem (ou estão sinalizados como pendentes).
- [ ] A paleta do cliente foi aplicada com os tons derivados para contraste, e o site tem ritmo, sem parecer apagado.
- [ ] As animações são premium, rápidas e acolhedoras, são destruídas corretamente, respeitam `prefers-reduced-motion`, e nenhuma seção fica vazia sem elas.
- [ ] A hero cabe inteira na tela do celular, e não há eyebrows acima dos títulos.
- [ ] Todos os botões de WhatsApp usam o serviço (geral, por especialidade, por profissional e empresas), estão nítidos e funcionam com e sem número.
- [ ] O favicon foi gerado a partir da logo.
- [ ] Nenhum "TODO" ou dado falso aparece na tela, e o noindex está ativo até o lançamento.
- [ ] Nada de `src/clone` foi parar no bundle.
- [ ] A lista de TODOs foi informada.
