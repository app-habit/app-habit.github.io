// Copies the privacy policy and terms from the Habit app into src/content/legal.json.
//   node scripts/sync-legal.mjs [--check]     HABIT_APP_DIR overrides the app's location.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const app = resolve(process.env.HABIT_APP_DIR || resolve(root, '../habit'));
const out = resolve(root, 'src/content/legal.json');
const read = (p) => {
  const file = resolve(app, p);
  if (!existsSync(file)) throw new Error(`Không thấy ${file}. Đặt HABIT_APP_DIR trỏ tới project app.`);
  return readFileSync(file, 'utf8');
};

const kt = read('feature/settings/presentation/src/main/kotlin/app/habit/feature/settings/presentation/legal/LegalDocument.kt');
const date = kt.match(/UPDATED[^=]*=\s*LocalDate\.of\((\d+),\s*(\d+),\s*(\d+)\)/);
if (!date) throw new Error('Không đọc được LegalDocument.UPDATED');
const updated = [date[1], date[2].padStart(2, '0'), date[3].padStart(2, '0')].join('-');

const ENTITIES = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&apos;': "'" };
const decode = (s) => s.trim()
  .replace(/\\(['"@?])/g, '$1').replace(/\\n/g, '\n').replace(/\\u([0-9a-fA-F]{4})/g, (_, h) => String.fromCharCode(parseInt(h, 16)))
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&(amp|lt|gt|quot|apos);/g, (m) => ENTITIES[m]);

/** Keys in the order the app's LegalDocument lists them. */
const order = (doc) => [...kt.matchAll(new RegExp(`LegalSection\\(R\\.string\\.(${doc}_\\w+), R\\.string\\.(${doc}_\\w+)\\)`, 'g'))].map((m) => [m[1], m[2]]);
const docs = { privacy: order('privacy'), terms: order('terms') };
for (const [k, v] of Object.entries(docs)) if (!v.length) throw new Error(`LegalDocument.kt không có mục nào cho ${k}`);

function language(dir) {
  const xml = read(`core/localization/src/main/res/${dir}/strings.xml`).replace(/<!--[\s\S]*?-->/g, '');
  const strings = new Map([...xml.matchAll(/<string name="([^"]+)"[^>]*>([\s\S]*?)<\/string>/g)].map((m) => [m[1], decode(m[2])]));
  const get = (key) => {
    if (!strings.get(key)) throw new Error(`Thiếu chuỗi "${key}" trong ${dir}/strings.xml`);
    return strings.get(key);
  };
  const sections = (list) => list.map(([title, body]) => ({ title: get(title), body: get(body) }));
  return {
    updatedLabel: get('legal_updated'),
    privacy: { title: get('about_privacy'), summaryLabel: get('legal_summary_label'), summary: get('privacy_summary'), sections: sections(docs.privacy) },
    terms: { title: get('about_terms'), summaryLabel: null, summary: get('terms_intro'), sections: sections(docs.terms) },
  };
}

const json = JSON.stringify({ updated, vi: language('values-vi'), en: language('values') }, null, 2) + '\n';
if (process.argv.includes('--check')) {
  if (!existsSync(out) || readFileSync(out, 'utf8') !== json) {
    console.error('legal.json lệch với app. Chạy: npm run sync:legal');
    process.exit(1);
  }
  console.log(`legal.json khớp với app (cập nhật ${updated}).`);
} else {
  writeFileSync(out, json);
  console.log(`Đã ghi ${out} (cập nhật ${updated}).`);
}
