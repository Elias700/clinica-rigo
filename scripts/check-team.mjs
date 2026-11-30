// Verificação automática da equipe (AGENTS.md 6.2 item 8 e 6.3). Roda antes de todo build.
// Uso: npm run test:team
import { existsSync } from 'node:fs';
import path from 'node:path';
import { TEAM, displayArea, showsArea } from '../src/app/core/data/team.ts';
import { TEAM_PHOTOS, normalizeName } from './team-photo-map.mjs';

const WIDTHS = [400, 640, 960, 1280];
const errors = [];
const seen = new Map();
const ids = new Set();

for (const m of TEAM) {
  if (ids.has(m.id)) errors.push(`id repetido: ${m.id}`);
  ids.add(m.id);

  if (!m.photoAlt.includes(m.name)) errors.push(`${m.id}: photoAlt "${m.photoAlt}" não contém o nome "${m.name}"`);
  if (!m.whatsappMessage.includes(m.name)) errors.push(`${m.id}: mensagem de WhatsApp não contém o nome`);

  if (m.photo) {
    if (seen.has(m.photo)) errors.push(`foto usada por duas pessoas: ${m.photo} (${seen.get(m.photo)} e ${m.id})`);
    seen.set(m.photo, m.id);

    if (m.photo !== `/equipe/${m.id}.webp`) errors.push(`${m.id}: a foto deve ser /equipe/${m.id}.webp (recebido ${m.photo})`);
    const base = path.join('public', m.photo);
    if (!existsSync(base)) errors.push(`${m.id}: arquivo inexistente ${base}`);
    for (const w of WIDTHS) {
      const f = base.replace(/\.webp$/, `-${w}.webp`);
      if (!existsSync(f)) errors.push(`${m.id}: variante inexistente ${f} (rode npm run images)`);
    }
    const src = TEAM_PHOTOS[m.id];
    if (!src) errors.push(`${m.id}: tem foto, mas não está no mapeamento ✅ (scripts/team-photo-map.mjs)`);
    else {
      if (!existsSync(path.join('public', src))) errors.push(`${m.id}: original inexistente public/${src}`);
      const norm = normalizeName(src);
      const expected = normalizeName(m.name);
      if (!norm.includes(expected)) errors.push(`${m.id}: o arquivo original "${src}" (${norm}) não bate com o nome "${m.name}" (${expected})`);
    }
  }

  if (m.kind === 'medico') {
    if (showsArea(m) && !(m.rqe && m.rqeSpecialty)) errors.push(`${m.id}: especialidade exibida sem RQE`);
    if (!m.rqe && displayArea(m)) errors.push(`${m.id}: displayArea sem RQE`);
    if (!['Dr.', 'Dra.'].includes(m.title)) errors.push(`${m.id}: médico sem tratamento Dr./Dra.`);
  } else if (m.title) {
    errors.push(`${m.id}: não médico com "${m.title}" (só com confirmação do usuário)`);
  }
}

for (const id of Object.keys(TEAM_PHOTOS)) {
  if (!ids.has(id)) errors.push(`mapeamento aponta para id inexistente: ${id}`);
}

const withPhoto = TEAM.filter((m) => m.photo).length;
if (errors.length) {
  console.error(`✖ Verificação da equipe falhou (${errors.length}):\n- ` + errors.join('\n- '));
  process.exit(1);
}
console.log(`✔ Equipe OK: ${TEAM.length} profissionais, ${withPhoto} com foto, ${TEAM.length - withPhoto} com avatar de iniciais; nenhuma foto repetida; especialidade só com RQE.`);
