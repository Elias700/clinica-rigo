/**
 * Equipe — fonte da verdade. Dados oficiais informados pela clínica (prompt v2, tabela 1.1),
 * exatamente como recebidos.
 *
 * Regras:
 * - `photo`: preencha com `/equipe/<id>.webp` depois de colocar o retrato em public/ (com o nome
 *   da pessoa no arquivo) e rodar `npm run images`. Sem foto: null → placeholder com iniciais.
 * - `area`: o NOME DA ÁREA (ex.: "Dermatologia"), não o título ("dermatologista").
 * - `rqe`: vazio até a clínica informar. Quando preenchido (ex.: 'RQE 12345'), aparece
 *   automaticamente ao lado do CRM, nos cards, no perfil e no JSON-LD.
 *   Atenção (CFM, Res. 2.336/2023): anunciar ESPECIALIDADE médica exige RQE. A exibição da área
 *   sem RQE foi uma decisão da clínica (prompt v2); vale revisar com o diretor técnico.
 * - Nunca invente bio, formação, idade, tempo de experiência ou horários.
 *
 * Este arquivo não pode importar nada: ele também é lido pelos scripts em scripts/.
 */

export type MemberKind = 'medico' | 'nutricao' | 'enfermagem';

/** Ids das áreas (iguais aos de specialties.ts). Usados no filtro da equipe e nos cards de área. */
export type AreaId =
  | 'ultrassonografia' | 'dermatologia' | 'clinica-medica' | 'medicina-do-trabalho' | 'endocrinologia'
  | 'cardiologia' | 'nutricao' | 'ginecologia' | 'pediatria' | 'enfermagem';

export interface TeamMember {
  id: string;
  name: string;
  title: 'Dra.' | 'Dr.' | '';
  kind: MemberKind;
  /** Texto exibido no card (nome da área, como na tabela oficial). */
  area: string;
  /** Áreas em que a pessoa aparece no filtro e nos cards de especialidade. */
  areas: AreaId[];
  /** Registro no conselho, com UF. Ex.: 'CRM-BA 43391'. */
  council: string;
  /** Ex.: 'RQE 28729'. Vazio = não exibe. */
  rqe: string;
  photo: string | null;
  photoAlt: string;
  /** Só se fornecida pela clínica. Vazio = oculta no perfil. */
  bio: string;
  whatsappMessage: string;
  order: number;
  enabled: boolean;
}

const consulta = (who: string) => `Olá! Vim pelo site e gostaria de agendar uma consulta com ${who}.`;

export const TEAM: TeamMember[] = [
  {
    id: 'lara-rigno', name: 'Lara Rigno', title: 'Dra.', kind: 'medico',
    area: 'Ultrassonografia', areas: ['ultrassonografia'],
    council: 'CRM-BA 43391', rqe: '',
    photo: '/equipe/lara-rigno.webp', photoAlt: 'Retrato da Dra. Lara Rigno', bio: '',
    whatsappMessage: consulta('a Dra. Lara Rigno'), order: 1, enabled: true,
  },
  {
    id: 'nathalia-rigo', name: 'Nathalia Rigo', title: 'Dra.', kind: 'medico',
    area: 'Dermatologia', areas: ['dermatologia'],
    council: 'CRM-BA 43392', rqe: '',
    photo: '/equipe/nathalia-rigo.webp', photoAlt: 'Retrato da Dra. Nathalia Rigo', bio: '',
    whatsappMessage: consulta('a Dra. Nathalia Rigo'), order: 2, enabled: true,
  },
  {
    id: 'anderson-barreto', name: 'Anderson Barreto', title: 'Dr.', kind: 'medico',
    area: 'Clínica médica', areas: ['clinica-medica'],
    council: 'CRM-BA 25424', rqe: '',
    photo: '/equipe/anderson-barreto.webp', photoAlt: 'Retrato do Dr. Anderson Barreto', bio: '',
    whatsappMessage: consulta('o Dr. Anderson Barreto'), order: 3, enabled: true,
  },
  {
    id: 'vinicius-ramos', name: 'Vinicius Ramos', title: 'Dr.', kind: 'medico',
    area: 'Medicina do trabalho', areas: ['medicina-do-trabalho'],
    council: 'CRM-BA 34545', rqe: '',
    photo: '/equipe/vinicius-ramos.webp', photoAlt: 'Retrato do Dr. Vinicius Ramos', bio: '',
    whatsappMessage: consulta('o Dr. Vinicius Ramos'), order: 4, enabled: true,
  },
  {
    id: 'mirtes-castro', name: 'Mirtes Castro', title: 'Dra.', kind: 'medico',
    area: 'Endocrinologia', areas: ['endocrinologia'],
    council: 'CRM-BA 40175', rqe: '',
    photo: '/equipe/mirtes-castro.webp', photoAlt: 'Retrato da Dra. Mirtes Castro', bio: '',
    whatsappMessage: consulta('a Dra. Mirtes Castro'), order: 5, enabled: true,
  },
  {
    id: 'tiago-xavier', name: 'Tiago Xavier', title: 'Dr.', kind: 'medico',
    area: 'Cardiologia e ecocardiografia', areas: ['cardiologia', 'ultrassonografia'],
    council: 'CRM-BA 29756', rqe: 'RQE 28729',
    photo: '/equipe/tiago-xavier.webp', photoAlt: 'Retrato do Dr. Tiago Xavier', bio: '',
    whatsappMessage: consulta('o Dr. Tiago Xavier'), order: 6, enabled: true,
  },
  {
    id: 'tamires-anjos', name: 'Tamires Anjos', title: '', kind: 'nutricao',
    area: 'Nutrição clínica', areas: ['nutricao'],
    council: 'CRN 514810', rqe: '',
    photo: '/equipe/tamires-anjos.webp', photoAlt: 'Retrato de Tamires Anjos', bio: '',
    whatsappMessage: consulta('a nutricionista Tamires Anjos'), order: 7, enabled: true,
  },
  {
    id: 'isabela-oliveira', name: 'Isabela Oliveira', title: 'Dra.', kind: 'medico',
    area: 'Clínica geral', areas: ['clinica-medica'],
    council: 'CRM-BA 52686', rqe: '',
    photo: '/equipe/isabela-oliveira.webp', photoAlt: 'Retrato da Dra. Isabela Oliveira', bio: '',
    whatsappMessage: consulta('a Dra. Isabela Oliveira'), order: 8, enabled: true,
  },
  {
    id: 'larley-araujo', name: 'Larley Araújo', title: 'Dra.', kind: 'medico',
    area: 'Ginecologia', areas: ['ginecologia'],
    council: 'CRM-BA 19094', rqe: '',
    photo: '/equipe/larley-araujo.webp', photoAlt: 'Retrato da Dra. Larley Araújo', bio: '',
    whatsappMessage: consulta('a Dra. Larley Araújo'), order: 9, enabled: true,
  },
  {
    id: 'adrielle-cury', name: 'Adrielle Cury', title: 'Dra.', kind: 'medico',
    area: 'Pediatria', areas: ['pediatria'],
    council: 'CRM-BA 38036', rqe: '',
    photo: '/equipe/adrielle-cury.webp', photoAlt: 'Retrato da Dra. Adrielle Cury', bio: '',
    whatsappMessage: consulta('a Dra. Adrielle Cury'), order: 10, enabled: true,
  },
  {
    id: 'cindy-matos', name: 'Cindy Matos', title: '', kind: 'enfermagem',
    area: 'Enfermagem', areas: ['enfermagem'],
    council: 'COREN-BA 656174', rqe: '',
    photo: null, photoAlt: 'Retrato de Cindy Matos', bio: '',
    whatsappMessage: 'Olá! Vim pelo site e gostaria de falar com Cindy Matos, da equipe de enfermagem.',
    order: 11, enabled: true,
  },
];

export const ACTIVE_TEAM = TEAM.filter((m) => m.enabled).sort((a, b) => a.order - b.order);

export function fullName(m: TeamMember): string {
  return m.title ? `${m.title} ${m.name}` : m.name;
}

/** "CRM-BA 29756 · RQE 28729" (o RQE só aparece quando preenchido). */
export function registry(m: TeamMember): string {
  return m.rqe ? `${m.council} · ${m.rqe}` : m.council;
}

/** "a Dra. Lara", "o Dr. Tiago", "Tamires". */
export function shortCallName(m: TeamMember): string {
  const first = m.name.split(' ')[0];
  if (m.title === 'Dra.') return `a Dra. ${first}`;
  if (m.title === 'Dr.') return `o Dr. ${first}`;
  return first;
}

/** "Dra. Lara", "Dr. Tiago", "Tamires" (para botões curtos). */
export function shortName(m: TeamMember): string {
  const first = m.name.split(' ')[0];
  return m.title ? `${m.title} ${first}` : first;
}

export function initials(m: TeamMember): string {
  const parts = m.name.split(' ').filter(Boolean);
  return (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : '')).toUpperCase();
}

export function membersOfArea(area: AreaId): TeamMember[] {
  return ACTIVE_TEAM.filter((m) => m.areas.includes(area));
}

export function memberById(id: string): TeamMember | undefined {
  return ACTIVE_TEAM.find((m) => m.id === id);
}
