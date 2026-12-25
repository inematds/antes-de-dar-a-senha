const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), path = require('path');
const R = require('../kit/regras.js'), T = require('../kit/textos.js'), K = path.join(__dirname, '../kit/');
const todos = R.ITENS.map(i => i.id);
const combos = n => Array.from({ length: 2 ** n }, (_, m) => todos.filter((_, i) => m >> i & 1));
const chaves = o => o && typeof o === 'object' ? Object.keys(o).sort().map(k => [k, chaves(o[k])]) : 0;

test('banco, código, cartão, senha, banco aberto e assinatura: não entregue', () => {
  for (const id of ['banco', 'codigo', 'cartao', 'senha', 'logado', 'assinatura']) assert.equal(R.resposta([id]), 'nao');
});
test('vale a resposta mais dura nas 1.024 combinações', () => {
  for (const c of combos(10)) assert.equal(R.resposta(c) === 'nao', c.some(i => R.item(i).resposta === 'nao'));
});
test('plano sem passo repetido e na ordem de urgência nas 1.024 combinações', () => {
  for (const c of combos(10)) { const p = R.plano(c), n = p.map(x => R.ORDEM.indexOf(x)); assert.equal(new Set(p).size, p.length); assert.deepEqual(n, [...n].sort((a, b) => a - b)); }
});
test('todo item que não é "pode" tem o que fazer; o "pode" não tem', () => {
  for (const i of R.ITENS) assert.equal(i.passos.length > 0, i.resposta !== 'pode', i.id);
});
test('entregou a senha do banco: trocar a senha vem primeiro', () => assert.equal(R.plano(['segredo', 'banco'])[0], 'trocar'));
test('dinheiro em risco: conferir o extrato vem antes de apagar a memória', () => {
  for (const id of ['banco', 'codigo', 'cartao']) { const p = R.plano([id]); assert.ok(R.dinheiro([id])); assert.ok(p.indexOf('extrato') < p.indexOf('apagar')); }
});
test('todo item tem fonte com endereço https', () => {
  for (const i of R.ITENS) { assert.ok(i.fontes.length); i.fontes.forEach(f => assert.match(R.FONTES[f], /^https:\/\//)); }
});
test('os 3 idiomas têm as mesmas chaves, e todo item e passo tem texto', () => {
  assert.deepEqual(chaves(T.en), chaves(T.pt)); assert.deepEqual(chaves(T.es), chaves(T.pt));
  assert.deepEqual(Object.keys(T.pt.itens).sort(), [...todos].sort()); assert.deepEqual(Object.keys(T.pt.passos).sort(), [...R.ORDEM].sort());
});
test('a página não tem campo de senha nem de texto', () => {
  const s = fs.readFileSync(K + 'index.html', 'utf8') + fs.readFileSync(K + 'pagina.js', 'utf8');
  assert.doesNotMatch(s, /type\s*=\s*["']?(password|text|email|number)|<textarea/i);
});
test('a página não envia nem grava nada', () => {
  const s = ['index.html', 'pagina.js', 'regras.js'].map(f => fs.readFileSync(K + f, 'utf8')).join('');
  assert.doesNotMatch(s, /fetch\(|XMLHttpRequest|sendBeacon|WebSocket|localStorage|sessionStorage|document\.cookie|<form[^>]+action/);
});
test('textos.js está em dia com os .json', () => {
  for (const l of ['pt', 'en', 'es']) assert.deepEqual(T[l], JSON.parse(fs.readFileSync(K + l + '.json', 'utf8')));
});
