# Conexão FNS — Ecossistema do Financiamento (PWA)

Aplicativo de **estudo e consulta** do ecossistema, do fluxo e da base legal do
financiamento do Fundo Nacional de Saúde. Material interno do Conexão FNS —
não é peça oficial.

Fontes: Cartilha FNS · Portal FNS · Planalto · STF (ADPF 854) · Anvisa · reunião técnica.

---

## Três abas + busca global

- **🗺️ Explorar** — mapa clicável do ecossistema: 100 nós em 9 ramos (coordenações do FNS,
  origem do recurso, planejamento, emendas, atores, instrumentos, blocos/programas, sistemas, execução).
- **💸 Fluxo** — a jornada do dinheiro em 13 etapas (da eleição/PPA à responsabilização),
  com o portão da ADPF 854 e os 5 caminhos por tipo de ente.
- **⚖️ Base Legal** — 51 normas em 8 camadas (Constituição → leis → LC → decretos → portarias
  de consolidação → normas técnicas → jurisprudência/anuais). Cada norma traz: o que é,
  **o que trava no caminho do dinheiro**, o detalhe prático e o link oficial.
- **🔎 Busca global** — o campo do topo varre as TRÊS abas ao mesmo tempo. Buscou "LC 210"?
  Ele mostra quantos resultados há em cada aba e destaca o termo. Funciona para sigla, número
  de lei ou termo livre (ex: "obra", "conta específica", "piso").

PWA: instala na tela inicial (Android/iPhone) e roda offline após a 1ª abertura.

---

## Como EDITAR o conteúdo

Três arquivos de dados. Você não mexe no código.

- **`dados.js`** → aba Explorar (árvore). Nó: `{ id, titulo, sigla, icone, desc, fonte, filhos:[] }`.
- **`fluxo.js`** → aba Fluxo. Etapas em `FNS_FLUXO.etapas[]`, caminhos em `FNS_FLUXO.caminhos[]`.
- **`legal.js`** → aba Base Legal. Normas em `FNS_LEGAL.camadas[].normas[]`.
  Campos: `num, titulo, orgao, oque, trava, detalhe, link, tags`.
  O campo **`tags`** é só para a busca achar (sinônimos, números, palavras-chave) — não aparece na tela.

Depois de editar, abra **`sw.js`** e troque a versão (`conexao-fns-v3` → `v4`…) para os
celulares baixarem a versão nova.

**Sempre valide antes de subir** (no seu Mint, ou peça para eu validar):
```bash
node -c dados.js && node -c fluxo.js && node -c legal.js && echo "sintaxe OK"
grep -o 'id: "[^"]*"' dados.js | sort | uniq -d   # não pode devolver nada
```

---

## Publicar no GitHub Pages (repositório `conexao`)

1. Suba/atualize **todos** os arquivos na raiz do repo.
2. Settings → Pages → Branch `main` / `/(root)` → Save.
3. No ar em `https://diegorsmachado.github.io/conexao/`.
4. Equipe abre no celular → "Adicionar à tela de início".

Ao atualizar: substitua os arquivos, troque a versão do `sw.js`, recarregue no celular.

---

## Arquivos

| Arquivo | O que é | Você edita? |
|---|---|---|
| `dados.js` | Conteúdo da aba **Explorar** | **SIM** |
| `fluxo.js` | Conteúdo da aba **Fluxo** | **SIM** |
| `legal.js` | Conteúdo da aba **Base Legal** | **SIM** |
| `index.html` | Estrutura e visual (identidade InvestSUS) | Só p/ aparência |
| `app.js` | Lógica (abas, árvore, fluxo, legal, busca global) | Não |
| `manifest.json` | App instalável | Raramente |
| `sw.js` | Cache offline (trocar versão ao atualizar) | Só a versão |
| `icon-192.png` / `icon-512.png` | Logo (rede de nós, sem brasão) | Opcional |

Versão 3.0 · 2026-07-16
