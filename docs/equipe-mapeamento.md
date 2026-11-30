# Mapeamento foto ↔ profissional (v2)

A associação vem **somente do nome do arquivo**, nunca da aparência. Ela é automática:
`npm run photos` lista as imagens de `public/` e mostra a tabela abaixo; `npm run images` gera as fotos padronizadas.

## Regras de associação (`scripts/team-photo-map.mjs`)

1. Nomes normalizados: minúsculas, sem acentos, sem "dr"/"dra", sem extensão; espaço, hífen, ponto e underscore contam como iguais.
   Ex.: `Dra. Nathália Rigo.jpg` → `nathalia rigo`.
2. O arquivo precisa conter o **primeiro nome** e o **sobrenome** da pessoa.
3. Variação de 1 letra no sobrenome (ex.: "Rigno" × "Rigo") só é aceita se nenhuma outra pessoa da equipe tiver o mesmo primeiro nome.
4. Arquivo que serve para duas pessoas, ou pessoa com dois arquivos: **ambíguo → sem foto** (nunca adivinhamos).

## Arquivos de imagem em `public/` (sem as pastas geradas)

`apple-touch-icon.png`, `dr. Vinicius-ramos.png`, `dr.Tiago-xavier.png`, `dr.anderson-barreto.png`, `dra.adrielle-cury.png`,
`dra.isabela-oliveira.png`, `dra.lara-rigo.png`, `dra.mirtes-castro.png`, `dra.nathalia-rigo.png`, `icon-192.png`, `icon-512.png`,
`icon-maskable-512.png`, `imagem-clinica2.png`, `imagem-clinica3.jpeg`, `imagem-da-clinica.png`, `larley-araujo.png`,
`logo-com-fundo.png`, `logo-rigo-1-transparente.png`, `logo-rigo-2-transparente.png`, `og-image.jpg`, `snapinsta-*.jpg` (3), `tamires-anjos.png`.

## Tabela final

| # | Profissional | Área | Registro | Arquivo original | Status | Foto no site |
|---|---|---|---|---|---|---|
| 1 | Dra. Lara Rigno | Ultrassonografia | CRM-BA 43391 | `dra.lara-rigo.png` | ✅ variação de grafia ("Rigo") aceita: única Lara | `/equipe/lara-rigno.webp` |
| 2 | Dra. Nathalia Rigo | Dermatologia | CRM-BA 43392 | `dra.nathalia-rigo.png` | ✅ | `/equipe/nathalia-rigo.webp` |
| 3 | Dr. Anderson Barreto | Clínica médica | CRM-BA 25424 | `dr.anderson-barreto.png` | ✅ | `/equipe/anderson-barreto.webp` |
| 4 | Dr. Vinicius Ramos | Medicina do trabalho | CRM-BA 34545 | `dr. Vinicius-ramos.png` | ✅ | `/equipe/vinicius-ramos.webp` |
| 5 | Dra. Mirtes Castro | Endocrinologia | CRM-BA 40175 | `dra.mirtes-castro.png` | ✅ | `/equipe/mirtes-castro.webp` |
| 6 | Dr. Tiago Xavier | Cardiologia e ecocardiografia | CRM-BA 29756 · RQE 28729 | `dr.Tiago-xavier.png` | ✅ | `/equipe/tiago-xavier.webp` |
| 7 | Tamires Anjos | Nutrição clínica | CRN 514810 | `tamires-anjos.png` | ✅ | `/equipe/tamires-anjos.webp` |
| 8 | Dra. Isabela Oliveira | Clínica geral | CRM-BA 52686 | `dra.isabela-oliveira.png` | ✅ | `/equipe/isabela-oliveira.webp` |
| 9 | Dra. Larley Araújo | Ginecologia | CRM-BA 19094 | `larley-araujo.png` | ✅ | `/equipe/larley-araujo.webp` |
| 10 | Dra. Adrielle Cury | Pediatria | CRM-BA 38036 | `dra.adrielle-cury.png` | ✅ | `/equipe/adrielle-cury.webp` |
| 11 | Cindy Matos | Ventosaterapia e massagem relaxante | COREN-BA 656.174 | `equipe/cindy-matos.png` | ✅ | `/equipe/cindy-matos.webp` |

Todas as fotos associadas foram abertas e conferidas: retratos de meio corpo, rosto visível, boa resolução (≈1090×1440), fundo transparente.

## Padronização (`npm run images`)

- Recorte 4:5 com o **topo da cabeça a 7% da altura** e a cabeça centralizada (medido pelo canal alfa do recorte), igual em todos os cards.
- Saída: `public/equipe/<id>.webp` + larguras 400/640/960/1280 + `<id>-face.webp` (160px, para as fileiras de avatares).
- Sem filtros, IA ou troca de fundo. Os originais em `public/` não são alterados. Halos de recorte **não** foram editados (depende de autorização).

## Teste (`npm run test:team`, roda antes de todo build)

Bloqueia o build se: um id se repetir; uma foto for usada por duas pessoas; `photo` não for `/equipe/<id>.webp` ou o arquivo
(ou alguma variante/avatar) não existir; a foto não tiver um original associado pelo nome; o `alt` ou a mensagem de WhatsApp
não citarem a própria pessoa (ou citarem outra); o registro estiver fora do formato (CRM-BA, CRN, COREN-BA, RQE).
Avisa quando existe foto disponível para alguém que ainda está com `photo: null`.
