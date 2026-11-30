/**
 * Fonte única dos dados da clínica.
 * Regra: campo vazio ('' / null / []) = oculto na tela. Nunca escreva placeholder visível.
 */

export const SITE = {
  /** TODO: grafia a confirmar. A logo e a parede da recepção dizem "Clínica Rigo Rigno". */
  name: 'Clínica Rigno',
  shortName: 'Rigno',
  tagline: 'Saúde e bem-estar com atendimento humanizado.',
  /** false = noindex,nofollow + robots.txt bloqueando. Ao lançar: true (ver README). */
  launched: false,
  /** TODO: domínio definitivo, com https e sem barra final. Ex.: 'https://www.clinica.com.br' */
  url: '',
  locale: 'pt_BR',
  themeColor: '#2E3A34',
} as const;

export const CLINIC = {
  neighborhood: 'Piatã',
  city: 'Salvador',
  state: 'BA',
  country: 'BR',
  /** TODO: rua e número. */
  streetAddress: '',
  /** TODO: CEP. */
  postalCode: '',
  /** TODO: coordenadas (para o mapa e o schema). */
  geo: null as { lat: number; lng: number } | null,
  /** TODO: horários. Ex.: [{ days: 'Segunda a sexta', hours: '7h às 19h' }] */
  openingHours: [] as { days: string; hours: string }[],
  /** TODO: telefone fixo, se houver (só dígitos com DDD). */
  phone: '',
  /** TODO: URL do Instagram. */
  instagram: '',
  /** URL do Facebook (opcional). */
  facebook: '',
  /** TODO: convênios aceitos. */
  insurances: [] as string[],
  /** TODO: obrigatório na publicidade (Res. CFM 2.336/2023). */
  technicalDirector: null as { name: string; crm: string; rqe?: string } | null,
  /** TODO: CNPJ. */
  cnpj: '',
  /** TODO: inscrição da clínica no CRM-BA. */
  crmRegistration: '',
  /** Texto real da clínica (post "Missão / Visão" do Instagram). */
  mission:
    'Levar saúde e bem-estar à população de Piatã e região, oferecendo atendimentos de qualidade com profissionais comprometidos com o cuidado e a humanização.',
  vision:
    'Ser referência em atendimento médico na região, contribuindo para uma comunidade mais saudável e com acesso facilitado à saúde.',
};

export const WHATSAPP = {
  number: '', // TODO: DDI + DDD + número, só dígitos. Ex.: '5571999999999'
  messages: {
    default: `Olá! Vim pelo site da ${SITE.name} e gostaria de agendar uma consulta.`,
    specialty: `Olá! Gostaria de agendar uma consulta de {especialidade} na ${SITE.name}.`,
    professional: 'Olá! Gostaria de agendar uma consulta com {profissional}.',
    companies: 'Olá! Sou de uma empresa e gostaria de informações sobre medicina do trabalho.',
    ultrasound: `Olá! Gostaria de informações sobre os exames de ultrassonografia da ${SITE.name}.`,
    therapy: `Olá! Vim pelo site da ${SITE.name} e gostaria de agendar uma sessão de ventosaterapia ou massagem relaxante.`,
    nursing: `Olá! Vim pelo site da ${SITE.name} e gostaria de falar com a equipe de enfermagem.`,
  },
};

/** TODO: exames de ultrassonografia oferecidos (só os confirmados pela clínica). */
export const ULTRASOUND_EXAMS: string[] = [];

/** TODO: serviços de medicina do trabalho confirmados (ex.: exame admissional, ASO). */
export const OCCUPATIONAL_SERVICES: string[] = [];

/** Formulário de contato: vazio = o envio abre o WhatsApp com os dados preenchidos. */
export const CONTACT_FORM = {
  endpoint: '', // TODO: endpoint (ex.: Formspree, função serverless) para receber o formulário
};

export const NAV_LINKS = [
  { label: 'Especialidades', href: '#especialidades' },
  { label: 'Equipe', href: '#equipe' },
  { label: 'Exames', href: '#exames' },
  { label: 'Empresas', href: '#empresas' },
  { label: 'Localização', href: '#localizacao' },
  { label: 'Contato', href: '#fale-conosco' },
] as const;

/** Pendências de publicação (avisadas no console em desenvolvimento, nunca na tela). */
export function launchPendencies(): string[] {
  const p: string[] = [];
  if (!CLINIC.technicalDirector) p.push('Diretor(a) técnico(a) médico(a) com CRM');
  if (!CLINIC.cnpj) p.push('CNPJ');
  if (!CLINIC.crmRegistration) p.push('Registro da clínica no CRM-BA');
  if (!CLINIC.streetAddress) p.push('Endereço completo');
  if (!WHATSAPP.number) p.push('Número do WhatsApp');
  if (!SITE.url) p.push('Domínio');
  return p;
}
