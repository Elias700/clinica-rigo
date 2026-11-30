/**
 * Áreas de atendimento da clínica (AGENTS.md 6.3).
 *
 * Exibidas como SERVIÇOS DA CLÍNICA, nunca atribuídas a um médico sem RQE.
 * Os cards não citam nomes de profissionais. `visible: false` oculta a área do site inteiro.
 *
 * TODO (revisão com o diretor técnico): confirmar cada área exibida e informar os RQEs.
 */

export type IconName =
  | 'ultrasound' | 'stethoscope' | 'briefcase' | 'skin' | 'child'
  | 'thyroid' | 'heart' | 'flower' | 'leaf' | 'ear' | 'cane';

export type LifeStageId = 'infancia' | 'adulta' | 'trabalho' | 'maturidade';

export interface Specialty {
  id: string;
  name: string;
  description: string;
  icon: IconName;
  /** De onde vem: citada pela clínica ou presente só pela equipe. */
  source: 'clinica' | 'equipe';
  visible: boolean;
  stages: LifeStageId[];
}

export const SPECIALTIES: Specialty[] = [
  {
    id: 'ultrassonografia', name: 'Ultrassonografia', icon: 'ultrasound', source: 'clinica', visible: true,
    description: 'Exames de imagem por ultrassom, realizados na própria clínica.',
    stages: ['adulta', 'maturidade'],
  },
  {
    id: 'clinica-medica', name: 'Clínica médica', icon: 'stethoscope', source: 'clinica', visible: true,
    description: 'Consultas de rotina, check-up e acompanhamento da saúde do adulto.',
    stages: ['adulta', 'maturidade'],
  },
  {
    id: 'medicina-do-trabalho', name: 'Medicina do trabalho', icon: 'briefcase', source: 'clinica', visible: true,
    description: 'Saúde ocupacional para empresas e colaboradores.',
    stages: ['trabalho'],
  },
  {
    id: 'dermatologia', name: 'Dermatologia', icon: 'skin', source: 'clinica', visible: true,
    description: 'Cuidado com a saúde da pele, dos cabelos e das unhas.',
    stages: ['adulta', 'maturidade'],
  },
  {
    id: 'pediatria', name: 'Pediatria', icon: 'child', source: 'clinica', visible: true,
    description: 'Acompanhamento da saúde e do desenvolvimento das crianças.',
    stages: ['infancia'],
  },
  {
    id: 'endocrinologia', name: 'Endocrinologia', icon: 'thyroid', source: 'equipe', visible: true,
    description: 'Hormônios, tireoide, diabetes e metabolismo.',
    stages: ['adulta', 'maturidade'],
  },
  {
    id: 'cardiologia', name: 'Cardiologia', icon: 'heart', source: 'equipe', visible: true,
    description: 'Avaliação e acompanhamento da saúde do coração.',
    stages: ['adulta', 'trabalho', 'maturidade'],
  },
  {
    id: 'ginecologia', name: 'Ginecologia', icon: 'flower', source: 'equipe', visible: true,
    description: 'Saúde da mulher em cada fase, com consultas preventivas.',
    stages: ['adulta'],
  },
  {
    id: 'nutricao', name: 'Nutrição clínica', icon: 'leaf', source: 'equipe', visible: true,
    description: 'Orientação alimentar individualizada para cada momento da vida.',
    stages: ['infancia', 'adulta', 'maturidade'],
  },
  // Citadas pela clínica, mas sem profissional na lista da equipe: ocultas até confirmação.
  {
    id: 'otorrinolaringologia', name: 'Otorrinolaringologia', icon: 'ear', source: 'clinica', visible: false,
    description: 'Ouvido, nariz e garganta.',
    stages: ['infancia', 'adulta', 'maturidade'],
  },
  {
    id: 'geriatria', name: 'Geriatria', icon: 'cane', source: 'clinica', visible: false,
    description: 'Cuidado integral da saúde da pessoa idosa.',
    stages: ['maturidade'],
  },
];

export const VISIBLE_SPECIALTIES = SPECIALTIES.filter((s) => s.visible);

export interface LifeStage {
  id: LifeStageId;
  title: string;
  text: string;
}

export const LIFE_STAGES: LifeStage[] = [
  { id: 'infancia', title: 'Infância', text: 'Os primeiros cuidados, o crescimento e as consultas de rotina.' },
  { id: 'adulta', title: 'Vida adulta', text: 'Prevenção, exames e acompanhamento para o dia a dia.' },
  { id: 'trabalho', title: 'Trabalho', text: 'A saúde de quem trabalha, com apoio às empresas.' },
  { id: 'maturidade', title: 'Maturidade', text: 'Acompanhamento próximo para viver cada fase com bem-estar.' },
];

export function specialtiesForStage(stage: LifeStageId): Specialty[] {
  return VISIBLE_SPECIALTIES.filter((s) => s.stages.includes(stage));
}
