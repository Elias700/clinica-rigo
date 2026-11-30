import { CLINIC, SITE } from './site-content';

/**
 * Endereço e links de "como chegar". Sem rua/CEP cadastrados, usa o bairro (Piatã, Salvador – BA);
 * quando CLINIC.streetAddress e CLINIC.geo forem preenchidos, os links ficam exatos sozinhos.
 */
const parts = [CLINIC.streetAddress, CLINIC.neighborhood, CLINIC.city, CLINIC.state, CLINIC.postalCode].filter(Boolean);

export const ADDRESS = {
  hasStreet: Boolean(CLINIC.streetAddress),
  /** "Piatã, Salvador – BA" */
  area: `${CLINIC.neighborhood}, ${CLINIC.city} – ${CLINIC.state}`,
  street: CLINIC.streetAddress,
  postalCode: CLINIC.postalCode,
  query: parts.join(', '),
};

const destination = ADDRESS.hasStreet ? `${SITE.name}, ${ADDRESS.query}` : ADDRESS.query;

export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(destination)}`;

export const WAZE_URL = CLINIC.geo
  ? `https://waze.com/ul?ll=${CLINIC.geo.lat},${CLINIC.geo.lng}&navigate=yes`
  : `https://waze.com/ul?q=${encodeURIComponent(ADDRESS.query)}&navigate=yes`;

/** Mapa interativo (só carrega quando o visitante pede: sem cookies de terceiros no carregamento). */
export const MAPS_EMBED_URL = `https://www.google.com/maps?q=${encodeURIComponent(destination)}&z=${ADDRESS.hasStreet ? 16 : 14}&output=embed`;
