/* ============================================================
   APP — lê dados.js (árvore) e fluxo.js (jornada) e desenha tudo.
   Para mudar CONTEÚDO: edite dados.js e fluxo.js. Não precisa mexer aqui.
   ============================================================ */
const $ = (s, e = document) => e.querySelector(s);
const $$ = (s, e = document) => [...e.querySelectorAll(s)];

$('#hTit').textContent = FNS_META.titulo;
$('#hSub').textContent = FNS_META.subtitulo;
$('#fMeta').textContent = `Versão ${FNS_META.versao} · atualizado em ${FNS_META.atualizado}`;

/* ---------- Abas ---------- */
$$('.aba').forEach(b => b.addEventListener('click', () => {
  $$('.aba').forEach(x => x.classList.remove('ativa'));
  b.classList.add('ativa');
  $$('.vista').forEach(v => v.classList.remove('ativa'));
  $('#v-' + b.dataset.vista).classList.add('ativa');
  window.scrollTo({ top: 0 });
}));

/* ============================================================
   ÁRVORE (aba Explorar)
   ============================================================ */
function criarNo(no, nivel) {
  const temFilhos = no.filhos && no.filhos.length > 0;
  const wrap = document.createElement('div');
  wrap.className = 'no'; wrap.dataset.id = no.id;
  const cab = document.createElement('div');
  cab.className = 'no-cab' + (nivel === 0 ? ' raiz' : '');
  cab.innerHTML = `
    <span class="no-ico">${no.icone || '•'}</span>
    <div class="no-mid">
      <span class="no-tit">${esc(no.titulo)}${no.sigla ? `<span class="no-sig">${esc(no.sigla)}</span>` : ''}</span>
      ${temFilhos ? `<div class="no-cont">${no.filhos.length} ${no.filhos.length === 1 ? 'item' : 'itens'}</div>` : ''}
    </div>
    <span class="no-seta ${temFilhos ? '' : 'vazia'}">▶</span>`;
  wrap.appendChild(cab);
  const desc = document.createElement('div');
  desc.className = 'no-desc';
  desc.innerHTML = `<div class="no-desc-in"><p>${esc(no.desc || 'Sem descrição.')}</p>${no.fonte ? `<div class="no-fonte">📄 ${esc(no.fonte)}</div>` : ''}</div>`;
  wrap.appendChild(desc);
  let filhosDiv = null;
  if (temFilhos) {
    filhosDiv = document.createElement('div');
    filhosDiv.className = 'filhos nivel-' + Math.min(nivel + 1, 3);
    no.filhos.forEach(f => filhosDiv.appendChild(criarNo(f, nivel + 1)));
    wrap.appendChild(filhosDiv);
  }
  cab.addEventListener('click', () => {
    const abrindo = !cab.classList.contains('aberto');
    cab.classList.toggle('aberto', abrindo);
    desc.classList.toggle('mostra', abrindo);
    $('.no-seta', cab).classList.toggle('girada', abrindo && temFilhos);
    if (filhosDiv) filhosDiv.classList.toggle('abre', abrindo);
  });
  return wrap;
}
$('#arvore').appendChild(criarNo(FNS_ARVORE, 0));
$('.no-cab.raiz').click();

$('#cExpand').addEventListener('click', () => setTodos(true));
$('#cCollapse').addEventListener('click', () => { setTodos(false); $('.no-cab.raiz').click(); window.scrollTo({ top: 0, behavior: 'smooth' }); });
function setTodos(abrir) {
  $$('#arvore .no-cab').forEach(cab => { if (abrir !== cab.classList.contains('aberto')) cab.click(); });
}

/* ---------- Busca ---------- */
const q = $('#q'), limpa = $('#limpa');
q.addEventListener('input', () => { const t = q.value.trim().toLowerCase(); limpa.classList.toggle('on', t.length > 0); buscar(t); });
limpa.addEventListener('click', () => { q.value = ''; limpa.classList.remove('on'); buscar(''); q.focus(); });
function buscar(termo) {
  $$('.vazio').forEach(e => e.remove());
  if (!termo) {
    $$('#arvore .no').forEach(n => n.classList.remove('oculto'));
    $$('#arvore .no-tit, #arvore .no-desc-in p').forEach(el => el.innerHTML = el.textContent);
    setTodos(false); $('.no-cab.raiz').click(); return;
  }
  let achou = 0;
  $$('#arvore .no').forEach(n => {
    const txt = ($('.no-cab', n).textContent + ' ' + $('.no-desc-in', n).textContent).toLowerCase();
    n.dataset.match = txt.includes(termo) ? '1' : '0';
    if (txt.includes(termo)) achou++;
  });
  $$('#arvore .no').forEach(n => {
    const casaSelf = n.dataset.match === '1';
    const casaDesc = $$('.no', n).some(d => d.dataset.match === '1');
    const visivel = casaSelf || casaDesc;
    n.classList.toggle('oculto', !visivel);
    if (visivel) {
      const cab = $('.no-cab', n), filhos = $('.filhos', n);
      if (!cab.classList.contains('aberto')) {
        cab.classList.add('aberto'); $('.no-desc', n).classList.add('mostra');
        const seta = $('.no-seta', cab); if (seta) seta.classList.add('girada');
        if (filhos) filhos.classList.add('abre');
      }
      const tit = $('.no-tit', n), p = $('.no-desc-in p', n);
      if (tit) tit.innerHTML = realce(tit.textContent, termo);
      if (p) p.innerHTML = realce(p.textContent, termo);
    }
  });
  if (achou === 0) { const v = document.createElement('div'); v.className = 'vazio'; v.textContent = `Nada encontrado para "${termo}".`; $('#arvore').appendChild(v); }
}
function realce(txt, termo) {
  const i = txt.toLowerCase().indexOf(termo);
  if (i < 0) return esc(txt);
  return esc(txt.slice(0, i)) + '<mark>' + esc(txt.slice(i, i + termo.length)) + '</mark>' + esc(txt.slice(i + termo.length));
}
function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }

/* ============================================================
   FLUXO DO DINHEIRO (aba Fluxo)
   ============================================================ */
function montarFluxo() {
  const root = $('#fluxo');
  const intro = document.createElement('div');
  intro.className = 'fl-intro';
  intro.innerHTML = `<b>${esc(FNS_FLUXO.titulo)}</b> — ${esc(FNS_FLUXO.subtitulo)}.<br>Toque em cada etapa para abrir os detalhes. A etapa 9 mostra os caminhos por tipo de ente.`;
  root.appendChild(intro);

  const linha = document.createElement('div');
  FNS_FLUXO.etapas.forEach((et, idx) => {
    const card = document.createElement('div');
    card.className = 'fl-etapa';
    const tags = (et.sistemas || []).map(s => `<span class="fl-tag">${esc(s)}</span>`).join('');
    card.innerHTML = `
      <span class="fl-num">${et.n}</span>
      <div class="fl-cab">
        <span class="fl-ico">${et.icone}</span>
        <span class="fl-tit">${esc(et.titulo)}</span>
        <span class="fl-seta">▶</span>
      </div>
      <div class="fl-corpo">
        <div class="fl-corpo-in">
          <div class="fl-quem">👤 ${esc(et.quem)}</div>
          <div class="fl-desc">${esc(et.desc)}</div>
          ${tags ? `<div class="fl-sis">${tags}</div>` : ''}
          <div class="fl-saida">➡️ Resultado: <b>${esc(et.saida)}</b></div>
        </div>
      </div>`;
    const cab = $('.fl-cab', card), corpo = $('.fl-corpo', card), seta = $('.fl-seta', card);
    cab.addEventListener('click', () => {
      const ab = !corpo.classList.contains('mostra');
      corpo.classList.toggle('mostra', ab); seta.classList.toggle('girada', ab);
    });
    linha.appendChild(card);

    // após a etapa 9, injeta os caminhos (bifurcação)
    if (et.n === 9) {
      const bloco = document.createElement('div');
      const tit = document.createElement('div');
      tit.className = 'cam-tit'; tit.innerHTML = '🛤️ Os 5 caminhos do repasse (por tipo de ente)';
      bloco.appendChild(tit);
      FNS_FLUXO.caminhos.forEach(cm => {
        const c = document.createElement('div');
        c.className = 'cam'; c.style.borderLeftColor = cm.cor;
        c.innerHTML = `
          <div class="cam-cab">
            <span class="cam-ico">${cm.icone}</span>
            <div class="cam-nome">${esc(cm.titulo)}<div class="cam-inst">${esc(cm.instrumento)}</div></div>
            <span class="fl-seta">▶</span>
          </div>
          <div class="cam-corpo"><div class="cam-corpo-in">${esc(cm.desc)}<div class="cam-exige">✔️ Exige: ${esc(cm.exige)}</div></div></div>`;
        const cc = $('.cam-cab', c), co = $('.cam-corpo', c), cs = $('.fl-seta', c);
        cc.addEventListener('click', () => { const ab = !co.classList.contains('mostra'); co.classList.toggle('mostra', ab); cs.classList.toggle('girada', ab); });
        bloco.appendChild(c);
      });
      linha.appendChild(bloco);
    } else if (idx < FNS_FLUXO.etapas.length - 1) {
      const s = document.createElement('div'); s.className = 'fl-seta-baixo'; s.textContent = '▼'; linha.appendChild(s);
    }
  });
  root.appendChild(linha);
}
montarFluxo();

/* ---------- PWA ---------- */
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
let deferido = null;
const toast = $('#toast');
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferido = e; setTimeout(() => toast.classList.add('up'), 1500); });
$('#tInstall').addEventListener('click', () => { toast.classList.remove('up'); if (deferido) { deferido.prompt(); deferido = null; } });
$('#tClose').addEventListener('click', () => toast.classList.remove('up'));
