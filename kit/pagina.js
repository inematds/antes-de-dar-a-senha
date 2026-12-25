/* Desenha a página. Estado só na memória da aba: nada é gravado nem enviado.
   Endereço pronto: ?lang=pt|en|es&modo=penso|dei&marca=banco,segredo&ia=chatgpt|claude|outro */
(function () {
  'use strict';
  const q = new URLSearchParams(location.search), $ = id => document.getElementById(id);
  const lang = TEXTOS[q.get('lang')] ? q.get('lang') : 'pt', T = TEXTOS[lang];
  const est = { modo: q.get('modo') === 'dei' ? 'dei' : 'penso', ia: ['chatgpt', 'claude', 'outro'].includes(q.get('ia')) ? q.get('ia') : 'chatgpt',
    marca: new Set((q.get('marca') || '').split(',').filter(REGRAS.item)) };
  const el = (tag, txt, cls) => { const e = document.createElement(tag); if (txt) e.textContent = txt; if (cls) e.className = cls; return e; };
  const como = c => typeof c === 'string' ? c : c[est.ia];

  document.documentElement.lang = lang === 'pt' ? 'pt-BR' : lang; document.title = T.titulo; document.querySelector('meta[name=description]').content = T.desc;
  $('t').textContent = T.titulo; $('lead').textContent = T.lead; $('rodape').textContent = T.rodape;
  $('guia').textContent = T.guia; $('guia').href = '../guia/' + (lang === 'pt' ? '' : lang + '/');
  document.querySelectorAll('.lang a').forEach(a => a.classList.toggle('on', a.dataset.l === lang));

  for (const m of ['penso', 'dei']) {
    const b = el('button', T.modos[m]); b.type = 'button'; b.dataset.m = m;
    b.onclick = () => { est.modo = m; desenha(); }; $('modo').append(b);
  }
  for (const i of REGRAS.ITENS) {
    const l = el('label', '', 'it'), c = el('input'); c.type = 'checkbox'; c.value = i.id; c.checked = est.marca.has(i.id);
    c.onchange = () => { c.checked ? est.marca.add(i.id) : est.marca.delete(i.id); desenha(); };
    const n = el('span'); n.dataset.id = i.id; l.append(c, n); $('itens').append(l);
  }

  function cartoes(ids) {
    return ids.map(id => {
      const t = T.itens[id], c = el('div', '', 'c'), p = el('p'), s = el('small', T.tFonte + ': ');
      p.append(el('b', T.tInstead + ': '), t.troca);
      REGRAS.item(id).fontes.forEach((f, n) => { const a = el('a', new URL(REGRAS.FONTES[f]).hostname); a.href = REGRAS.FONTES[f]; a.target = '_blank'; a.rel = 'noopener'; s.append(n ? ' · ' : '', a); });
      c.append(el('h3', t.nome), el('p', t.porque), p, s); return c;
    });
  }
  function lista(ids) {
    const o = el('ol'); REGRAS.plano(ids).forEach(p => { const l = el('li'); l.append(el('strong', T.passos[p].nome), como(T.passos[p].como)); o.append(l); }); return o;
  }
  function faixa(txt, cls) { $('faixa').className = txt ? 'faixa ' + cls : 'faixa'; $('faixa').textContent = txt ? txt + ' ↓' : ''; }
  async function copia(txt) {         // navegador de dentro de rede social nem sempre deixa copiar do jeito novo
    try { await navigator.clipboard.writeText(txt); return true; } catch (e) {
      const c = document.createElement('textarea'); c.value = txt; c.readOnly = true; document.body.append(c); c.select();
      const ok = document.execCommand('copy'); c.remove(); return ok;
    }
  }
  function desenha() {
    document.querySelectorAll('#itens span').forEach(s => { s.textContent = (est.modo === 'dei' && T.itensDei[s.dataset.id]) || T.itens[s.dataset.id].nome; });
    document.querySelectorAll('.lang a').forEach(a => { a.href = `?lang=${a.dataset.l}&modo=${est.modo}&ia=${est.ia}&marca=${[...est.marca].join(',')}`; });
    document.querySelectorAll('#modo button').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === est.modo));
    const s = $('saida'), ids = REGRAS.ITENS.map(i => i.id).filter(i => est.marca.has(i)); s.replaceChildren();
    if (!ids.length) { faixa(''); s.append(el('p', T.marque, 'r vazio')); return; }
    if (est.modo === 'penso') { const r = REGRAS.resposta(ids); faixa(T.respostas[r], r); s.append(el('p', T.respostas[r], 'r ' + r), ...cartoes(ids)); return; }
    const plano = REGRAS.plano(ids);
    if (!plano.length) { faixa(T.nadaAFazer, 'pode'); s.append(el('p', T.nadaAFazer, 'r pode')); return; }
    faixa(T.ver, 'olhando');
    const qual = el('label', T.assistente + ' ', 'qual'), sel = el('select');
    [['chatgpt', 'ChatGPT'], ['claude', 'Claude'], ['outro', T.outro]].forEach(([v, n]) => { const o = el('option', n); o.value = v; sel.append(o); });
    sel.value = est.ia; sel.onchange = () => { est.ia = sel.value; desenha(); }; qual.append(sel);
    const cp = el('button', T.copiar); cp.type = 'button';
    cp.onclick = async () => { if (await copia((REGRAS.dinheiro(ids) ? T.tDinheiro + '\n' : '') + plano.map((p, n) => `${n + 1}. ${T.passos[p].nome}. ${como(T.passos[p].como)}`).join('\n'))) { cp.textContent = T.copiado; setTimeout(() => { cp.textContent = T.copiar; }, 3000); } };
    s.append(el('h2', T.tPlano), el('p', T.tPlanoSub, 'sub'), ...(REGRAS.dinheiro(ids) ? [el('p', T.tDinheiro, 'aviso')] : []), qual, lista(ids), cp);
  }
  $('faixa').onclick = () => $('saida').scrollIntoView({ behavior: 'smooth' });
  new IntersectionObserver(([e]) => { $('faixa').hidden = e.isIntersecting; }, { threshold: 0.15 }).observe($('saida'));
  desenha();
})();
