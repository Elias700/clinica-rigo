# Mapeamento foto ↔ profissional

Gerado na Fase 0 (29/11/2026), conforme a seção 6.2 do `AGENTS.md`. A associação vem **somente do nome do arquivo**, nunca da aparência da pessoa.

## Arquivos de retrato encontrados em `public/`

| Arquivo original | Nome normalizado | Dimensões | Peso |
|---|---|---|---|
| `dra.lara-rigo.png` | `lara-rigo` | 1089×1444 | 1,8 MB |
| `dra.nathalia-rigo.png` | `nathalia-rigo` | 1089×1444 | 2,0 MB |
| `dr.anderson-barreto.png` | `anderson-barreto` | 1106×1422 | 1,8 MB |
| `dr. Vinicius-ramos.png` | `vinicius-ramos` | 1086×1448 | 1,7 MB |
| `dra.mirtes-castro.png` | `mirtes-castro` | 1089×1445 | 2,2 MB |
| `dr.Tiago-xavier.png` | `tiago-xavier` | 1090×1443 | 1,7 MB |
| `tamires-anjos.png` | `tamires-anjos` | 1092×1441 | 2,3 MB |
| `dra.isabela-oliveira.png` | `isabela-oliveira` | 1090×1443 | 1,6 MB |
| `larley-araujo.png` | `larley-araujo` | 1090×1443 | 1,7 MB |
| `dra.adrielle-cury.png` | `adrielle-cury` | 1092×1441 | 2,3 MB |

Todos são PNG com fundo transparente (recorte), proporção ~3:4, retrato de meio corpo, rosto visível e boa resolução.

## Tabela de associação

| # | Profissional (6.1) | Arquivo encontrado | Status | Observações da foto |
|---|---|---|---|---|
| 1 | Dra. Lara Rigno | `dra.lara-rigo.png` | ⚠️ ambíguo | O nome informado é **"Rigno"** e o arquivo diz **"rigo"**. O primeiro nome é único na equipe, mas a regra 6.2 proíbe resolver divergência de grafia por palpite. Retrato bom; halo avermelhado leve no contorno do cabelo. |
| 2 | Dra. Nathalia Rigo | `dra.nathalia-rigo.png` | ✅ associado | O nome e o sobrenome batem com o informado. Se a grafia confirmada for "Rigno", a associação continua válida (só existe uma Nathalia), mas o `name` muda. Halo avermelhado/amarelado no contorno do cabelo. |
| 3 | Dr. Anderson Barreto | `dr.anderson-barreto.png` | ✅ associado | Pose agachada, enquadramento mais aberto que os demais; o recorte em 4:5 precisa subir o centro. Bom estado. |
| 4 | Dr. Vinicius Ramos | `dr. Vinicius-ramos.png` | ✅ associado | Nome de arquivo com espaço e maiúscula (normalizado). O jaleco tem o bordado "Dr. Vinicius Ramos — Médico". Halo avermelhado leve na orelha. |
| 5 | Dra. Mirtes Castro | `dra.mirtes-castro.png` | ✅ associado | Cabeça levemente inclinada; halo amarelado no contorno do cabelo. |
| 6 | Dr. Tiago Xavier | `dr.Tiago-xavier.png` | ✅ associado | O jaleco tem o bordado "Dr. Tiago Xavier — Médico". O braço de uma cadeira aparece no canto inferior esquerdo (some com o recorte 4:5). |
| 7 | Tamires Anjos | `tamires-anjos.png` | ✅ associado | Sem jaleco (blusa clara). Bom recorte. |
| 8 | Dra. Isabela Oliveira | `dra.isabela-oliveira.png` | ✅ associado | Borda de mesa na base; halo leve no cabelo. |
| 9 | Dra. Larley Araújo | `larley-araujo.png` | ✅ associado | O arquivo não tem "dra." nem acento (normalizado: `larley-araujo`). Pequenos resíduos brancos do recorte à direita. |
| 10 | Dra. Adrielle Cury | `dra.adrielle-cury.png` | ✅ associado | Halo amarelado no cabelo ruivo. |
| 11 | Cindy Matos | — | ❌ sem foto | Nenhum arquivo com "cindy" ou "matos". O card usa um avatar com as iniciais "CM" sobre fundo sálvia. |

**Arquivos sem profissional correspondente:** nenhum.
**Arquivos duplicados para a mesma pessoa:** nenhum.

## Decisões até a confirmação do usuário

- `lara-rigno` → `photo: null` (avatar "LR") **até o usuário confirmar** que `dra.lara-rigo.png` é a Dra. Lara Rigno, ou corrigir o nome/arquivo.
- `cindy-matos` → `photo: null` (avatar "CM").
- Os demais (9) → foto liberada.

## Estado final (Fase 4, 30/11/2026)

| Profissional | Foto no site | Arquivo publicado | Área exibida |
|---|---|---|---|
| Dra. Lara Rigno | avatar "LR" (aguarda confirmação do arquivo `dra.lara-rigo.png`) | — | não (sem RQE) |
| Dra. Nathalia Rigo | ✅ | `public/equipe/nathalia-rigo.webp` | não (sem RQE) |
| Dr. Anderson Barreto | ✅ | `public/equipe/anderson-barreto.webp` | não (sem RQE) |
| Dr. Vinicius Ramos | ✅ | `public/equipe/vinicius-ramos.webp` | não (sem RQE) |
| Dra. Mirtes Castro | ✅ | `public/equipe/mirtes-castro.webp` | não (sem RQE) |
| Dr. Tiago Xavier | ✅ | `public/equipe/tiago-xavier.webp` | não (RQE 28729 informado, mas sem a especialidade a que se refere) |
| Tamires Anjos | ✅ | `public/equipe/tamires-anjos.webp` | sim: "Nutrição clínica" (área da própria profissão, não especialidade médica) |
| Dra. Isabela Oliveira | ✅ | `public/equipe/isabela-oliveira.webp` | não (sem RQE) |
| Dra. Larley Araújo | ✅ | `public/equipe/larley-araujo.webp` | não (sem RQE) |
| Dra. Adrielle Cury | ✅ | `public/equipe/adrielle-cury.webp` | não (sem RQE) |
| Cindy Matos | avatar "CM" (sem arquivo) | — | "Enfermagem" (categoria, cargo a confirmar) |

## Como a associação é protegida

- `scripts/team-photo-map.mjs` é a **única** tabela id → arquivo original. Só entram pares ✅.
- `npm run images` recorta em 4:5 a partir do topo e gera `public/equipe/<id>.webp` + larguras 400/640/960/1280 (WebP com transparência). Os originais em `public/` não são alterados.
- `npm run test:team` roda antes de todo `npm run build` e **bloqueia o build** se: um id se repetir, uma foto for usada por duas pessoas, o caminho da foto não for `/equipe/<id>.webp`, o arquivo original não contiver o nome da pessoa, o `alt` ou a mensagem de WhatsApp não citarem o nome certo, ou um médico exibir área sem RQE.
- Bordas (halos de recorte) **não foram editadas**: depende de autorização.
