// Comprueba que las plantillas que index.html ofrece para copiar (pestaña «GitHub Actions
// & Repo») coinciden con los ficheros reales del repositorio:
//   WORKFLOW_YML  = .github/workflows/deploy-forja-studio.yml
//   SCAN_MJS      = scripts/scan-assets.mjs
//   PREVIEWS_MJS  = scripts/build-previews.mjs
import fs from 'node:fs';

const html = fs.readFileSync('index.html', 'utf8');
const pairs = [
  ['WORKFLOW_YML', '.github/workflows/deploy-forja-studio.yml'],
  ['SCAN_MJS', 'scripts/scan-assets.mjs'],
  ['PREVIEWS_MJS', 'scripts/build-previews.mjs'],
];

// Lee el literal de plantilla `const NAME = \`...\`;` y lo evalúa como lo haría el navegador.
function embedded(name) {
  const start = html.indexOf(`const ${name} = \``);
  if (start < 0) return null;
  let i = start + `const ${name} = \``.length;
  let raw = '';
  for (; i < html.length; i++) {
    const ch = html[i];
    if (ch === '\\') { raw += ch + html[i + 1]; i++; continue; }
    if (ch === '`') break;
    raw += ch;
  }
  return Function(`return \`${raw}\`;`)();
}

let bad = 0;
for (const [name, file] of pairs) {
  const tpl = embedded(name);
  const real = fs.readFileSync(file, 'utf8').replace(/\n$/, '');
  if (tpl === null) { console.error(`✗ ${name}: no está en index.html`); bad++; continue; }
  if (tpl !== real) {
    const a = tpl.split('\n'), b = real.split('\n');
    const line = a.findIndex((l, k) => l !== b[k]);
    console.error(`✗ ${name} difiere de ${file} (línea ${line + 1}):\n  index.html: ${a[line]}\n  ${file}: ${b[line]}`);
    bad++;
  } else {
    console.log(`✓ ${name} = ${file}`);
  }
}
process.exit(bad ? 1 : 0);
