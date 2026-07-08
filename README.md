# Ecossistema FNS — Financiamento (PWA de estudo/consulta)

Mapa mental interativo do ecossistema e do fluxo do financiamento do Fundo Nacional de Saúde.
Material **interno de estudo e consulta** para o Conexão FNS. Não é peça oficial (sem brasão).

Fontes consolidadas: Cartilha FNS 2026, apresentação CNS/CGIN, reunião técnica e ADPF 854 (STF).

---

## O que é

Um **PWA** (Progressive Web App): abre no navegador do celular, pode ser **instalado na tela inicial**
(Android e iPhone) e funciona **offline** depois da primeira abertura. Sem loja de aplicativo.

- **Mapa mental clicável** — toque em qualquer item para abrir a definição e os subitens; toque de novo para fechar.
- **Busca** — digite uma sigla ou termo (ex: `FAEC`, `PTRES`, `ADPF`, `MAC`) e o app filtra e destaca o caminho.
- **Expandir / Recolher tudo** — botões no topo.
- 75 nós organizados em 8 ramos: Origem do Recurso, Planejamento e Orçamento, Emendas Parlamentares,
  Quem é Quem, Instrumentos de Repasse, Blocos de Financiamento, Sistemas de Gestão, Execução/Contas.

---

## Como EDITAR o conteúdo (só você precisa disso)

Todo o conteúdo vive em **`dados.js`**. Você **nunca precisa mexer no código** (`app.js`, `index.html`).

Cada item é um nó assim:

```js
{
  id: "faec",                          // texto único, sem espaço, NÃO repetir
  titulo: "Fundo de Ações Estratégicas e Compensação",
  sigla: "FAEC",                       // aparece no badge azul; pode ser ""
  icone: "💠",                         // um emoji
  desc: "Explicação que abre ao clicar...",
  fonte: "Cartilha 2026",              // opcional
  filhos: []                           // outros nós dentro deste; [] se não tiver
}
```

**Adicionar item:** copie um bloco `{ ... }` inteiro, cole dentro do `filhos: [ ]` do pai desejado e troque os textos.
**Remover item:** apague o bloco `{ ... }` inteiro (e a vírgula).
**Cuidado com vírgulas e chaves.** Se o app abrir em branco, confira o último item que você mexeu.

Depois de editar, **abra o `sw.js`** e troque a versão do cache (`fns-eco-v1` → `fns-eco-v2`…).
Isso força os celulares a baixarem a versão nova.

---

## Como PUBLICAR no GitHub Pages (a equipe acessa por link)

1. Crie um repositório no seu GitHub (ex: `fns-ecossistema`).
2. Suba **todos** estes arquivos na raiz do repo.
3. No GitHub: **Settings → Pages → Branch: `main` / `/root` → Save**.
4. Em ~1 min o app fica no ar em `https://SEU-USUARIO.github.io/fns-ecossistema/`.
5. Mande esse link para a equipe. No celular: menu do navegador → **"Adicionar à tela de início"**.

Para atualizar: edite `dados.js`, suba o commit, pronto — a URL reflete na hora
(peça para a equipe reabrir o app; o novo `sw.js` atualiza o cache).

---

## Arquivos

| Arquivo | O que é | Você edita? |
|---|---|---|
| `dados.js` | **Todo o conteúdo** (a árvore) | **SIM** |
| `index.html` | Estrutura e estilo visual | Só se quiser mudar aparência |
| `app.js` | Lógica (desenha a árvore, busca) | Não |
| `manifest.json` | Configuração de app instalável | Raramente |
| `sw.js` | Cache offline (trocar versão ao atualizar) | Só a versão |
| `icon-192.png` / `icon-512.png` | Ícones do app (neutros, sem brasão) | Opcional |

---

## Próximos passos possíveis (evolução)

- **2ª visão — Fluxo do dinheiro**: a jornada PPA → emenda/ADPF 854 → empenho → pagamento → ponta,
  com bifurcações por tipo de ente (município / estado / federal, com e sem fins lucrativos).
- **Glossário A–Z** dedicado.
- Link do site do Conexão FNS quando disponível.

Versão 1.0 · 2026-07-08
