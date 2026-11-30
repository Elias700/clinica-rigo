/**
 * Áreas de atendimento (prompt v2, tabela 1.1). A ordem é a dos filtros da equipe.
 * Uma área só aparece no site se houver pelo menos um profissional ativo nela (team.ts → `areas`).
 * Otorrinolaringologia e geriatria ficam fora até haver profissional confirmado.
 */
import { AreaId, membersOfArea } from './team';

export type IconName =
  | 'ultrasound' | 'stethoscope' | 'briefcase' | 'skin' | 'child'
  | 'thyroid' | 'heart' | 'flower' | 'leaf' | 'nurse' | 'ear' | 'cane';

export type LifeStageId = 'infancia' | 'adulta' | 'trabalho' | 'maturidade';

export interface Specialty {
  id: AreaId;
  name: string;
  /** Rótulo curto (chips do filtro). */
  short: string;
  description: string;
  icon: IconName;
  /** Áreas com seção própria na página: card largo no grid. */
  featured?: boolean;
  /** Âncora da seção própria, quando existe. */
  anchor?: string;
  stages: LifeStageId[];
}

const ALL: Specialty[] = [
  {
    id: 'ultrassonografia', name: 'Ultrassonografia', short: 'Ultrassonografia', icon: 'ultrasound', featured: true, anchor: '#exames',
    description: 'Exames de imagem realizados na própria clínica, com orientação de preparo antes do exame.',
    stages: ['adulta', 'maturidade'],
  },
  {
    id: 'dermatologia', name: 'Dermatologia', short: 'Dermatologia', icon: 'skin',
    description: 'Cuidado com a saúde da pele, dos cabelos e das unhas.',
    stages: ['adulta', 'maturidade'],
  },
  {
    id: 'clinica-medica', name: 'Clínica médica', short: 'Clínica médica', icon: 'stethoscope',
    description: 'Consultas de rotina, prevenção e acompanhamento da saúde do adulto.',
    stages: ['adulta', 'trabalho', 'maturidade'],
  },
  {
    id: 'medicina-do-trabalho', name: 'Medicina do trabalho', short: 'Medicina do trabalho', icon: 'briefcase', featured: true, anchor: '#empresas',
    description: 'Saúde ocupacional para empresas e colaboradores, com atendimento organizado na clínica.',
    stages: ['trabalho'],
  },
  {
    id: 'endocrinologia', name: 'Endocrinologia', short: 'Endocrinologia', icon: 'thyroid',
    description: 'Hormônios, tireoide, diabetes e metabolismo.',
    stages: ['adulta', 'maturidade'],
  },
  {
    id: 'cardiologia', name: 'Cardiologia', short: 'Cardiologia', icon: 'heart',
    description: 'Avaliação e acompanhamento da saúde do coração, incluindo ecocardiografia.',
    stages: ['adulta', 'trabalho', 'maturidade'],
  },
  {
    id: 'nutricao', name: 'Nutrição clínica', short: 'Nutrição', icon: 'leaf',
    description: 'Orientação alimentar individualizada para cada momento da vida.',
    stages: ['infancia', 'adulta', 'maturidade'],
  },
  {
    id: 'ginecologia', name: 'Ginecologia', short: 'Ginecologia', icon: 'flower',
    description: 'Saúde da mulher em cada fase, com consultas preventivas.',
    stages: ['adulta', 'maturidade'],
  },
  {
    id: 'pediatria', name: 'Pediatria', short: 'Pediatria', icon: 'child',
    description: 'Acompanhamento da saúde e do desenvolvimento das crianças.',
    stages: ['infancia'],
  },
  {
    id: 'enfermagem', name: 'Enfermagem', short: 'Enfermagem', icon: 'nurse',
    description: 'Acolhimento e apoio da equipe de enfermagem durante o seu atendimento.',
    stages: ['infancia', 'adulta', 'trabalho', 'maturidade'],
  },
];

export const SPECIALTIES: Specialty[] = ALL.filter((s) => membersOfArea(s.id).length > 0);

export function specialtyById(id: string): Specialty | undefined {
  return SPECIALTIES.find((s) => s.id === id);
}

export interface LifeStage {
  id: LifeStageId;
  title: string;
  text: string;
  /** Foto da fase (retrato padronizado da equipe ou foto da clínica). */
  image: string;
  imageAlt: string;
}

export const LIFE_STAGES: LifeStage[] = [
  {
    id: 'infancia', title: 'Infância', text: 'Os primeiros cuidados, o crescimento e as consultas de rotina, com pediatria e nutrição.',
    image: '/equipe/adrielle-cury.webp', imageAlt: 'Retrato da Dra. Adrielle Cury',
  },
  {
    id: 'adulta', title: 'Vida adulta', text: 'Prevenção, exames e acompanhamento para o dia a dia, com várias áreas no mesmo lugar.',
    image: '/equipe/isabela-oliveira.webp', imageAlt: 'Retrato da Dra. Isabela Oliveira',
  },
  {
    id: 'trabalho', title: 'Trabalho', text: 'A saúde de quem trabalha, com medicina do trabalho e apoio às empresas.',
    image: '/equipe/vinicius-ramos.webp', imageAlt: 'Retrato do Dr. Vinicius Ramos',
  },
  {
    id: 'maturidade', title: 'Maturidade', text: 'Acompanhamento próximo para viver cada fase com bem-estar.',
    image: '/equipe/mirtes-castro.webp', imageAlt: 'Retrato da Dra. Mirtes Castro',
  },
];

/** Áreas de uma fase (só as que existem no site). Enfermagem fica de fora dos chips das fases. */
export function specialtiesForStage(stage: LifeStageId): Specialty[] {
  return SPECIALTIES.filter((s) => s.id !== 'enfermagem' && s.stages.includes(stage));
}
