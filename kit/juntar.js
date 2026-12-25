// Junta pt.json, en.json e es.json em textos.js, para a página abrir sem servidor. Uso: node kit/juntar.js
const fs = require('fs'), d = __dirname + '/', t = {};
for (const l of ['pt', 'en', 'es']) t[l] = JSON.parse(fs.readFileSync(d + l + '.json', 'utf8'));
fs.writeFileSync(d + 'textos.js', '/* gerado por juntar.js; edite os .json */\nconst TEXTOS = ' + JSON.stringify(t, null, 1) + ';\nif (typeof module !== "undefined") module.exports = TEXTOS;\n');
