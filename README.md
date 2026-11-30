# Clínica Rigno — landing page

Angular 21 (SSR + pré-renderização), GSAP e Lenis. Regras do projeto: [AGENTS.md](AGENTS.md).
Documentos de apoio: [docs/](docs/) (análise do clone, mapeamento da equipe, curadoria de imagens, prints).

## Comandos

| Comando | O que faz |
|---|---|
| `npm start` | Servidor de desenvolvimento em `http://localhost:4200` |
| `npm run build` | Build de produção (roda antes o teste da equipe) |
| `npm run serve:ssr:clinica-rigo-rigno` | Sobe o build (`PORT=4000` por padrão) |
| `npm run photos` | Lista as imagens de `public/` e mostra qual foto ficou com cada profissional |
| `npm run images` | Regera fotos da equipe, logos, favicons e imagem de compartilhamento |
| `npm run test:team` | Confere foto ↔ profissional, nomes, RQE (bloqueia o build se falhar) |
| `npm run seo:launch -- https://dominio` | Prepara o lançamento (ver abaixo) |

Todo o conteúdo editável fica em `src/app/core/data/`. Nada de texto de clínica espalhado pelos componentes.

## WhatsApp

Arquivo: `src/app/core/data/site-content.ts`, objeto `WHATSAPP`.

- **Número:** `number: '5571999999999'` (DDI 55 + DDD + número, só dígitos). Todos os botões do site, mais o botão flutuante, passam a usar esse número automaticamente.
- **Mensagens:** em `messages`. `{especialidade}` e `{profissional}` são trocados pelo nome certo em cada botão.
- Enquanto o número estiver vazio, os botões abrem o WhatsApp com a mensagem pronta e sem destinatário (o site nunca mostra "TODO" na tela).

## Editar um profissional

Arquivo: `src/app/core/data/team.ts`. Cada pessoa tem:

- `name`, `title` (`'Dra.'`, `'Dr.'` ou `''` para quem não é médico);
- `area`: o texto do card (nome da área, ex.: `'Dermatologia'`) e `areas`: em quais filtros a pessoa aparece;
- `council`: registro com UF (`'CRM-BA 12345'`, `'CRN 12345'`, `'COREN-BA 12345'`);
- `rqe`, `bio`, `whatsappMessage`, `order` (ordem no grid) e `enabled` (`false` esconde sem apagar).

### Adicionar ou trocar uma foto

1. Coloque o retrato em `public/` com o **nome e o sobrenome** da pessoa no nome do arquivo. Ex.: `cindy-matos.png` (PNG com fundo transparente, como os demais).
2. Rode `npm run photos` e confira se a pessoa aparece como ✅ associada.
3. Rode `npm run images` (gera `public/equipe/<id>.webp`, as larguras responsivas e o avatar).
4. Em `team.ts`, preencha `photo: '/equipe/<id>.webp'` (ex.: `photo: '/equipe/cindy-matos.webp'`).
5. Rode `npm run test:team`: ele recusa foto de outra pessoa, foto repetida ou alt com o nome errado.

### Adicionar um RQE

Em `team.ts`, preencha `rqe: 'RQE 12345'` no profissional. Pronto: o RQE aparece ao lado do CRM no card, no perfil e no JSON-LD.
(Pela Res. CFM 2.336/2023, anunciar especialidade médica exige RQE; vale preencher os que faltam.)

## Lançamento

1. Preencha o número do WhatsApp e os dados da clínica (`CLINIC` em `site-content.ts`).
2. Rode `npm run seo:launch -- https://www.dominio-da-clinica.com.br`. Ele:
   - liga a indexação (`SITE.launched = true`, `SITE.url`);
   - gera `public/robots.txt` liberado e `public/sitemap.xml`;
   - libera o domínio no servidor SSR (`angular.json → security.allowedHosts`).

   Ele recusa lançar se o número do WhatsApp estiver vazio.
3. Rode `npm run build` e publique `dist/clinica-rigo-rigno/`. O servidor Node já comprime as respostas e define o cache.
4. Envie o sitemap no Google Search Console.

Antes do lançamento o site sai com `noindex, nofollow` e um `robots.txt` que bloqueia tudo.

## Observações técnicas

- `src/clone/` é só referência e fica fora do build (`tsconfig.app.json`).
- As seções abaixo do hero chegam completas no HTML (SEO e navegação sem JavaScript) e só hidratam ao entrar na tela (`@defer (hydrate on viewport)`).
- As animações respeitam `prefers-reduced-motion`. Sem JavaScript, tudo fica visível.
- Os PNGs originais em `public/` também são publicados. Se não quiser expô-los, mova-os para fora de `public/` depois de rodar `npm run images`.
