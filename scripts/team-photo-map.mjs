// Associação foto ↔ profissional PELO NOME DO ARQUIVO (nunca pela aparência).
// Uso direto: npm run photos  → lista os arquivos de public/ e mostra o mapeamento.
//
// Regras:
//  - nomes normalizados: minúsculas, sem acentos, sem "dr"/"dra", sem extensão;
//    espaço, hífen, ponto e underscore contam como iguais. "Dra. Nathália Rigo.jpg" → "nathalia rigo";
//  - o arquivo precisa conter o PRIMEIRO NOME e o SOBRENOME da pessoa;
//  - variação de 1 letra no sobrenome ("Rigno" × "Rigo") só é aceita se nenhuma outra pessoa
//    da equipe tiver o mesmo primeiro nome;
//  - arquivo que serve para duas pessoas, ou pessoa com dois arquivos: ambíguo → sem foto.
import { readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { TEAM } from '../src/app/core/data/team.ts';

const PUB = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../public');
/** Pastas geradas pelo script de imagens (não são originais). */
const GENERATED = new Set(['equipe', 'clinica', 'marca']);
const IMG = /\.(png|jpe?g|webp|avif)$/i;

/** "Dra. Nathália Rigo.jpg" → "nathalia rigo" */
export function normalizeName(s) {
  return s
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(IMG, '')
    .replace(/[\s_.\-]+/g, ' ')
    .trim()
    .split(' ')
    .filter((t, i) => !(i === 0 && (t === 'dr' || t === 'dra')))
    .join(' ');
}

function distance(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...Array(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}

/**
 * Todos os arquivos de imagem de public/ (inclusive subpastas). Nas pastas geradas (equipe/,
 * clinica/, marca/) entram só os ORIGINAIS que alguém salvou lá (png/jpg), nunca os .webp gerados.
 */
export function listImages(dir = PUB, rel = '', generated = false) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const full = path.join(dir, name);
    const r = rel ? `${rel}/${name}` : name;
    if (statSync(full).isDirectory()) {
      out.push(...listImages(full, r, generated || (!rel && GENERATED.has(name))));
    } else if (IMG.test(name) && !(generated && /\.webp$/i.test(name))) out.push(r);
  }
  return out.sort();
}

/** Como o arquivo bate com a pessoa: 'exato', 'variacao' (1 letra no sobrenome) ou null. */
export function matchKind(member, file, team = TEAM) {
  const person = normalizeName(member.name).split(' ');
  const first = person[0];
  const last = person[person.length - 1];
  const tokens = normalizeName(path.basename(file)).split(' ');
  if (!tokens.includes(first)) return null;
  if (tokens.includes(last)) return 'exato';
  const sameFirst = team.filter((m) => m.id !== member.id && normalizeName(m.name).split(' ')[0] === first);
  if (sameFirst.length) return null;
  return tokens.some((t) => t.length >= 3 && distance(t, last) <= 1) ? 'variacao' : null;
}

/**
 * Mapeamento completo. Retorna, por id: { file, kind } | { file: null, reason }.
 * Ambíguos ficam sem foto (nunca adivinhamos).
 */
export function matchPhotos(team = TEAM, files = listImages()) {
  const byMember = new Map(team.map((m) => [m.id, files.filter((f) => matchKind(m, f, team))]));
  const result = {};
  for (const m of team) {
    const own = byMember.get(m.id);
    if (own.length === 0) {
      result[m.id] = { file: null, reason: 'nenhum arquivo com o nome' };
      continue;
    }
    if (own.length > 1) {
      result[m.id] = { file: null, reason: `ambíguo: ${own.join(', ')}` };
      continue;
    }
    const file = own[0];
    const shared = team.filter((o) => o.id !== m.id && byMember.get(o.id).includes(file));
    if (shared.length) {
      result[m.id] = { file: null, reason: `ambíguo: o arquivo também serve para ${shared.map((o) => o.name).join(', ')}` };
      continue;
    }
    result[m.id] = { file, kind: matchKind(m, file, team) };
  }
  return result;
}

/** id → arquivo original, só associações claras. Usado por process-images e check-team. */
export const TEAM_PHOTOS = Object.fromEntries(
  Object.entries(matchPhotos()).filter(([, v]) => v.file).map(([id, v]) => [id, v.file]),
);

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const files = listImages();
  console.log(`Arquivos de imagem em public/ (${files.length}, sem as pastas geradas):`);
  for (const f of files) console.log('  ' + f);
  console.log('\nProfissional → arquivo → status');
  const map = matchPhotos(TEAM, files);
  for (const m of TEAM) {
    const r = map[m.id];
    const who = `${m.title ? m.title + ' ' : ''}${m.name}`.padEnd(24);
    if (r.file) console.log(`  ${who} → ${r.file.padEnd(28)} → ✅ ${r.kind === 'variacao' ? 'associado (variação de grafia no sobrenome)' : 'associado'}`);
    else console.log(`  ${who} → ${'—'.padEnd(28)} → ❌ sem foto (${r.reason}). Nome esperado: ${m.title ? m.title.toLowerCase() : ''}${normalizeName(m.name).replace(' ', '-')}.png`);
  }
}
