# Playbook: do zero à página funcionando

Da pasta vazia até a página que diz o que não entregar à IA. Cada fase termina com uma conferência.

## O que você vai ter no fim

```
antes-de-dar-a-senha/
├── kit/
│   ├── index.html      página e estilo
│   ├── regras.js       itens, respostas, fontes e ordem dos passos
│   ├── pagina.js       desenho e cliques
│   ├── pt.json, en.json, es.json
│   ├── juntar.js       junta os textos
│   └── textos.js       gerado
└── tests/
    └── regras.test.js
```

```mermaid
flowchart LR
  A[Pessoa marca os itens] --> B{Pensa em dar ou já deu?}
  B -->|Pensa| C[Resposta mais dura entre os itens]
  C --> D[Motivo, o que fazer no lugar e fonte]
  B -->|Já deu| E[Junta os passos sem repetir]
  E --> F[Ordena do mais urgente ao menos urgente]
```

## Fase 1: as fontes

Antes de escrever regra, leia as páginas oficiais dos assistentes que o seu público usa: memória, navegador e login. Anote a frase, o link e a data.

**Confira:** toda regra tem link. Regra sem fonte é conselho seu, e o texto não pode dizer que é da empresa.

## Fase 2: as regras

**Pedido para a IA:** "Crie `kit/regras.js` com dez itens. Cada um tem `id`, `resposta` (`nao`, `olhando` ou `pode`), `fontes` e `passos` para desfazer. Escreva `resposta(ids)`, que devolve a mais dura entre os itens marcados, e `plano(ids)`, que junta os passos sem repetir na ordem: trocar a senha, cartão, fechar a sessão, duas etapas, conferir o extrato, desligar o aplicativo, documento, apagar a memória."

**Confira:** marcar "senha do banco" e "segredo" devolve trocar a senha em primeiro lugar.

## Fase 3: os textos

**Pedido para a IA:** "Escreva `kit/pt.json` com nome, motivo e o que fazer no lugar, para cada item, e com nome e como fazer, para cada passo. Linguagem de quem não é da área. Onde o caminho muda por assistente, use as chaves `chatgpt`, `claude` e `outro`."

Traduza os valores para `en.json` e `es.json` sem mudar as chaves. Rode `node kit/juntar.js`.

**Confira:** os três arquivos têm as mesmas chaves.

## Fase 4: a página

**Pedido para a IA:** "Crie `kit/index.html` e `kit/pagina.js`: dois botões (estou pensando em dar, já dei), caixas de marcar, e a resposta ao lado. Nenhum campo de digitar. Nada de rede, cookie ou armazenamento. O endereço aceita `lang`, `modo`, `marca` e `ia`."

**Confira:** abra `kit/index.html?modo=dei&marca=banco,segredo` no computador e no celular. Não pode haver rolagem para os lados.

## Fase 5: os testes

**Pedido para a IA:** "Escreva `tests/regras.test.js` com `node:test`, sem pacotes."

Os que não podem faltar:

1. nas 1.024 combinações de itens, vale a resposta mais dura;
2. nas 1.024 combinações, os passos saem na ordem e sem repetir;
3. todo item tem fonte com endereço https;
4. a página não tem campo de texto nem de senha;
5. o código não envia nem grava nada.

**Confira:** `node --test tests/regras.test.js` → 11 passando.

## Fase 6: manter em dia

Os menus dos assistentes mudam. A cada três meses, abra os links de `FONTES`, no `kit/regras.js`, e confira os caminhos em `passos.sessao` e `passos.apagar` dos textos. Mudou, corrija os três idiomas, rode `node kit/juntar.js` e os testes, atualize a data no rodapé e publique com `git push`.
