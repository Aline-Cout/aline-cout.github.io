#!/usr/bin/env node
// Troca a versão em todos os arquivos que a citam, para os aparelhos receberem a atualização.
// Uso: npm run bump -- 1.0.10
const fs = require('node:fs');
const path = require('node:path');

const next = process.argv[2];
if (!/^\d+\.\d+\.\d+$/.test(next || '')) {
  console.error('Uso: npm run bump -- X.Y.Z');
  process.exit(1);
}

const root = path.join(__dirname, '..');
const files = ['index.html', 'PRIVACIDADE.html', 'sw.js', 'package.json'];
const current = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8')).version;

for (const f of files) {
  const p = path.join(root, f);
  const src = fs.readFileSync(p, 'utf8');
  const out = src.split('revezo-' + current).join('revezo-' + next)
    .replace(`"version": "${current}"`, `"version": "${next}"`);
  if (out !== src) fs.writeFileSync(p, out);
  console.log((out !== src ? 'atualizado ' : 'sem mudança ') + f);
}
