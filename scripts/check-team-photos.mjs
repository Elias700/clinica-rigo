// Teste das fotos da equipe. Uso: npm run test:photos (também roda antes de todo build).
// Para cada membro de TEAM com photoBase:
//  - existem no disco public<photoBase>.webp, os 4 tamanhos (-400, -640, -960, -1280) e public<face>;
//  - nenhum arquivo é usado por dois membros;
//  - o photoAlt contém o nome da própria pessoa (sem "Dr."/"Dra.").
import { existsSync } from 'node:fs';
import path from 'node:path';
import { TEAM } from '../src/app/core/data/team.ts';

const PUB = path.resolve('public');
const SIZES = [400, 640, 960, 1280];
const errors = [];
const owner = new Map();
const rows = [];

const claim = (file, id) => {
  if (owner.has(file) && owner.get(file) !== id) errors.push(`${file} é usado por ${owner.get(file)} e por ${id}`);
  owner.set(file, id);
};

for (const m of TEAM) {
  const plainName = m.name.replace(/^(Dra?\.)\s*/i, '');
  if (!m.photoAlt.includes(plainName)) errors.push(`${m.id}: photoAlt "${m.photoAlt}" não contém "${plainName}"`);

  if (!m.photoBase) {
    if (m.photo || m.face) errors.push(`${m.id}: sem photoBase, mas com photo/face preenchido`);
    rows.push(`  ${m.id.padEnd(18)} sem foto (placeholder com iniciais)`);
    continue;
  }
  for (const key of ['photo', 'photoBase', 'face']) {
    const v = m[key];
    if (!v || !v.startsWith('/equipe/')) errors.push(`${m.id}: ${key} deve começar com /equipe/ (recebido ${v})`);
  }
  const files = [`${m.photoBase}.webp`, ...SIZES.map((w) => `${m.photoBase}-${w}.webp`), m.face];
  if (m.photo !== `${m.photoBase}.webp`) errors.push(`${m.id}: photo (${m.photo}) diferente de ${m.photoBase}.webp`);
  const missing = files.filter((f) => !existsSync(path.join(PUB, f)));
  missing.forEach((f) => errors.push(`${m.id}: arquivo inexistente public${f}`));
  files.forEach((f) => claim(f, m.id));
  rows.push(`  ${m.id.padEnd(18)} ${missing.length ? '✖' : '✔'} ${files.length - missing.length}/${files.length} arquivos · alt: "${m.photoAlt}"`);
}

console.log('Fotos da equipe:\n' + rows.join('\n'));
if (errors.length) {
  console.error(`\n✖ Falhou (${errors.length}):\n- ` + errors.join('\n- '));
  process.exit(1);
}
const withPhoto = TEAM.filter((m) => m.photoBase).length;
console.log(`\n✔ OK: ${withPhoto} profissionais com foto (6 arquivos cada, todos no disco), nenhum arquivo repetido, alt com o nome certo.`);
