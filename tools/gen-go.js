// Gera go/<id>/index.html (e aprovaura/index.html) a partir de assets/js/apps-data.js. Uso: node tools/gen-go.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const win = {}; vm.runInNewContext(fs.readFileSync(path.join(root, 'assets/js/apps-data.js'), 'utf8'), { window: win });
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const page = (a) => `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex">
<title>${esc(a.name)} — baixar</title>
<link rel="icon" type="image/png" sizes="32x32" href="/assets/img/favicon-32.png">
<link rel="stylesheet" href="/go/go.css">
</head>
<body>
<main>
  <h1>${esc(a.name)}</h1>
  <p>Escolha onde abrir:</p>
${a.androidUrl ? `  <a class="btn" data-os="android" href="${esc(a.androidUrl)}">Google Play (Android)</a>\n` : ''}${a.iosUrl ? `  <a class="btn" data-os="ios" href="${esc(a.iosUrl)}">App Store (iPhone)</a>\n` : ''}${a.webUrl ? `  <a class="btn" data-os="web" href="${esc(a.webUrl)}">Abrir na web</a>\n` : ''}</main>
<script src="/go/go.js"></script>
</body>
</html>
`;
const apps = win.LUCKSREI_APPS.apps.filter((a) => a.group === 'own' || a.group === 'systems');
for (const a of apps) {
  if (!(a.androidUrl || a.iosUrl || a.webUrl)) continue;
  for (const dir of a.id === 'aprovaura' ? ['go/aprovaura', 'aprovaura'] : ['go/' + a.id]) {
    fs.mkdirSync(path.join(root, dir), { recursive: true });
    fs.writeFileSync(path.join(root, dir, 'index.html'), page(a));
  }
  console.log(a.id, [a.androidUrl && 'android', a.iosUrl && 'ios', a.webUrl && 'web'].filter(Boolean).join('+'));
}
