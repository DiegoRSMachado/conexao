/* ============================================================
   CONEXÃO FNS — app v3
   Lê dados.js (árvore), fluxo.js (jornada), legal.js (normas).
   Busca é GLOBAL: varre as três vistas ao mesmo tempo.
   Para mudar conteúdo: edite dados.js / fluxo.js / legal.js.
   ============================================================ */
const $ = (s, e = document) => e.querySelector(s);
const $$ = (s, e = document) => [...e.querySelectorAll(s)];
$('#hSub').textContent = FNS_META.subtitulo;
$('#fMeta').textContent = `Versão ${FNS_META.versao} · atualizado em ${FNS_META.atualizado}`;

function esc(s){return String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));}
function realce(txt,t){const i=txt.toLowerCase().indexOf(t);if(i<0)return esc(txt);return esc(txt.slice(0,i))+'<mark>'+esc(txt.slice(i,i+t.length))+'</mark>'+esc(txt.slice(i+t.length));}

/* ---------- Abas ---------- */
let vistaAtual = 'explorar';
$$('.aba').forEach(b => b.addEventListener('click', () => {
  $$('.aba').forEach(x => x.classList.remove('ativa'));
  b.classList.add('ativa');
  vistaAtual = b.dataset.vista;
  $$('.vista').forEach(v => v.classList.remove('ativa'));
  $('#v-' + vistaAtual).classList.add('ativa');
  $('#acoesArvore').style.display = vistaAtual === 'explorar' ? 'flex' : 'none';
  if ($('#q').value.trim()) buscarGlobal($('#q').value.trim().toLowerCase());
  window.scrollTo({ top: 0 });
}));

/* ============================================================
   ÁRVORE
   ============================================================ */
function criarNo(no, nivel) {
  const tem = no.filhos && no.filhos.length > 0;
  const w = document.createElement('div'); w.className = 'no'; w.dataset.id = no.id;
  const cab = document.createElement('div');
  cab.className = 'no-cab' + (nivel === 0 ? ' raiz' : '');
  cab.innerHTML = `<span class="no-ico">${no.icone||'•'}</span>
    <div class="no-mid"><span class="no-tit">${esc(no.titulo)}${no.sigla?`<span class="no-sig">${esc(no.sigla)}</span>`:''}</span>
    ${tem?`<div class="no-cont">${no.filhos.length} ${no.filhos.length===1?'item':'itens'}</div>`:''}</div>
    <span class="no-seta ${tem?'':'vazia'}">▶</span>`;
  w.appendChild(cab);
  const d = document.createElement('div'); d.className = 'no-desc';
  d.innerHTML = `<div class="no-desc-in"><p>${esc(no.desc||'—')}</p>${no.fonte?`<div class="no-fonte">📄 ${esc(no.fonte)}</div>`:''}</div>`;
  w.appendChild(d);
  let fd = null;
  if (tem) { fd = document.createElement('div'); fd.className = 'filhos nivel-' + Math.min(nivel+1,3);
    no.filhos.forEach(f => fd.appendChild(criarNo(f, nivel+1))); w.appendChild(fd); }
  cab.addEventListener('click', () => {
    const ab = !cab.classList.contains('aberto');
    cab.classList.toggle('aberto', ab); d.classList.toggle('mostra', ab);
    $('.no-seta', cab).classList.toggle('girada', ab && tem);
    if (fd) fd.classList.toggle('abre', ab);
  });
  return w;
}
$('#arvore').appendChild(criarNo(FNS_ARVORE, 0));
$('.no-cab.raiz').click();
function setArvore(ab){$$('#arvore .no-cab').forEach(c=>{if(ab!==c.classList.contains('aberto'))c.click();});}
$('#cExpand').addEventListener('click', () => setArvore(true));
$('#cCollapse').addEventListener('click', () => { setArvore(false); $('.no-cab.raiz').click(); window.scrollTo({top:0,behavior:'smooth'}); });

/* ============================================================
   FLUXO
   ============================================================ */
function montarFluxo(){
  const root = $('#fluxo');
  const intro = document.createElement('div'); intro.className='fl-intro';
  intro.innerHTML = `<b>${esc(FNS_FLUXO.titulo)}</b> — ${esc(FNS_FLUXO.subtitulo)}. Toque em cada etapa. A etapa 9 abre os caminhos por tipo de ente.`;
  root.appendChild(intro);
  const linha = document.createElement('div');
  FNS_FLUXO.etapas.forEach((et, idx) => {
    const card = document.createElement('div'); card.className='fl-etapa';
    const tags = (et.sistemas||[]).map(s=>`<span class="fl-tag">${esc(s)}</span>`).join('');
    card.innerHTML = `<span class="fl-num">${et.n}</span>
      <div class="fl-cab"><span class="fl-ico">${et.icone}</span><span class="fl-tit">${esc(et.titulo)}</span><span class="fl-seta">▶</span></div>
      <div class="fl-corpo"><div class="fl-corpo-in">
        <div class="fl-quem">👤 ${esc(et.quem)}</div>
        <div class="fl-desc">${esc(et.desc)}</div>
        ${tags?`<div class="fl-sis">${tags}</div>`:''}
        <div class="fl-saida">➡️ Resultado: <b>${esc(et.saida)}</b></div>
      </div></div>`;
    const cab=$('.fl-cab',card),co=$('.fl-corpo',card),se=$('.fl-seta',card);
    cab.addEventListener('click',()=>{const a=!co.classList.contains('mostra');co.classList.toggle('mostra',a);se.classList.toggle('girada',a);});
    linha.appendChild(card);
    if (et.n === 9) {
      const b=document.createElement('div');
      const t=document.createElement('div'); t.className='cam-tit'; t.innerHTML='🛤️ Os 5 caminhos do repasse (por tipo de ente)'; b.appendChild(t);
      FNS_FLUXO.caminhos.forEach(cm=>{
        const c=document.createElement('div'); c.className='cam'; c.style.borderLeftColor=cm.cor;
        c.innerHTML=`<div class="cam-cab"><span class="cam-ico">${cm.icone}</span><div class="cam-nome">${esc(cm.titulo)}<div class="cam-inst">${esc(cm.instrumento)}</div></div><span class="fl-seta">▶</span></div>
          <div class="cam-corpo"><div class="cam-corpo-in">${esc(cm.desc)}<div class="cam-exige">✔️ Exige: ${esc(cm.exige)}</div></div></div>`;
        const cc=$('.cam-cab',c),cx=$('.cam-corpo',c),cs=$('.fl-seta',c);
        cc.addEventListener('click',()=>{const a=!cx.classList.contains('mostra');cx.classList.toggle('mostra',a);cs.classList.toggle('girada',a);});
        b.appendChild(c);
      });
      linha.appendChild(b);
    } else if (idx < FNS_FLUXO.etapas.length-1) {
      const s=document.createElement('div'); s.className='fl-seta-baixo'; s.textContent='▼'; linha.appendChild(s);
    }
  });
  root.appendChild(linha);
}
montarFluxo();

/* ============================================================
   BASE LEGAL
   ============================================================ */
function montarLegal(){
  const root = $('#legal');
  const intro = document.createElement('div'); intro.className='lg-intro';
  intro.innerHTML = `<b>${esc(FNS_LEGAL.titulo)}</b> — ${esc(FNS_LEGAL.subtitulo)}.<br><span style="font-size:.78rem;color:#3a4a44">${esc(FNS_LEGAL.nota)}</span>`;
  root.appendChild(intro);
  FNS_LEGAL.camadas.forEach(cm => {
    const cam = document.createElement('div'); cam.className='lg-camada'; cam.dataset.id=cm.id;
    const cab = document.createElement('div'); cab.className='lg-cab';
    cab.innerHTML = `<span class="lg-cab-ico">${cm.icone}</span>
      <div class="lg-cab-mid"><div class="lg-cab-nome">${esc(cm.nome)}</div><div class="lg-cab-res">${esc(cm.resumo)}</div></div>
      <span class="lg-cab-seta">▶</span>`;
    cam.appendChild(cab);
    const box = document.createElement('div'); box.className='lg-normas';
    cm.normas.forEach(n => {
      const nd = document.createElement('div'); nd.className='lg-norma'; nd.dataset.id=n.id;
      nd.dataset.busca = (n.num+' '+n.titulo+' '+n.orgao+' '+n.oque+' '+n.trava+' '+n.detalhe+' '+(n.tags||'')).toLowerCase();
      nd.innerHTML = `<div class="lg-n-cab"><span class="lg-n-num">${esc(n.num)}</span>
        <div class="lg-n-mid"><div class="lg-n-tit">${esc(n.titulo)}</div><div class="lg-n-org">${esc(n.orgao)}</div></div>
        <span class="lg-n-seta">▶</span></div>
        <div class="lg-n-corpo"><div class="lg-n-in">
          <div class="lg-bloco"><div class="lg-rot">📄 O que é</div><div class="lg-txt">${esc(n.oque)}</div></div>
          <div class="lg-bloco"><div class="lg-rot">🔒 O que trava no caminho do dinheiro</div><div class="lg-txt lg-trava">${esc(n.trava)}</div></div>
          <div class="lg-bloco"><div class="lg-rot">💡 Na prática</div><div class="lg-txt">${esc(n.detalhe)}</div></div>
          ${n.link?`<a class="lg-link" href="${esc(n.link)}" target="_blank" rel="noopener">🔗 Abrir norma oficial</a>`:''}
        </div></div>`;
      const ncab=$('.lg-n-cab',nd),nco=$('.lg-n-corpo',nd),nse=$('.lg-n-seta',nd);
      ncab.addEventListener('click',()=>{const a=!nco.classList.contains('mostra');nco.classList.toggle('mostra',a);nse.classList.toggle('girada',a);});
      box.appendChild(nd);
    });
    cam.appendChild(box);
    const cs=$('.lg-cab-seta',cab);
    cab.addEventListener('click',()=>{const a=!box.classList.contains('abre');box.classList.toggle('abre',a);cs.classList.toggle('girada',a);});
    root.appendChild(cam);
  });
}
montarLegal();

/* ============================================================
   BUSCA GLOBAL — varre árvore + fluxo + base legal
   ============================================================ */
const q=$('#q'), limpa=$('#limpa'), hint=$('#hint');
q.addEventListener('input',()=>{const t=q.value.trim().toLowerCase();limpa.classList.toggle('on',t.length>0);buscarGlobal(t);});
limpa.addEventListener('click',()=>{q.value='';limpa.classList.remove('on');buscarGlobal('');q.focus();});

function buscarGlobal(t){
  $$('.vazio').forEach(e=>e.remove());
  if(!t){
    // reset árvore
    $$('#arvore .no').forEach(n=>n.classList.remove('oculto'));
    $$('#arvore .no-tit, #arvore .no-desc-in p').forEach(el=>el.innerHTML=el.textContent);
    setArvore(false); $('.no-cab.raiz').click();
    // reset legal
    $$('.lg-camada').forEach(c=>c.classList.remove('oculto'));
    $$('.lg-norma').forEach(n=>{n.classList.remove('oculto');
      const co=$('.lg-n-corpo',n),se=$('.lg-n-seta',n),box=n.closest('.lg-normas');
      co.classList.remove('mostra');se.classList.remove('girada');
    });
    $$('.lg-normas').forEach(b=>{b.classList.remove('abre');$('.lg-cab-seta',b.previousElementSibling).classList.remove('girada');});
    // reset fluxo
    $$('.fl-etapa,.cam').forEach(e=>e.classList.remove('oculto'));
    hint.textContent='';
    return;
  }
  const n1=buscarArvore(t), n2=buscarLegal(t), n3=buscarFluxo(t);
  const total=n1+n2+n3;
  const alvo={explorar:'Explorar',fluxo:'Fluxo',legal:'Base Legal'}[vistaAtual];
  hint.innerHTML = total===0
    ? `Nada encontrado para "<b>${esc(t)}</b>".`
    : `🔎 <b>${total}</b> resultado(s): Explorar ${n1} · Fluxo ${n3} · Base Legal ${n2}. Você está em <b>${alvo}</b> — troque de aba para ver os outros.`;
}

function buscarArvore(t){
  let achou=0;
  $$('#arvore .no').forEach(n=>{
    const txt=($('.no-cab',n).textContent+' '+$('.no-desc-in',n).textContent).toLowerCase();
    n.dataset.match=txt.includes(t)?'1':'0'; if(txt.includes(t))achou++;
  });
  $$('#arvore .no').forEach(n=>{
    const self=n.dataset.match==='1', desc=$$('.no',n).some(d=>d.dataset.match==='1');
    const vis=self||desc; n.classList.toggle('oculto',!vis);
    if(vis){
      const cab=$('.no-cab',n),fd=$('.filhos',n);
      if(!cab.classList.contains('aberto')){cab.classList.add('aberto');$('.no-desc',n).classList.add('mostra');
        const s=$('.no-seta',cab);if(s)s.classList.add('girada');if(fd)fd.classList.add('abre');}
      const tit=$('.no-tit',n),p=$('.no-desc-in p',n);
      if(tit)tit.innerHTML=realce(tit.textContent,t); if(p)p.innerHTML=realce(p.textContent,t);
    }
  });
  if(achou===0&&vistaAtual==='explorar'){const v=document.createElement('div');v.className='vazio';v.textContent=`Nada em Explorar para "${t}".`;$('#arvore').appendChild(v);}
  return achou;
}

function buscarLegal(t){
  let achou=0;
  $$('.lg-camada').forEach(cam=>{
    let camTem=false;
    $$('.lg-norma',cam).forEach(n=>{
      const hit=n.dataset.busca.includes(t);
      n.classList.toggle('oculto',!hit);
      if(hit){achou++;camTem=true;
        const co=$('.lg-n-corpo',n),se=$('.lg-n-seta',n);
        co.classList.add('mostra');se.classList.add('girada');
      }
    });
    cam.classList.toggle('oculto',!camTem);
    const box=$('.lg-normas',cam),cs=$('.lg-cab-seta',cam);
    box.classList.toggle('abre',camTem); cs.classList.toggle('girada',camTem);
  });
  if(achou===0&&vistaAtual==='legal'){const v=document.createElement('div');v.className='vazio';v.textContent=`Nada em Base Legal para "${t}".`;$('#legal').appendChild(v);}
  return achou;
}

function buscarFluxo(t){
  let achou=0;
  $$('.fl-etapa').forEach(e=>{const hit=e.textContent.toLowerCase().includes(t);e.classList.toggle('oculto',!hit);if(hit)achou++;
    const co=$('.fl-corpo',e),se=$('.fl-seta',e);co.classList.toggle('mostra',hit);if(se)se.classList.toggle('girada',hit);});
  $$('.cam').forEach(c=>{const hit=c.textContent.toLowerCase().includes(t);c.classList.toggle('oculto',!hit);if(hit){achou++;
    const co=$('.cam-corpo',c);if(co)co.classList.add('mostra');}});
  $$('.fl-seta-baixo').forEach(s=>s.style.display=t?'none':'block');
  if(achou===0&&vistaAtual==='fluxo'){const v=document.createElement('div');v.className='vazio';v.textContent=`Nada em Fluxo para "${t}".`;$('#fluxo').appendChild(v);}
  return achou;
}

/* ---------- PWA ---------- */
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
let deferido=null; const toast=$('#toast');
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferido=e;setTimeout(()=>toast.classList.add('up'),1800);});
$('#tInstall').addEventListener('click',()=>{toast.classList.remove('up');if(deferido){deferido.prompt();deferido=null;}});
$('#tClose').addEventListener('click',()=>toast.classList.remove('up'));
