// Mapeamento foto ↔ profissional (espelha docs/equipe-mapeamento.md). Somente status ✅.
// A associação vem SÓ do nome do arquivo + confirmação do usuário. Nunca pela aparência.
export const TEAM_PHOTOS = {
  'nathalia-rigo': 'dra.nathalia-rigo.png',
  'anderson-barreto': 'dr.anderson-barreto.png',
  'vinicius-ramos': 'dr. Vinicius-ramos.png',
  'mirtes-castro': 'dra.mirtes-castro.png',
  'tiago-xavier': 'dr.Tiago-xavier.png',
  'tamires-anjos': 'tamires-anjos.png',
  'isabela-oliveira': 'dra.isabela-oliveira.png',
  'larley-araujo': 'larley-araujo.png',
  'adrielle-cury': 'dra.adrielle-cury.png',
  // 'lara-rigno': 'dra.lara-rigo.png',  ⚠️ grafia "rigo" × "rigno" — aguardando confirmação
  // 'cindy-matos': —                     ❌ sem foto
};

/** "Dra. Nathália Rigo.png" → "nathalia-rigo" */
export function normalizeName(s) {
  return s
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\.(png|jpe?g|webp|avif)$/, '')
    .replace(/^(dra?|dr)\.?\s*/, '')
    .replace(/[\s_.]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}
