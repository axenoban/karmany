// Genera vistas previas ligeras (WebP) de las ilustraciones para mostrarlas en pantalla.
// Lee assets-manifest.json (lo crea scripts/scan-assets.mjs), escribe previews/<ruta>.webp
// y añade manifest.previews[código] = ruta. Las exportaciones a 300 DPI siguen usando
// los originales de manifest.art.
//
//   node scripts/build-previews.mjs [ancho_max=900] [calidad=80]
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = process.cwd();
const MAX_W = Number(process.argv[2]) || 900;
const QUALITY = Number(process.argv[3]) || 80;
const OUT_DIR = 'previews';
const MANIFEST = path.join(ROOT, 'assets-manifest.json');

if (!fs.existsSync(MANIFEST)) {
  console.error('Falta assets-manifest.json: ejecuta antes node scripts/scan-assets.mjs');
  process.exit(1);
}
const manifest = JSON.parse(fs.readFileSync(MANIFEST, 'utf8'));
manifest.previews = {};

let srcBytes = 0;
let outBytes = 0;
const failed = [];
const entries = Object.entries(manifest.art || {});

// Pocas conversiones a la vez: las ilustraciones originales pesan varios MB.
const queue = [...entries];
async function worker() {
  while (queue.length) {
    const [code, rel] = queue.shift();
    const src = path.join(ROOT, rel);
    const out = path.join(OUT_DIR, rel.replace(/^\.\//, '')).replace(/\.(png|jpe?g|webp)$/i, '.webp');
    try {
      fs.mkdirSync(path.dirname(out), { recursive: true });
      await sharp(src).rotate().resize({ width: MAX_W, withoutEnlargement: true }).webp({ quality: QUALITY, effort: 5 }).toFile(out);
      srcBytes += fs.statSync(src).size;
      outBytes += fs.statSync(out).size;
      manifest.previews[code] = './' + out.split(path.sep).join('/');
    } catch (err) {
      failed.push(`${code} (${rel}): ${err.message}`);
    }
  }
}
await Promise.all(Array.from({ length: 4 }, worker));

fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2));
const mb = (b) => (b / 1048576).toFixed(1);
console.log(`Vistas previas: ${Object.keys(manifest.previews).length} de ${entries.length} (${mb(srcBytes)} MB -> ${mb(outBytes)} MB, ${MAX_W} px, WebP q${QUALITY}).`);
if (failed.length) {
  console.log(`Sin vista previa (se mostrará el original):\n  ${failed.join('\n  ')}`);
}
