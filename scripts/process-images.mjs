// Gera as imagens otimizadas a partir dos originais de public/ (que nunca são sobrescritos).
// Uso: npm run images
//
// IMPORTANTE: a associação foto ↔ profissional vem de scripts/team-photo-map.mjs (pelo nome do arquivo).
// Só entram associações claras. Nunca associe uma foto por aparência.
import sharp from 'sharp';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { TEAM_PHOTOS } from './team-photo-map.mjs';

const PUB = path.resolve('public');
const WIDTHS = [400, 640, 960, 1280]; // = IMAGE_CONFIG.breakpoints em app.config.ts
const INK = '#2E3A34';


const CLINIC_PHOTOS = {
  consultorio: 'imagem-clinica2.png',
  recepcao: 'imagem-da-clinica.png',
};

async function responsive(input, outBase, pipeline = (s) => s) {
  const meta = await sharp(input).metadata();
  for (const w of WIDTHS) {
    await pipeline(sharp(input))
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: 82, alphaQuality: 90, effort: 5 })
      .toFile(`${outBase}-${w}.webp`);
  }
  // arquivo "base" (sem sufixo), usado como src padrão
  await pipeline(sharp(input))
    .resize({ width: Math.min(960, meta.width ?? 960), withoutEnlargement: true })
    .webp({ quality: 82, alphaQuality: 90 })
    .toFile(`${outBase}.webp`);
}

/**
 * Onde está a pessoa no retrato recortado (PNG com transparência): topo da cabeça e centro
 * horizontal da cabeça/ombros. Só lê o canal alfa; a foto não é alterada.
 */
async function subjectBox(src) {
  const { data, info } = await sharp(src).ensureAlpha().extractChannel(3).raw().toBuffer({ resolveWithObject: true });
  const { width: W, height: H } = info;
  const opaque = (x, y) => data[y * W + x] > 128;
  let top = 0;
  for (let y = 0; y < H; y++) {
    let n = 0;
    for (let x = 0; x < W; x += 2) if (opaque(x, y)) n++;
    if (n > 6) { top = y; break; }
  }
  // centro horizontal da cabeça: média das colunas opacas logo abaixo do topo
  let sum = 0, count = 0;
  for (let y = top; y < Math.min(H, top + Math.round(H * 0.18)); y += 2) {
    for (let x = 0; x < W; x += 2) if (opaque(x, y)) { sum += x; count++; }
  }
  return { W, H, top, cx: count ? sum / count : W / 2 };
}

/** Recorte 4:5 com o topo da cabeça a 7% da altura e a cabeça centralizada: igual em todos os cards. */
async function team() {
  const dir = path.join(PUB, 'equipe');
  await mkdir(dir, { recursive: true });
  for (const [id, file] of Object.entries(TEAM_PHOTOS)) {
    const src = path.join(PUB, file);
    const { W, H, top, cx } = await subjectBox(src);
    let ch = Math.round((W * 5) / 4);
    let y = Math.round(top - ch * 0.07);
    if (y + ch > H) { // pessoa mais baixa no quadro: aproxima em vez de deixar sobra vazia embaixo
      ch = H - Math.max(0, y);
    }
    const cw = Math.round((ch * 4) / 5);
    y = Math.round(top - ch * 0.07);
    let x = Math.round(cx - cw / 2);
    // margens que faltarem (cabeça muito no topo ou muito de lado) viram transparência
    const pad = { top: Math.max(0, -y), bottom: Math.max(0, y + ch - H), left: Math.max(0, -x), right: Math.max(0, x + cw - W) };
    const extended = await sharp(src)
      .extend({ ...pad, background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png().toBuffer();
    const cropped = await sharp(extended)
      .extract({ left: x + pad.left, top: y + pad.top, width: cw, height: ch })
      .png().toBuffer();
    await responsive(cropped, path.join(dir, id));
    // avatar quadrado (rosto e ombros) para as fileiras de mini-avatares: 160px, leve
    const side = Math.round(cw * 0.62);
    await sharp(cropped)
      .extract({ left: Math.round((cw - side) / 2), top: Math.round(ch * 0.015), width: side, height: side })
      .resize(160, 160)
      .webp({ quality: 80, alphaQuality: 85, effort: 5 })
      .toFile(path.join(dir, `${id}-face.webp`));
    console.log('equipe', id.padEnd(18), `${file} → ${cw}x${ch} (cabeça em y=${top})`);
  }
}

async function clinic() {
  const dir = path.join(PUB, 'clinica');
  await mkdir(dir, { recursive: true });
  for (const [id, file] of Object.entries(CLINIC_PHOTOS)) {
    await responsive(path.join(PUB, file), path.join(dir, id));
    console.log('clinica', id);
  }
}

/** Monograma RR (sem texto) recortado da logo transparente, sem redesenhar. */
async function monogram() {
  const crop = await sharp(path.join(PUB, 'logo-rigo-1-transparente.png'))
    .extract({ left: 405, top: 345, width: 330, height: 420 })
    .png()
    .toBuffer();
  return sharp(crop).trim({ threshold: 10 }).png().toBuffer();
}

async function logos() {
  const dir = path.join(PUB, 'marca');
  await mkdir(dir, { recursive: true });
  // header (40–48px de altura na tela): logo horizontal dourada, 128px cobre telas ~3x
  await sharp(path.join(PUB, 'logo-rigo-2-transparente.png')).trim({ threshold: 10 })
    .resize({ height: 128 }).webp({ quality: 86, alphaQuality: 90, effort: 6 }).toFile(path.join(dir, 'logo-horizontal.webp'));
  // rodapé / seções escuras: logo vertical (texto creme)
  await sharp(path.join(PUB, 'logo-rigo-1-transparente.png')).trim({ threshold: 10 })
    .resize({ height: 440 }).webp({ quality: 90, alphaQuality: 95 }).toFile(path.join(dir, 'logo-vertical-clara.webp'));
  // intro (72px de largura na tela): monograma
  await sharp(await monogram()).resize({ height: 216 }).webp({ quality: 84, alphaQuality: 90, effort: 6 })
    .toFile(path.join(dir, 'monograma.webp'));
  for (const f of ['logo-horizontal.webp', 'logo-vertical-clara.webp', 'monograma.webp']) {
    const m = await sharp(path.join(dir, f)).metadata();
    console.log('marca', f, `${m.width}x${m.height}`);
  }
}

async function iconOnInk(size, padRatio) {
  const mono = await monogram();
  const inner = Math.round(size * (1 - padRatio * 2));
  const glyph = await sharp(mono).resize({ width: inner, height: inner, fit: 'inside' }).png().toBuffer();
  return sharp({ create: { width: size, height: size, channels: 4, background: INK } })
    .composite([{ input: glyph, gravity: 'center' }]).png().toBuffer();
}

/** ICO com PNGs embutidos (formato suportado por todos os navegadores modernos). */
function buildIco(pngs) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(pngs.length, 4);
  const entries = []; let offset = 6 + 16 * pngs.length;
  for (const { size, buf } of pngs) {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0); e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt8(0, 2); e.writeUInt8(0, 3); e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6);
    e.writeUInt32LE(buf.length, 8); e.writeUInt32LE(offset, 12);
    offset += buf.length; entries.push(e);
  }
  return Buffer.concat([header, ...entries, ...pngs.map((p) => p.buf)]);
}

async function favicons() {
  const ico = [];
  for (const size of [16, 32, 48]) ico.push({ size, buf: await iconOnInk(size, 0.1) });
  await writeFile(path.join(PUB, 'favicon.ico'), buildIco(ico));
  await writeFile(path.join(PUB, 'apple-touch-icon.png'), await iconOnInk(180, 0.16));
  await writeFile(path.join(PUB, 'icon-192.png'), await iconOnInk(192, 0.14));
  await writeFile(path.join(PUB, 'icon-512.png'), await iconOnInk(512, 0.14));
  await writeFile(path.join(PUB, 'icon-maskable-512.png'), await iconOnInk(512, 0.24)); // área segura 80%
  console.log('favicons ok');
}

async function ogImage() {
  const W = 1200, H = 630;
  const logo = await sharp(path.join(PUB, 'logo-rigo-1-transparente.png')).trim({ threshold: 10 })
    .resize({ height: 430 }).png().toBuffer();
  // Dra. Lara Rigno e Dra. Nathalia Rigo em destaque (arquivos vindos do mapeamento pelo nome)
  const p1 = await sharp(path.join(PUB, TEAM_PHOTOS['lara-rigno'])).resize({ height: 560 }).png().toBuffer();
  const p2 = await sharp(path.join(PUB, TEAM_PHOTOS['nathalia-rigo'])).resize({ height: 600 }).png().toBuffer();
  const arc = Buffer.from(`<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
    <circle cx="930" cy="330" r="300" fill="#92A49B" fill-opacity="0.28"/>
    <path d="M40 560 C 260 470, 420 620, 640 520 S 1000 380, 1220 470" fill="none" stroke="#D0C396" stroke-width="2" stroke-opacity="0.8"/>
  </svg>`);
  const m1 = await sharp(p1).metadata(); const m2 = await sharp(p2).metadata();
  await sharp({ create: { width: W, height: H, channels: 4, background: INK } })
    .composite([
      { input: arc, top: 0, left: 0 },
      { input: logo, top: 100, left: 70 },
      { input: p1, top: H - m1.height, left: 600 },
      { input: p2, top: H - m2.height, left: W - m2.width - 20 },
    ])
    .flatten({ background: INK })
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(path.join(PUB, 'og-image.jpg'));
  console.log('og-image ok');
}

// npm run images            → tudo
// npm run images -- og      → só a imagem de compartilhamento (og-image.jpg)
const only = process.argv[2];
if (!only) {
  await team();
  await clinic();
  await logos();
  await favicons();
}
if (!only || only === 'og') await ogImage();
