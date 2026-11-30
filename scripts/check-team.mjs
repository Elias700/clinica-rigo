// Verificação automática da equipe. Roda antes de todo build (prebuild).
// Uso: npm run test:team
//
// Confere: cada `photo` existe (com as variantes responsivas), pertence à própria pessoa pelo nome do
// arquivo original, nenhuma foto é usada por duas pessoas, o alt e a mensagem citam o nome certo,
// e os registros têm o formato esperado.
import { existsSync } from 'node:fs';
import path from 'node:path';
import { TEAM } from '../src/app/core/data/team.ts';
import { TEAM_PHOTOS, matchPhotos, normalizeName } from './team-photo-map.mjs';

const WIDTHS = [400, 640, 960, 1280];
const errors = [];
const warnings = [];
const seen = new Map();
const ids = new Set();
const matches = matchPhotos();

for (const m of TEAM) {
  const who = `${m.id}`;
  if (ids.has(m.id)) errors.push(`id repetido: ${m.id}`);
  ids.add(m.id);

  if (!m.photoAlt.includes(m.name)) errors.push(`${who}: o alt "${m.photoAlt}" não contém o nome "${m.name}"`);
  // a mensagem pode ser genérica (ex.: enfermagem), mas se citar alguém, tem de ser a própria pessoa
  for (const other of TEAM) {
    if (other.id !== m.id && m.whatsappMessage.includes(other.name)) errors.push(`${who}: a mensagem de WhatsApp cita outra pessoa (${other.name})`);
  }
  for (const other of TEAM) {
    if (other.id !== m.id && m.photoAlt.includes(other.name)) errors.push(`${who}: o alt cita outra pessoa (${other.name})`);
  }

  if (m.photo) {
    if (seen.has(m.photo)) errors.push(`foto usada por duas pessoas: ${m.photo} (${seen.get(m.photo)} e ${m.id})`);
    seen.set(m.photo, m.id);
    if (m.photo !== `/equipe/${m.id}.webp`) errors.push(`${who}: a foto deve ser /equipe/${m.id}.webp (recebido ${m.photo})`);
    const base = path.join('public', m.photo);
    if (!existsSync(base)) errors.push(`${who}: arquivo inexistente ${base} (rode npm run images)`);
    for (const w of WIDTHS) {
      const f = base.replace(/\.webp$/, `-${w}.webp`);
      if (!existsSync(f)) errors.push(`${who}: variante inexistente ${f} (rode npm run images)`);
    }
    {
      const f = base.replace(/\.webp$/, '-face.webp');
      if (!existsSync(f)) errors.push(`${who}: avatar inexistente ${f} (rode npm run images)`);
    }
    const src = TEAM_PHOTOS[m.id];
    if (!src) errors.push(`${who}: tem foto, mas nenhum arquivo original de public/ foi associado a "${m.name}" (${matches[m.id].reason})`);
    else if (!normalizeName(path.basename(src)).includes(normalizeName(m.name).split(' ')[0])) {
      errors.push(`${who}: o arquivo original "${src}" não contém o primeiro nome de "${m.name}"`);
    }
  } else if (TEAM_PHOTOS[m.id]) {
    warnings.push(`${who}: há uma foto disponível (${TEAM_PHOTOS[m.id]}). Preencha photo: '/equipe/${m.id}.webp' em team.ts.`);
  }

  const councilOk = { medico: /^CRM-[A-Z]{2} \d+$/, nutricao: /^CRN(-\d+)? \d+$/, enfermagem: /^COREN-[A-Z]{2} \d{1,3}(\.?\d{3})*$/ }[m.kind]; // aceita 656174 ou 656.174
  if (!councilOk.test(m.council)) errors.push(`${who}: registro "${m.council}" fora do formato esperado`);
  if (m.rqe && !/^RQE \d+$/.test(m.rqe)) errors.push(`${who}: RQE "${m.rqe}" fora do formato "RQE 12345"`);
  if (m.rqe && m.kind !== 'medico') errors.push(`${who}: RQE só existe para médicos`);
  if (!m.areas.length) errors.push(`${who}: sem área no filtro`);

  if (m.kind === 'medico') {
    if (!['Dr.', 'Dra.'].includes(m.title)) errors.push(`${who}: médico sem tratamento Dr./Dra.`);
  } else if (m.title) {
    errors.push(`${who}: não médico com "${m.title}"`);
  }
}

const files = Object.values(TEAM_PHOTOS);
if (new Set(files).size !== files.length) errors.push('um arquivo original foi associado a duas pessoas');

const withPhoto = TEAM.filter((m) => m.photo);
for (const w of warnings) console.warn(`⚠ ${w}`);
if (errors.length) {
  console.error(`✖ Verificação da equipe falhou (${errors.length}):\n- ` + errors.join('\n- '));
  process.exit(1);
}
const without = TEAM.filter((m) => !m.photo).map((m) => m.name);
console.log(
  `✔ Equipe OK: ${TEAM.length} profissionais, ${withPhoto.length} com foto` +
    (without.length ? `, sem foto (placeholder): ${without.join(', ')}` : '') +
    '; nenhuma foto repetida; alt e mensagens com o nome certo.',
);
