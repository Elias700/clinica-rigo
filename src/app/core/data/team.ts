/**
 * Equipe — fonte da verdade (AGENTS.md, seção 6.1). Nomes e registros EXATAMENTE como informados.
 *
 * Regras (AGENTS.md 6.2 e 6.3):
 * - `photo` só para fotos com status ✅ em docs/equipe-mapeamento.md. Sem foto: null (avatar de iniciais).
 * - A especialidade de um médico só aparece com `rqe` E `rqeSpecialty` preenchidos.
 * - Nunca invente bio, formação, idade, tempo de experiência ou horários.
 *
 * Este arquivo não pode importar nada: ele também é lido pelo script scripts/check-team.mjs.
 */

export type MemberKind = 'medico' | 'nutricao' | 'enfermagem';

export interface TeamMember {
  id: string;
  name: string;
  title: 'Dra.' | 'Dr.' | '';
  kind: MemberKind;
  profession: string;
  /** Área informada. Para médicos, só aparece com RQE (ver `showsArea`). */
  area: string;
  council: string;
  rqe?: string;
  rqeSpecialty?: string;
  photo: string | null;
  photoAlt: string;
  bio?: string;
  whatsappMessage: string;
  order: number;
  enabled: boolean;
}

const msg = (who: string) => `Olá! Gostaria de agendar uma consulta com ${who}.`;

export const TEAM: TeamMember[] = [
  {
    id: 'lara-rigno',
    name: 'Lara Rigno', // TODO: confirmar a grafia ("Rigno" informado × arquivo "dra.lara-rigo.png")
    title: 'Dra.',
    kind: 'medico',
    profession: 'Médica',
    area: 'Ultrassonografia',
    council: 'CRM 43391', // TODO: UF do CRM
    // rqe: TODO
    photo: null, // ⚠️ ambíguo: aguardando confirmação de que dra.lara-rigo.png é a Dra. Lara Rigno
    photoAlt: 'Retrato da Dra. Lara Rigno',
    whatsappMessage: msg('a Dra. Lara Rigno'),
    order: 1,
    enabled: true,
  },
  {
    id: 'nathalia-rigo',
    name: 'Nathalia Rigo', // TODO: confirmar a grafia "Rigo"/"Rigno"
    title: 'Dra.',
    kind: 'medico',
    profession: 'Médica',
    area: 'Dermatologia',
    council: 'CRM 43392', // TODO: UF do CRM
    photo: '/equipe/nathalia-rigo.webp',
    photoAlt: 'Retrato da Dra. Nathalia Rigo',
    whatsappMessage: msg('a Dra. Nathalia Rigo'),
    order: 2,
    enabled: true,
  },
  {
    id: 'anderson-barreto',
    name: 'Anderson Barreto',
    title: 'Dr.',
    kind: 'medico',
    profession: 'Médico',
    area: '',
    council: 'CRM-BA 25424',
    photo: '/equipe/anderson-barreto.webp',
    photoAlt: 'Retrato do Dr. Anderson Barreto',
    whatsappMessage: msg('o Dr. Anderson Barreto'),
    order: 3,
    enabled: true,
  },
  {
    id: 'vinicius-ramos',
    name: 'Vinicius Ramos',
    title: 'Dr.',
    kind: 'medico',
    profession: 'Médico',
    area: 'Medicina do trabalho',
    council: 'CRM 34545', // TODO: UF do CRM
    photo: '/equipe/vinicius-ramos.webp',
    photoAlt: 'Retrato do Dr. Vinicius Ramos',
    whatsappMessage: msg('o Dr. Vinicius Ramos'),
    order: 4,
    enabled: true,
  },
  {
    id: 'mirtes-castro',
    name: 'Mirtes Castro',
    title: 'Dra.',
    kind: 'medico',
    profession: 'Médica',
    area: 'Endocrinologia',
    council: 'CRM-BA 40175',
    photo: '/equipe/mirtes-castro.webp',
    photoAlt: 'Retrato da Dra. Mirtes Castro',
    whatsappMessage: msg('a Dra. Mirtes Castro'),
    order: 5,
    enabled: true,
  },
  {
    id: 'tiago-xavier',
    name: 'Tiago Xavier',
    title: 'Dr.',
    kind: 'medico',
    profession: 'Médico',
    area: 'Cardiologia e ecocardiografia',
    council: 'CRM 29756', // TODO: UF do CRM
    rqe: 'RQE 28729',
    // rqeSpecialty: TODO — confirmar se o RQE 28729 é de Cardiologia e/ou Ecocardiografia.
    // Enquanto vazio, o card NÃO mostra a especialidade.
    photo: '/equipe/tiago-xavier.webp',
    photoAlt: 'Retrato do Dr. Tiago Xavier',
    whatsappMessage: msg('o Dr. Tiago Xavier'),
    order: 6,
    enabled: true,
  },
  {
    id: 'tamires-anjos',
    name: 'Tamires Anjos',
    title: '',
    kind: 'nutricao',
    profession: 'Nutricionista',
    area: 'Nutrição clínica',
    council: 'CRN 514810', // TODO: região do CRN (ex.: CRN-5)
    photo: '/equipe/tamires-anjos.webp',
    photoAlt: 'Retrato de Tamires Anjos',
    whatsappMessage: msg('a nutricionista Tamires Anjos'),
    order: 7,
    enabled: true,
  },
  {
    id: 'isabela-oliveira',
    name: 'Isabela Oliveira',
    title: 'Dra.',
    kind: 'medico',
    profession: 'Médica',
    area: 'Clínica geral', // "Clínica Médica" é especialidade e exige RQE
    council: 'CRM-BA 52686',
    photo: '/equipe/isabela-oliveira.webp',
    photoAlt: 'Retrato da Dra. Isabela Oliveira',
    whatsappMessage: msg('a Dra. Isabela Oliveira'),
    order: 8,
    enabled: true,
  },
  {
    id: 'larley-araujo',
    name: 'Larley Araújo',
    title: 'Dra.',
    kind: 'medico',
    profession: 'Médica',
    area: 'Ginecologia',
    council: 'CRM 19094', // TODO: UF do CRM
    photo: '/equipe/larley-araujo.webp',
    photoAlt: 'Retrato da Dra. Larley Araújo',
    whatsappMessage: msg('a Dra. Larley Araújo'),
    order: 9,
    enabled: true,
  },
  {
    id: 'adrielle-cury',
    name: 'Adrielle Cury',
    title: 'Dra.',
    kind: 'medico',
    profession: 'Médica',
    area: 'Pediatria',
    council: 'CRM 38036', // TODO: UF do CRM
    photo: '/equipe/adrielle-cury.webp',
    photoAlt: 'Retrato da Dra. Adrielle Cury',
    whatsappMessage: msg('a Dra. Adrielle Cury'),
    order: 10,
    enabled: true,
  },
  {
    id: 'cindy-matos',
    name: 'Cindy Matos',
    title: '',
    kind: 'enfermagem',
    profession: 'Enfermagem', // TODO: confirmar a função (enfermeira? técnica de enfermagem?)
    area: 'Enfermagem',
    council: 'COREN-BA 656174',
    photo: null, // ❌ sem foto
    photoAlt: 'Retrato de Cindy Matos',
    whatsappMessage: msg('Cindy Matos'),
    order: 11,
    enabled: true,
  },
];

/** Médico: área só com RQE + especialidade do RQE. Não médicos: a área informada. */
export function showsArea(m: TeamMember): boolean {
  if (m.kind === 'medico') return Boolean(m.rqe && m.rqeSpecialty);
  return Boolean(m.area) && m.area !== m.profession;
}

export function displayArea(m: TeamMember): string {
  if (!showsArea(m)) return '';
  return m.kind === 'medico' ? `${m.rqeSpecialty} · ${m.rqe}` : m.area;
}

/** Grupo do filtro: especialidade com RQE, ou a categoria profissional (nunca área sem RQE). */
export function filterGroup(m: TeamMember): string {
  if (m.kind === 'medico') return showsArea(m) ? (m.rqeSpecialty as string) : 'Médicos';
  return m.kind === 'nutricao' ? 'Nutrição' : 'Enfermagem';
}

export function fullName(m: TeamMember): string {
  return m.title ? `${m.title} ${m.name}` : m.name;
}

/** "a Dra. Nathalia", "o Dr. Tiago", "Tamires". */
export function shortCallName(m: TeamMember): string {
  const first = m.name.split(' ')[0];
  if (m.title === 'Dra.') return `a Dra. ${first}`;
  if (m.title === 'Dr.') return `o Dr. ${first}`;
  return first;
}

export function initials(m: TeamMember): string {
  const parts = m.name.split(' ').filter(Boolean);
  return (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : '')).toUpperCase();
}

export const ACTIVE_TEAM = TEAM.filter((m) => m.enabled).sort((a, b) => a.order - b.order);
