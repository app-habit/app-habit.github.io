// Checks the built site in dist/: banned wording, legal text word for word, internal links. Run after `npm run build`.
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { resolve, dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const base = (process.env.BASE_PATH || '/').replace(/\/$/, '');
const legal = JSON.parse(readFileSync(join(root, 'src/content/legal.json'), 'utf8'));
const errors = [];
const pages = readdirSync(dist, { recursive: true }).filter((f) => f.endsWith('.html'));
const unescape = (s) => s.replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16))).replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const html = (p) => unescape(readFileSync(join(dist, p), 'utf8'));

// The app will carry ads later: the site must not promise "free" or "no ads".
const BANNED = [/\[(EMAIL|PLAY_URL|NGÀY|DATE)\]/, /miễn phí/i, /quảng cáo/i, /\bfree\b/i, /\bads?\b/i, /telegram/i];
for (const p of pages) for (const re of BANNED) if (re.test(html(p))) errors.push(`${p}: chứa ${re}`);

for (const [lang, dir] of [['vi', ''], ['en', 'en/']]) for (const doc of ['privacy', 'terms']) {
  const page = html(`${dir}${doc}/index.html`);
  const d = legal[lang][doc];
  for (const text of [d.title, d.summary, ...d.sections.flatMap((s) => [s.title, s.body])]) if (!page.includes(`>${text}<`) && !page.includes(` ${text}<`)) errors.push(`${dir}${doc}: thiếu hoặc sai "${text.slice(0, 60)}"`);
}

let links = 0;
for (const p of pages) {
  const page = html(p);
  for (const [, href] of page.matchAll(/(?:href|src|component-url|renderer-url)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|data:)/.test(href)) continue;
    links++;
    const [path, hash] = href.split('#');
    let target = join(dist, p);
    if (path) {
      if (!path.startsWith(`${base}/`)) { errors.push(`${p}: link ${href} nằm ngoài base`); continue; }
      target = join(dist, path.slice(base.length));
      if (existsSync(target) && statSync(target).isDirectory()) target = join(target, 'index.html');
    }
    if (!existsSync(target)) errors.push(`${p}: link hỏng ${href}`);
    else if (hash && !html(relative(dist, target)).includes(`id="${hash}"`)) errors.push(`${p}: không có neo ${href}`);
  }
}

if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`OK: ${pages.length} trang, ${links} link nội bộ, nội dung pháp lý khớp legal.json.`);
