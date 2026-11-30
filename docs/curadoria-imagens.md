# Curadoria de imagens (`public/`)

Gerado na Fase 0 (29/11/2026). Todas as imagens foram abertas e vistas. Os retratos da equipe estão em `docs/equipe-mapeamento.md`.

## Logotipos

| Arquivo | Tamanho | O que é | Uso recomendado |
|---|---|---|---|
| `snapinsta-1796003753033.jpg` | 1080×1343 | Logo completa (monograma RR dentro de um arco + "Clínica Rigo Rigno" + "Ultrassonografia, dermatologia e especialidades médicas") sobre fundo sálvia liso. **A versão mais limpa.** | Fonte para o favicon (recorte só do monograma), a `og-image` e referência de cor. |
| `logo-rigo-1-transparente.png` | 1080×1343 | A mesma logo vertical com fundo transparente: monograma e "Clínica" em dourado, "Rigo Rigno" em **creme** (some sobre fundo claro). | Só sobre fundo escuro (`#2E3A34`) ou sálvia: rodapé, seções escuras, intro. |
| `logo-rigo-2-transparente.png` | 577×577 | Logo horizontal toda em dourado, com fundo transparente. As bordas são serrilhadas e têm halo (veio de um mockup). | Header, provisoriamente. Em tamanho pequeno o serrilhado some. |
| `logo-com-fundo.png` | 577×577 | Mockup da logo horizontal em relevo dourado sobre uma parede verde-escura. | Não serve como logo no site (é foto de mockup). Pode virar textura decorativa, se fizer sentido. |

**Falta:** a logo em vetor (SVG, PDF ou AI). Com ela, o header, o favicon e a intro ficam nítidos em qualquer DPR. Peça ao designer da marca.

## Fotos da clínica

| Arquivo | Tamanho | Conteúdo | Problemas | Uso recomendado |
|---|---|---|---|---|
| `imagem-da-clinica.png` | 393×662 | Recepção: a logo dourada na parede, o balcão de madeira, uma planta e um galão de água. | Baixa resolução (captura de stories); um reflexo verde na parede; o galão de água no quadro; o calendário de mesa mostra "SEX 16 JAN". | Pequena (≤ 400px de largura), por exemplo num card da seção de localização ("o nosso espaço"). |
| `imagem-clinica2.png` | 395×657 | Consultório: a maca, nichos em arco de madeira, luminárias globo e a bancada. Luz quente e agradável. | Baixa resolução. Os nichos em arco conversam com o arco da logo. | Card pequeno, com máscara em arco (rima com a logo). A melhor das três. |
| `imagem-clinica3.jpeg` | 502×666 | A logo dourada na parede, com o calendário "SÁB 20 DEZ" em primeiro plano, com foco nele. | Baixa resolução; o calendário datado chama atenção. | Opcional, pequena. |

**Nenhuma foto da clínica aguenta o hero em tela cheia** (todas têm menos de 510px de largura). O hero deve ser composto com os **recortes da equipe** sobre formas orgânicas em sálvia/creme, o que funciona muito bem justamente porque as fotos têm fundo transparente.

**Pedir ao usuário, se possível:** fotos horizontais em alta resolução (≥ 2000px) da fachada, da recepção e de um consultório, e uma foto de grupo da equipe. A fachada também melhora a `og-image` e o SEO local.

## Materiais de conteúdo (não exibir como imagem)

| Arquivo | Conteúdo | Uso |
|---|---|---|
| `snapinsta-1796003766554.jpg` | Post "Missão / Visão" da clínica. | **Texto real da clínica**, que pode entrar no site como conteúdo (reescrito em HTML, não como imagem). Veja abaixo. |
| `snapinsta-1796003770378.jpg` | A paleta oficial: `#f5f2e6`, `#92a49b`, `#d0c396` (com CMYK), sobre uma textura de folhas. | Confirma a paleta da seção 5 do `AGENTS.md`. Só referência. |

### Texto da clínica (transcrito do post)

> **Missão:** Levar saúde e bem-estar à população de Piatã e região, oferecendo atendimentos de qualidade com profissionais comprometidos com o cuidado e a humanização.
>
> **Visão:** Ser referência em atendimento médico na região, contribuindo para uma comunidade mais saudável e com acesso facilitado à saúde.

Observação ética: "Ser referência" é uma aspiração (visão), não um superlativo comparativo, então pode entrar no site como "Nossa visão". Ainda assim, vale revisar com o diretor técnico.

## Achados sobre a identidade

- **O nome na logo e na parede da recepção é "Clínica Rigo Rigno"**, não "Clínica Rigno". Isso indica que o nome oficial é "Clínica Rigo Rigno", mas a confirmação é do usuário (seção 1 do `AGENTS.md`).
- A tagline da marca é "Ultrassonografia, dermatologia e especialidades médicas". Essa frase atribui especialidades à clínica, então, no site, ela só aparece quando houver RQE de ultrassonografia e de dermatologia (seção 6.3).
- A tipografia da logo é uma sans de contraste alto e terminais elegantes (estilo "Didact/Josefin com contraste"). Para os títulos, uma serifada suave como **Fraunces** conversa bem com ela; para o corpo, **Manrope** ou **Nunito Sans**.
- `public/favicon.ico` (o padrão do Angular) já foi removido do diretório de trabalho.
