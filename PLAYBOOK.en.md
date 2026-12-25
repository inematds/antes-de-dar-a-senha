# Playbook: from zero to a working page

From an empty folder to the page that says what not to hand over to the AI. Each phase ends with a check.

## What you will have at the end

```
antes-de-dar-a-senha/
├── kit/
│   ├── index.html      page and style
│   ├── regras.js       items, answers, sources and step order
│   ├── pagina.js       drawing and clicks
│   ├── pt.json, en.json, es.json
│   ├── juntar.js       joins the texts
│   └── textos.js       generated
└── tests/
    └── regras.test.js
```

```mermaid
flowchart LR
  A[Person checks the items] --> B{Thinking of giving it, or already gave it?}
  B -->|Thinking| C[Strictest answer among the items]
  C --> D[Reason, what to do instead and source]
  B -->|Already gave| E[Joins the steps without repeating]
  E --> F[Sorts from most urgent to least urgent]
```

## Phase 1: the sources

Before you write any rule, read the official pages of the assistants your audience uses: memory, browser and login. Write down the sentence, the link and the date.

**Check:** every rule has a link. A rule with no source is your own advice, and the text cannot say it comes from the company.

## Phase 2: the rules

**Prompt for the AI:** "Create `kit/regras.js` with ten items. Each one has `id`, `resposta` (`nao`, `olhando` or `pode`), `fontes` and `passos` to undo it. Write `resposta(ids)`, which returns the strictest answer among the checked items, and `plano(ids)`, which joins the steps without repeating, in this order: change the password, card, two-step verification, sign out of the session, turn off the app, document, delete the memory, statement."

**Check:** checking "bank password" and "secret" returns change the password in first place.

## Phase 3: the texts

**Prompt for the AI:** "Write `kit/pt.json` with the name, the reason and what to do instead, for each item, and with the name and how to do it, for each step. Use language for people who are not from the field. Where the path changes by assistant, use the keys `chatgpt`, `claude` and `outro`."

Translate the values into `en.json` and `es.json` without changing the keys. Run `node kit/juntar.js`.

**Check:** the three files have the same keys.

## Phase 4: the page

**Prompt for the AI:** "Create `kit/index.html` and `kit/pagina.js`: two buttons (I'm thinking of giving it, I already gave it), checkboxes, and the answer next to them. No typing fields. No network, cookies or storage. The address accepts `lang`, `modo`, `marca` and `ia`."

**Check:** open `kit/index.html?modo=dei&marca=banco,segredo` on a computer and on a phone. There must be no sideways scrolling.

## Phase 5: the tests

**Prompt for the AI:** "Write `tests/regras.test.js` with `node:test`, with no packages."

The ones you cannot leave out:

1. in all 1,024 combinations of items, the strictest answer wins;
2. in all 1,024 combinations, the steps come out in order and without repeating;
3. every item has a source with an https address;
4. the page has no text field and no password field;
5. the code does not send or save anything.

**Check:** `node --test tests/regras.test.js` → 10 passing.

## Phase 6: keeping it up to date

The assistants' menus change. Every three months, open the links in `FONTES`, in `kit/regras.js`, and check the paths in `passos.sessao` and `passos.apagar` in the texts. If something changed, fix all three languages, run `node kit/juntar.js` and the tests, update the date in the footer and publish with `git push`.
