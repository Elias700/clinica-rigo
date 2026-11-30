// Gera as imagens otimizadas a partir dos originais de public/ (que nunca são sobrescritos).
// Uso: npm run images
//
// IMPORTANTE: o mapeamento foto ↔ profissional abaixo espelha docs/equipe-mapeamento.md.
// Só entram fotos com status ✅. Nunca associe uma foto por aparência.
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

async function team() {
  const dir = path.join(PUB, 'equipe');
  await mkdir(dir, { recursive: true });
  for (const [id, file] of Object.entries(TEAM_PHOTOS)) {
    const src = path.join(PUB, file);
    const { width, height } = await sharp(src).metadata();
    const h = Math.min(height, Math.round((width * 5) / 4)); // recorte 4:5 a partir do topo (cabeça)
    const cropped = await sharp(src).extract({ left: 0, top: 0, width, height: h }).png().toBuffer();
    await responsive(cropped, path.join(dir, id));
    console.log('equipe', id, `${width}x${h}`);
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
  const p1 = await sharp(path.join(PUB, 'dra.isabela-oliveira.png')).resize({ height: 560 }).png().toBuffer();
  const p2 = await sharp(path.join(PUB, 'dr.Tiago-xavier.png')).resize({ height: 600 }).png().toBuffer();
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

await team();
await clinic();
await logos();
await favicons();
await ogImage();
