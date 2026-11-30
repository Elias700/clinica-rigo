# Clínica Rigno — landing page

Angular 21 (SSR + pré-renderização), GSAP e Lenis. Regras do projeto: [AGENTS.md](AGENTS.md).
Documentos de apoio: [docs/](docs/) (análise do clone, mapeamento da equipe, curadoria de imagens, prints).

## Comandos

| Comando | O que faz |
|---|---|
| `npm start` | Servidor de desenvolvimento em `http://localhost:4200` |
| `npm run build` | Build de produção (roda antes o teste da equipe) |
| `npm run serve:ssr:clinica-rigo-rigno` | Sobe o build (`PORT=4000` por padrão) |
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

- `name`, `title` (`'Dra.'`, `'Dr.'` ou `''` para quem não é médico), `profession`, `council` (ex.: `'CRM-BA 12345'`);
- `rqe` **e** `rqeSpecialty`: a especialidade médica só aparece no site quando os dois estão preenchidos (regra do CFM);
- `whatsappMessage`, `order` (ordem no grid) e `enabled` (`false` esconde sem apagar).

**Trocar ou adicionar foto** (a troca de foto entre profissionais é o pior erro possível):

1. Coloque o retrato em `public/` com o nome da pessoa no arquivo, ex.: `dra.lara-rigno.png`.
2. Em `scripts/team-photo-map.mjs`, adicione `'lara-rigno': 'dra.lara-rigno.png'`.
3. Rode `npm run images`.
4. Em `team.ts`, ponha `photo: '/equipe/lara-rigno.webp'`.
5. Rode `npm run test:team`. Ele recusa a foto se o nome do arquivo não bater com o nome da pessoa.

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
