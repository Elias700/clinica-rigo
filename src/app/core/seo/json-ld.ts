import { CLINIC, SITE } from '../data/site-content';
import { FaqItem } from '../data/faq';
import { ACTIVE_TEAM, AreaId, TeamMember, fullName } from '../data/team';
import { SPECIALTIES } from '../data/specialties';

/**
 * JSON-LD. Sem campos inventados e sem avaliações.
 * Áreas: as da tabela oficial (prompt v2). `medicalSpecialty` usa a enumeração do schema.org
 * quando existe uma equivalente; as demais vão em `knowsAbout`/`availableService` como texto.
 */
const SCHEMA_SPECIALTY: Partial<Record<AreaId, string>> = {
  dermatologia: 'https://schema.org/Dermatology',
  'clinica-medica': 'https://schema.org/PrimaryCare',
  endocrinologia: 'https://schema.org/Endocrine',
  cardiologia: 'https://schema.org/Cardiovascular',
  nutricao: 'https://schema.org/DietNutrition',
  ginecologia: 'https://schema.org/Gynecologic',
  pediatria: 'https://schema.org/Pediatric',
  enfermagem: 'https://schema.org/Nursing',
};

export function buildJsonLd(faq: FaqItem[], abs: (p: string) => string): object {
  const clinicId = abs('/#clinica');

  const address: Record<string, string> = {
    '@type': 'PostalAddress',
    addressLocality: CLINIC.city,
    addressRegion: CLINIC.state,
    addressCountry: CLINIC.country,
  };
  if (CLINIC.streetAddress) address['streetAddress'] = `${CLINIC.streetAddress}, ${CLINIC.neighborhood}`;
  if (CLINIC.postalCode) address['postalCode'] = CLINIC.postalCode;

  const clinic: Record<string, unknown> = {
    '@type': 'MedicalClinic',
    '@id': clinicId,
    name: SITE.name,
    slogan: SITE.tagline,
    description: `Clínica médica multiprofissional em ${CLINIC.neighborhood}, ${CLINIC.city} – ${CLINIC.state}.`,
    logo: abs('/icon-512.png'),
    image: abs('/og-image.jpg'),
    address,
    areaServed: `${CLINIC.neighborhood}, ${CLINIC.city} – ${CLINIC.state}`,
    medicalSpecialty: [...new Set(SPECIALTIES.map((s) => SCHEMA_SPECIALTY[s.id]).filter(Boolean))],
    availableService: SPECIALTIES.map((s) => ({ '@type': 'MedicalProcedure', name: s.name, description: s.description })),
  };
  if (SITE.url) clinic['url'] = SITE.url;
  if (CLINIC.geo) clinic['geo'] = { '@type': 'GeoCoordinates', latitude: CLINIC.geo.lat, longitude: CLINIC.geo.lng };
  if (CLINIC.phone) clinic['telephone'] = `+55${CLINIC.phone}`;
  if (CLINIC.openingHours.length) clinic['openingHours'] = CLINIC.openingHours.map((h) => `${h.days} ${h.hours}`);
  if (CLINIC.instagram) clinic['sameAs'] = [CLINIC.instagram];
  if (CLINIC.insurances.length) clinic['paymentAccepted'] = CLINIC.insurances.join(', ');

  const people = ACTIVE_TEAM.map((m) => person(m, clinicId, abs));
  clinic['employee'] = people.map((p) => ({ '@id': (p as { '@id': string })['@id'] }));

  const graph: object[] = [
    clinic,
    ...people,
    {
      '@type': 'FAQPage',
      mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
    { '@type': 'WebSite', name: SITE.name, inLanguage: 'pt-BR', ...(SITE.url ? { url: SITE.url } : {}), publisher: { '@id': clinicId } },
  ];

  return { '@context': 'https://schema.org', '@graph': graph };
}

function person(m: TeamMember, clinicId: string, abs: (p: string) => string): object {
  const council = m.council.split(' ')[0]; // CRM-BA, CRN, COREN-BA
  const identifiers: object[] = [{ '@type': 'PropertyValue', propertyID: council, value: m.council }];
  if (m.rqe) identifiers.push({ '@type': 'PropertyValue', propertyID: 'RQE', value: m.rqe });

  const base: Record<string, unknown> = {
    '@type': m.kind === 'medico' ? 'Physician' : 'Person',
    '@id': abs(`/#${m.id}`),
    name: fullName(m),
    identifier: identifiers,
    knowsAbout: m.area,
    worksFor: { '@id': clinicId },
  };
  if (m.photo) base['image'] = abs(m.photo);
  const specialties = m.areas.map((a) => SCHEMA_SPECIALTY[a]).filter(Boolean);
  if (m.kind === 'medico') {
    if (specialties.length) base['medicalSpecialty'] = specialties;
  } else {
    base['jobTitle'] = m.kind === 'nutricao' ? 'Nutricionista' : 'Enfermagem';
  }
  return base;
}
