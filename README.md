# Ecossistema FNS — Financiamento (PWA de estudo/consulta)

Aplicativo interativo do ecossistema e do fluxo do financiamento do Fundo Nacional de Saúde.
Material **interno de estudo e consulta** do Conexão FNS. Não é peça oficial (sem brasão).

Fontes: Cartilha FNS 2026, apresentação CNS/CGIN, Portal FNS, decisão do STF (ADPF 854) e reunião técnica.

---

## Duas visões (abas no topo)

**🗺️ Explorar** — o mapa mental clicável: 99 nós em 9 ramos (Estrutura/Coordenações do FNS,
Origem do Recurso, Planejamento e Orçamento, Emendas, Quem é Quem, Instrumentos de Repasse,
Blocos e Programas, Sistemas de Gestão, Execução e Contas). Toque para abrir; busque por sigla.

**💸 Fluxo do dinheiro** — a jornada em 13 etapas, da eleição/PPA até o recurso na ponta,
com o **portão da ADPF 854** e os **5 caminhos por tipo de ente** (município/estado/DF, órgão
federal, entidade sem fins lucrativos, com fins lucrativos, via instituição financeira).

Funciona como PWA: instala na tela inicial (Android/iPhone) e roda offline após a 1ª abertura.

---

## Como EDITAR o conteúdo

Todo o conteúdo vive em **dois arquivos**. Você não mexe no código.

- **`dados.js`** → a árvore da aba Explorar. Cada nó: `{ id, titulo, sigla, icone, desc, fonte, filhos:[] }`.
- **`fluxo.js`** → as etapas e os caminhos da aba Fluxo. Etapas em `FNS_FLUXO.etapas[]`, caminhos em `FNS_FLUXO.caminhos[]`.

**Adicionar:** copie um bloco `{ ... }`, cole no lugar certo e troque os textos.
**Remover:** apague o bloco `{ ... }` (e a vírgula). Cuidado com vírgulas e chaves.

Depois de editar, abra **`sw.js`** e troque a versão do cache (`fns-eco-v2` → `v3`…) para os celulares baixarem a versão nova.

---

## Publicar no GitHub Pages (repositório `conexao`)

1. Suba **todos** os arquivos na raiz do repo.
2. Settings → Pages → Branch `main` / `/(root)` → Save.
3. Fica no ar em `https://diegorsmachado.github.io/conexao/`.
4. A equipe abre no celular e faz "Adicionar à tela de início".

Para atualizar: edite `dados.js`/`fluxo.js`, dê commit, troque a versão do `sw.js`. No ar em segundos.

---

## Arquivos

| Arquivo | O que é | Você edita? |
|---|---|---|
| `dados.js` | Conteúdo da aba **Explorar** (árvore) | **SIM** |
| `fluxo.js` | Conteúdo da aba **Fluxo** (jornada + caminhos) | **SIM** |
| `index.html` | Estrutura e estilo | Só p/ aparência |
| `app.js` | Lógica (abas, árvore, fluxo, busca) | Não |
| `manifest.json` | App instalável | Raramente |
| `sw.js` | Cache offline (trocar versão ao atualizar) | Só a versão |
| `icon-192.png` / `icon-512.png` | Ícones (neutros, sem brasão) | Opcional |

Versão 2.0 · 2026-07-08
