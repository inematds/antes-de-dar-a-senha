/* Regras do kit: o que não entregar ao assistente de IA e o que fazer se já entregou.
   Só decide a partir de caixas marcadas. Nunca pede, lê nem guarda senha. Os textos ficam em textos.js. */
(function (raiz) {
  'use strict';
  // resposta: 'nao' = não entregue · 'olhando' = só com você acompanhando · 'pode' = pode pedir
  const ITENS = [
    { id: 'banco',      resposta: 'nao',     fontes: ['F3', 'F6'], passos: ['trocar', 'sessao', 'fatores', 'extrato', 'apagar'] },
    { id: 'codigo',     resposta: 'nao',     fontes: ['F3'],       passos: ['trocar', 'sessao', 'extrato', 'apagar'] },
    { id: 'cartao',     resposta: 'nao',     fontes: ['F3'],       passos: ['cartao', 'extrato', 'apagar'] },
    { id: 'senha',      resposta: 'nao',     fontes: ['F3', 'F6'], passos: ['trocar', 'sessao', 'fatores', 'apagar'] },
    { id: 'logado',     resposta: 'nao',     fontes: ['F5', 'F9', 'F4'], passos: ['sessao', 'extrato'] },
    { id: 'assinatura', resposta: 'nao',     fontes: ['F5'],       passos: ['documento', 'sessao'] },
    { id: 'apps',       resposta: 'olhando', fontes: ['F4', 'F8'], passos: ['desligarapp'] },
    { id: 'compra',     resposta: 'olhando', fontes: ['F3', 'F4'], passos: ['sessao', 'extrato'] },
    { id: 'segredo',    resposta: 'olhando', fontes: ['F1', 'F2'], passos: ['apagar'] },
    { id: 'tarefa',     resposta: 'pode',    fontes: ['F4'],       passos: [] }
  ];
  // do mais urgente ao menos urgente: fecha a porta, confere o dinheiro e só então limpa o que ficou
  const ORDEM = ['trocar', 'cartao', 'sessao', 'fatores', 'extrato', 'desligarapp', 'documento', 'apagar'];
  const FONTES = {
    F1: 'https://help.openai.com/en/articles/8590148-memory-faq',
    F2: 'https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context',
    F3: 'https://help.openai.com/articles/20001280',
    F4: 'https://openai.com/index/prompt-injections/',
    F5: 'https://support.claude.com/en/articles/12902428-use-claude-in-chrome-safely',
    F6: 'https://portal.febraban.org.br/noticia/3545/pt-br/',
    F9: 'https://support.claude.com/en/articles/12902446-claude-in-chrome-permissions-guide',
    F8: 'https://support.google.com/accounts/answer/13533235'
  };
  const PESO = { pode: 0, olhando: 1, nao: 2 };
  const item = id => ITENS.find(i => i.id === id);

  function resposta(ids) {            // a resposta mais dura entre os itens marcados
    return ids.map(item).filter(Boolean).reduce((p, i) => PESO[i.resposta] > PESO[p] ? i.resposta : p, 'pode');
  }
  function dinheiro(ids) { return plano(ids).includes('extrato'); }   // mostra o aviso "saiu dinheiro?"
  function plano(ids) {               // passos sem repetir, na ordem de urgência
    const s = new Set(ids.map(item).filter(Boolean).flatMap(i => i.passos));
    return ORDEM.filter(p => s.has(p));
  }
  const api = { ITENS, ORDEM, FONTES, item, resposta, plano, dinheiro };
  if (typeof module !== 'undefined') module.exports = api; else raiz.REGRAS = api;
})(typeof window !== 'undefined' ? window : globalThis);
