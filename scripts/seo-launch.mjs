// Lançamento do site (liga a indexação no Google).
// Uso: npm run seo:launch -- https://www.dominio-da-clinica.com.br
//
// O que faz:
//  1. SITE.launched = true e SITE.url = domínio (src/app/core/data/site-content.ts)
//     → meta robots "index, follow", canonical, og:url e JSON-LD com URLs absolutas;
//  2. public/robots.txt liberando o site e apontando o sitemap;
//  3. public/sitemap.xml com as páginas públicas;
//  4. libera o domínio no servidor SSR (angular.json → security.allowedHosts).
// Depois: npm run build e publique.
//
// Por segurança, recusa lançar sem número de WhatsApp (todos os CTAs dependem dele),
// a menos que seja chamado com --force.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const force = args.includes('--force');
const raw = args.find((a) => !a.startsWith('--'));

function fail(msg) {
  console.error(`✖ ${msg}`);
  process.exit(1);
}

if (!raw) fail('Informe o domínio. Ex.: npm run seo:launch -- https://www.dominio.com.br');
let url;
try {
  url = new URL(raw);
} catch {
  fail(`Domínio inválido: ${raw}`);
}
if (url.protocol !== 'https:') fail('Use o endereço com https://');
const origin = url.origin; // sem barra final

const contentPath = path.join(ROOT, 'src/app/core/data/site-content.ts');
let content = fs.readFileSync(contentPath, 'utf8');

const wa = content.match(/export const WHATSAPP = \{[\s\S]*?number:\s*'([^']*)'/);
if (!wa) fail('Não encontrei WHATSAPP.number em site-content.ts');
if (!wa[1] && !force) {
  fail('WHATSAPP.number está vazio: os botões abririam o WhatsApp sem destinatário.\n  Preencha o número antes de lançar (ou rode com --force).');
}

const before = content;
content = content
  .replace(/(export const SITE = \{[\s\S]*?launched:\s*)(true|false)/, '$1true')
  .replace(/(export const SITE = \{[\s\S]*?url:\s*)'[^']*'/, `$1'${origin}'`);
if (content === before && !before.includes(`url: '${origin}'`)) fail('Não consegui atualizar SITE em site-content.ts');
fs.writeFileSync(contentPath, content);

fs.writeFileSync(
  path.join(ROOT, 'public/robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`,
);

const today = new Date().toISOString().slice(0, 10);
const pages = [
  { loc: '/', priority: '1.0', changefreq: 'monthly' },
  { loc: '/politica-de-privacidade', priority: '0.3', changefreq: 'yearly' },
];
fs.writeFileSync(
  path.join(ROOT, 'public/sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    pages
      .map((p) => `  <url>\n    <loc>${origin}${p.loc === '/' ? '/' : p.loc}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${p.changefreq}</changefreq>\n    <priority>${p.priority}</priority>\n  </url>`)
      .join('\n') +
    `\n</urlset>\n`,
);

const ngPath = path.join(ROOT, 'angular.json');
const ng = JSON.parse(fs.readFileSync(ngPath, 'utf8'));
const opts = ng.projects['clinica-rigo-rigno'].architect.build.options;
opts.security ??= {};
const hosts = new Set(opts.security.allowedHosts ?? []);
const host = url.hostname;
hosts.add(host);
hosts.add(host.startsWith('www.') ? host.slice(4) : `www.${host}`);
opts.security.allowedHosts = [...hosts];
fs.writeFileSync(ngPath, JSON.stringify(ng, null, 2) + '\n');

console.log(`✔ Site pronto para lançar em ${origin}`);
console.log('  • SITE.launched = true e SITE.url atualizados');
console.log('  • public/robots.txt e public/sitemap.xml gerados');
console.log(`  • hosts liberados no SSR: ${[...hosts].join(', ')}`);
if (!wa[1]) console.log('  ⚠ WHATSAPP.number continua vazio (--force)');
console.log('Próximos passos: npm run build → publicar → enviar o sitemap no Google Search Console.');
