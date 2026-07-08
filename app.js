/* ============================================================
   APP — lê FNS_ARVORE (dados.js) e desenha o mapa mental.
   Você NÃO precisa mexer aqui para mudar conteúdo — só em dados.js.
   ============================================================ */

const $ = (s, e = document) => e.querySelector(s);
const $$ = (s, e = document) => [...e.querySelectorAll(s)];

// preenche cabeçalho/rodapé com os metadados
$('#hTit').textContent = FNS_META.titulo;
$('#hSub').textContent = FNS_META.subtitulo;
$('#fMeta').textContent = `Versão ${FNS_META.versao} · atualizado em ${FNS_META.atualizado}`;

/* ---------- Renderização recursiva da árvore ---------- */
function criarNo(no, nivel) {
  const temFilhos = no.filhos && no.filhos.length > 0;

  const wrap = document.createElement('div');
  wrap.className = 'no';
  wrap.dataset.id = no.id;

  // cabeçalho clicável
  const cab = document.createElement('div');
  cab.className = 'no-cab' + (nivel === 0 ? ' raiz' : '');
  cab.innerHTML = `
    <span class="no-ico">${no.icone || '•'}</span>
    <div class="no-mid">
      <span class="no-tit">${esc(no.titulo)}${no.sigla ? `<span class="no-sig">${esc(no.sigla)}</span>` : ''}</span>
      ${temFilhos ? `<div class="no-cont">${no.filhos.length} ${no.filhos.length === 1 ? 'item' : 'itens'}</div>` : ''}
    </div>
    <span class="no-seta ${temFilhos ? '' : 'vazia'}">▶</span>
  `;
  wrap.appendChild(cab);

  // card de descrição
  const desc = document.createElement('div');
  desc.className = 'no-desc';
  desc.innerHTML = `<div class="no-desc-in">
      <p>${esc(no.desc || 'Sem descrição cadastrada.')}</p>
      ${no.fonte ? `<div class="no-fonte">📄 ${esc(no.fonte)}</div>` : ''}
    </div>`;
  wrap.appendChild(desc);

  // container de filhos
  let filhosDiv = null;
  if (temFilhos) {
    filhosDiv = document.createElement('div');
    filhosDiv.className = 'filhos nivel-' + Math.min(nivel + 1, 3);
    no.filhos.forEach(f => filhosDiv.appendChild(criarNo(f, nivel + 1)));
    wrap.appendChild(filhosDiv);
  }

  // clique: alterna descrição + filhos ao mesmo tempo
  cab.addEventListener('click', () => {
    const abrindo = !cab.classList.contains('aberto');
    cab.classList.toggle('aberto', abrindo);
    desc.classList.toggle('mostra', abrindo);
    $('.no-seta', cab).classList.toggle('girada', abrindo && temFilhos);
    if (filhosDiv) filhosDiv.classList.toggle('abre', abrindo);
  });

  return wrap;
}

const raizEl = criarNo(FNS_ARVORE, 0);
$('#arvore').appendChild(raizEl);

// abre a raiz por padrão para não começar "fechado demais"
$('.no-cab.raiz').click();

/* ---------- Expandir / Recolher tudo ---------- */
$('#cExpand').addEventListener('click', () => setTodos(true));
$('#cCollapse').addEventListener('click', () => {
  setTodos(false);
  $('.no-cab.raiz').click(); // mantém a raiz aberta
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

function setTodos(abrir) {
  $$('.no-cab').forEach(cab => {
    const aberto = cab.classList.contains('aberto');
    if (abrir !== aberto) cab.click();
  });
}

/* ---------- Busca ---------- */
const q = $('#q'), limpa = $('#limpa');
q.addEventListener('input', () => {
  const termo = q.value.trim().toLowerCase();
  limpa.classList.toggle('on', termo.length > 0);
  buscar(termo);
});
limpa.addEventListener('click', () => { q.value = ''; limpa.classList.remove('on'); buscar(''); q.focus(); });

function buscar(termo) {
  // remove marcações antigas
  $$('.vazio').forEach(e => e.remove());

  if (!termo) {
    $$('.no').forEach(n => n.classList.remove('oculto'));
    $$('.no-tit, .no-desc-in p').forEach(el => el.innerHTML = el.textContent);
    setTodos(false);
    $('.no-cab.raiz').click();
    return;
  }

  let achou = 0;
  // 1ª passada: marca quem casa
  $$('.no').forEach(n => {
    const cab = $('.no-cab', n);
    const txt = (cab.textContent + ' ' + $('.no-desc-in', n).textContent).toLowerCase();
    n.dataset.match = txt.includes(termo) ? '1' : '0';
    if (txt.includes(termo)) achou++;
  });

  // 2ª passada: mostra quem casa OU tem descendente que casa OU é ancestral
  $$('.no').forEach(n => {
    const casaSelf = n.dataset.match === '1';
    const casaDesc = $$('.no', n).some(d => d.dataset.match === '1');
    const visivel = casaSelf || casaDesc;
    n.classList.toggle('oculto', !visivel);

    if (visivel) {
      // abre o caminho
      const cab = $('.no-cab', n), filhos = $('.filhos', n);
      if (!cab.classList.contains('aberto') && (casaDesc || casaSelf)) {
        cab.classList.add('aberto');
        $('.no-desc', n).classList.add('mostra');
        const seta = $('.no-seta', cab); if (seta) seta.classList.add('girada');
        if (filhos) filhos.classList.add('abre');
      }
      // destaca o termo no título e descrição
      const tit = $('.no-tit', n), p = $('.no-desc-in p', n);
      if (tit) tit.innerHTML = realce(tit.textContent, termo);
      if (p) p.innerHTML = realce(p.textContent, termo);
    }
  });

  if (achou === 0) {
    const v = document.createElement('div');
    v.className = 'vazio';
    v.textContent = `Nada encontrado para "${termo}". Tente outra sigla ou termo.`;
    $('#arvore').appendChild(v);
  }
}

function realce(txt, termo) {
  const i = txt.toLowerCase().indexOf(termo);
  if (i < 0) return esc(txt);
  return esc(txt.slice(0, i)) + '<mark>' + esc(txt.slice(i, i + termo.length)) + '</mark>' + esc(txt.slice(i + termo.length));
}

function esc(s) {
  return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
}

/* ---------- PWA: service worker + install ---------- */
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}

let deferido = null;
const toast = $('#toast');
window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault(); deferido = e;
  setTimeout(() => toast.classList.add('up'), 1500);
});
$('#tInstall').addEventListener('click', async () => {
  toast.classList.remove('up');
  if (deferido) { deferido.prompt(); deferido = null; }
});
$('#tClose').addEventListener('click', () => toast.classList.remove('up'));
