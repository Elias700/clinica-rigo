import { CLINIC, SITE } from '../data/site-content';
import { FaqItem } from '../data/faq';
import { ACTIVE_TEAM, TeamMember, fullName, showsArea } from '../data/team';

/**
 * JSON-LD (AGENTS.md seção 8). Sem campos inventados e sem avaliações.
 * medicalSpecialty só para especialidades com RQE confirmado.
 */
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

  const rqeSpecialties = [...new Set(ACTIVE_TEAM.filter((m) => m.kind === 'medico' && showsArea(m)).map((m) => m.rqeSpecialty as string))];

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
  };
  if (SITE.url) clinic['url'] = SITE.url;
  if (CLINIC.geo) clinic['geo'] = { '@type': 'GeoCoordinates', latitude: CLINIC.geo.lat, longitude: CLINIC.geo.lng };
  if (CLINIC.phone) clinic['telephone'] = `+55${CLINIC.phone}`;
  if (CLINIC.openingHours.length) clinic['openingHours'] = CLINIC.openingHours.map((h) => `${h.days} ${h.hours}`);
  if (rqeSpecialties.length) clinic['medicalSpecialty'] = rqeSpecialties;
  if (CLINIC.instagram) clinic['sameAs'] = [CLINIC.instagram];
  if (CLINIC.insurances.length) clinic['paymentAccepted'] = CLINIC.insurances.join(', ');

  const people = ACTIVE_TEAM.map((m) => person(m, clinicId, abs));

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
  const council = m.council.split(' ')[0]; // CRM, CRM-BA, CRN, COREN-BA
  const identifiers: object[] = [{ '@type': 'PropertyValue', propertyID: council, value: m.council }];
  if (m.rqe) identifiers.push({ '@type': 'PropertyValue', propertyID: 'RQE', value: m.rqe });

  const base: Record<string, unknown> = {
    '@type': m.kind === 'medico' ? 'Physician' : 'Person',
    name: fullName(m),
    identifier: identifiers,
    worksFor: { '@id': clinicId },
    memberOf: { '@id': clinicId },
  };
  if (m.photo) base['image'] = abs(m.photo);
  if (m.kind === 'medico') {
    if (showsArea(m)) base['medicalSpecialty'] = m.rqeSpecialty;
  } else {
    base['jobTitle'] = m.profession;
  }
  return base;
}
