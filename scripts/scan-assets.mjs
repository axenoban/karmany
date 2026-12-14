// Genera assets-manifest.json para Forja Studio (Códice de Vael).
// Recorre las carpetas de ilustraciones y vincula cada imagen a su código de pieza
// (K-01, B-15, E-04, EQ-07, R-31, I-01, N1-03, L-01, OP-E03, ME-A1...).
// Solo escanea las carpetas de arte; acepta números de un dígito (k-1.png -> K-01) y
// extensiones en mayúsculas. Las imágenes con «marco» o «frame» en la ruta se listan
// aparte, en manifest.frames. Después, scripts/build-previews.mjs añade manifest.previews.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const SCAN_DIRS = ['img-karmany', 'img-losetas'];
const IMAGE_EXT = /\.(png|jpe?g|webp)$/i;
const CODE_REGEX = /^((?:K|B|E|R)-\d{1,2}|EQ-\d{1,2}|I-0?[1-4]|N[1-3]-\d{1,2}|L-0?1|OP-[EDCA]\d{2}|ME-[A-Z]\d)(?=[\s._-]|$)/i;

function normalize(code) {
  // Rellena con cero a dos dígitos el número final: K-1 -> K-01, N1-3 -> N1-03.
  return code.toUpperCase().replace(/^([A-Z]+\d?-)(\d)$/, '$10$2');
}

const manifest = { generatedAt: new Date().toISOString(), repo: 'axenoban/karmany', art: {}, frames: {} };
const unmatched = [];
const collisions = [];

function walk(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) { walk(full); continue; }
    if (!IMAGE_EXT.test(entry.name)) continue;
    const rel = './' + path.relative(ROOT, full).split(path.sep).join('/');
    const lower = rel.toLowerCase();
    if (lower.includes('marco') || lower.includes('frame')) {
      manifest.frames[entry.name] = rel;
      continue;
    }
    const m = entry.name.match(CODE_REGEX);
    if (!m) { unmatched.push(rel); continue; }
    const code = normalize(m[1]);
    if (manifest.art[code]) collisions.push(`${code}: ${manifest.art[code]} y ${rel}`);
    manifest.art[code] = rel;
  }
}

for (const d of SCAN_DIRS) walk(path.join(ROOT, d));

fs.writeFileSync('assets-manifest.json', JSON.stringify(manifest, null, 2));
console.log(`Manifest generado: ${Object.keys(manifest.art).length} artes, ${Object.keys(manifest.frames).length} marcos.`);
if (unmatched.length) console.log(`Sin código reconocido (${unmatched.length}):\n  ${unmatched.join('\n  ')}`);
if (collisions.length) console.log(`Códigos repetidos (gana el último):\n  ${collisions.join('\n  ')}`);
