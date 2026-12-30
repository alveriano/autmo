{
const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)];
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
const topo=$('.topo'),rola=()=>topo.classList.toggle('solido',scrollY>40);addEventListener('scroll',rola,{passive:true});rola();

// Etapas do sistema: avançam sozinhas até a pessoa escolher uma
$$('.fluxo').forEach(fluxo=>{const abas=$$('[role=tab]',fluxo),figs=$$('figure',fluxo),palco=$('.palco',fluxo),trilho=$('.trilho',fluxo);let atual=0;
function ir(n,foco){atual=(n+abas.length)%abas.length;
  abas.forEach((a,i)=>{a.setAttribute('aria-selected',i===atual);a.tabIndex=i===atual?0:-1;a.classList.toggle('feito',i<atual)});
  figs.forEach((f,i)=>f.classList.toggle('on',i===atual));palco.setAttribute('aria-labelledby',abas[atual].id);
  if(trilho.scrollWidth>trilho.clientWidth)trilho.scrollTo({left:abas[atual].offsetLeft-20,behavior:calmo?'auto':'smooth'});
  if(foco)abas[atual].focus({preventScroll:true})}
let manual=calmo;const parar=()=>{manual=true;fluxo.classList.remove('auto')};
abas.forEach((a,i)=>{a.onclick=()=>{parar();ir(i)};
  a.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();parar();ir(atual+d,true)}};
  a.addEventListener('animationend',e=>{if(e.animationName==='enche'&&!manual)ir(atual+1)})});
palco.addEventListener('pointerdown',parar);
const olho=new IntersectionObserver(([e])=>fluxo.classList.toggle('auto',e.isIntersecting&&!manual),{threshold:.35});olho.observe(fluxo)});

// Menu: painel no celular, lista de sistemas no computador
const menu=$('#menu'),bm=$('.abre'),sub=$('.sub');
const abrir=v=>{bm.setAttribute('aria-expanded',v);bm.textContent=v?'Fechar':'Menu';topo.classList.toggle('aberto',v);sub.open=v};
bm.onclick=()=>abrir(bm.getAttribute('aria-expanded')!=='true');
menu.addEventListener('click',e=>{if(e.target.closest('a'))abrir(false)});
document.addEventListener('click',e=>{if(!topo.contains(e.target)||(!bm.offsetParent&&!sub.contains(e.target)))abrir(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&(sub.open||topo.classList.contains('aberto'))){const f=bm.offsetParent?bm:$('summary',sub);abrir(false);f.focus()}});

// Endereços antigos continuam valendo
const velho={'#assistencia':'assistencia-tecnica/','#cobranca':'cobranca/','#proximos':'a-autmo/#proximos'}[location.hash];
if(velho&&$('#portal'))location.replace(velho);

// Perguntas antes do WhatsApp. Nada é guardado: as respostas viram o texto da mensagem.
// Sem JavaScript, todos os botões continuam abrindo o WhatsApp direto.
const RAMOS=[['ar-condicionado','Ar-condicionado','Trabalho com ar-condicionado.'],['assistencia-tecnica','Assistência técnica','Tenho uma assistência técnica.'],['cobranca','Escola, academia ou mensalidade','Tenho um negócio com mensalidade.'],['agenda','Salão, barbearia ou clínica','Atendo com hora marcada.'],['outro','Outro ramo','Minha empresa é de outro ramo.']];
const TEMPO=[['Responder mensagens','responder mensagens'],['Fazer orçamentos','fazer orçamentos'],['Organizar a agenda','organizar a agenda'],['Cobrar clientes','cobrar clientes'],['Controlar o estoque','controlar o estoque'],['Outra coisa','']];
const COMO=[['Caderno ou papel','no caderno'],['Planilha','em planilha'],['Conversas do WhatsApp','pelas conversas do WhatsApp'],['Outro sistema','com outro sistema'],['De cabeça','de cabeça']];
const el=(t,a={},...f)=>{const e=document.createElement(t);for(const k in a)k in e&&k!=='list'?e[k]=a[k]:e.setAttribute(k,a[k]);e.append(...f);return e};
const frase=t=>{t=t.trim().replace(/\s+/g,' ');return /[.!?]$/.test(t)||!t?t:t+'.'};
function conversa(casa,{ramo='',quer='',fixo=false}={},direto,foco=true){
  const r={ramo,ramoTx:'',tempo:new Set(),tempoTx:'',como:'',mais:''},passos=fixo?['tempo','como','mais']:['ramo','tempo','como','mais'];let n=0;
  const zap=t=>`https://wa.me/${document.body.dataset.zap}?text=${encodeURIComponent(t)}`;
  const texto=()=>{const p=['Olá, Autmo!'],x=RAMOS.find(i=>i[0]===r.ramo),o=r.ramoTx.trim();
    if(quer)p.push(`Tenho interesse em: ${quer}.`);
    if(x)p.push(r.ramo==='outro'&&o?`Meu negócio: ${frase(o)}`:x[2]);
    const l=TEMPO.filter(i=>i[1]&&r.tempo.has(i[0])).map(i=>i[1]),q=r.tempoTx.trim().replace(/[.\s]+$/,'');if(r.tempo.has('Outra coisa')&&q)l.push(q);
    if(l.length)p.push(`O que mais toma meu tempo: ${l.length>1?l.slice(0,-1).join(', ')+' e '+l.at(-1):l[0]}.`);
    const c=COMO.find(i=>i[0]===r.como);if(c)p.push(`Hoje resolvo isso ${c[1]}.`);
    if(r.mais.trim()){const m=frase(r.mais);p.push(m[0].toUpperCase()+m.slice(1))};return p.join(' ')};
  const campo=(rot,ex,val,muda)=>{const i=el('input',{type:'text',value:val,placeholder:ex,maxLength:120,autocomplete:'off'});i.oninput=()=>muda(i.value);return el('label',{className:'campo'},rot,i)};
  const vai=d=>{n+=d;pinta(true)};
  const opcoes=(l,marcado,toque)=>el('div',{className:'ops'},...l.map(([t])=>{const b=el('button',{type:'button',className:'op'},t);b.setAttribute('aria-pressed',marcado(t));b.onclick=()=>toque(t,b);return b}));
  function pinta(mexeu){const p=passos[n],tit={ramo:'Qual é o seu negócio?',tempo:'O que mais toma seu tempo?',como:'Como você resolve isso hoje?',mais:'Quer contar mais alguma coisa?'}[p];
    const h=el('h3',{className:'perg',tabIndex:-1},tit),corpo=el('div',{className:'passo'},h),pe=el('div',{className:'pe-f'});
    const segue=el('button',{type:'button',className:'bt bt-e'},'Continuar');segue.onclick=()=>vai(1);
    if(p==='ramo'){const extra=el('div'),abre=()=>{extra.replaceChildren(campo('Qual é o ramo?','Exemplo: oficina mecânica',r.ramoTx,v=>r.ramoTx=v));segue.hidden=false};segue.hidden=true;
      const nome=t=>RAMOS.find(i=>i[1]===t)[0];
      const ops=opcoes(RAMOS.map(i=>[i[1]]),t=>nome(t)===r.ramo,(t,b)=>{r.ramo=nome(t);$$('.op',ops).forEach(o=>o.setAttribute('aria-pressed',o===b));if(r.ramo==='outro'){abre();$('input',extra).focus()}else vai(1)});
      corpo.append(ops,extra);if(r.ramo==='outro')abre();else if(r.ramo)segue.hidden=false;pe.append(segue)}
    if(p==='tempo'){const extra=el('div'),abre=()=>extra.replaceChildren(campo('O que é?','Exemplo: copiar pedidos para a planilha',r.tempoTx,v=>r.tempoTx=v)),ve=()=>segue.disabled=!r.tempo.size;
      corpo.append(el('p',{className:'dica'},'Pode marcar mais de uma.'),opcoes(TEMPO,t=>r.tempo.has(t),(t,b)=>{const s=!r.tempo.has(t);r.tempo[s?'add':'delete'](t);b.setAttribute('aria-pressed',s);if(t==='Outra coisa'){if(s){abre();$('input',extra).focus()}else extra.replaceChildren()}ve()}),extra);
      if(r.tempo.has('Outra coisa'))abre();ve();pe.append(segue)}
    if(p==='como'){corpo.append(opcoes(COMO,t=>t===r.como,t=>{r.como=t;vai(1)}));if(r.como)pe.append(segue)}
    if(p==='mais'){const a=el('textarea',{rows:3,value:r.mais,maxLength:600,placeholder:'Se não quiser, deixe em branco'}),m=el('p',{className:'previa'}),env=el('a',{className:'bt bt-e',target:'_blank',rel:'noopener'},'Enviar pelo WhatsApp'),st=el('p',{className:'dica',role:'status'});
      a.setAttribute('aria-label',tit);const ve=()=>{m.textContent=texto();env.href=zap(texto())};a.oninput=()=>{r.mais=a.value;ve()};ve();
      env.onclick=()=>{st.textContent='Falta só tocar em enviar lá no WhatsApp. Se ele não abriu, toque no botão de novo.'};
      corpo.append(a,el('p',{className:'rot'},'Sua mensagem'),m,st);pe.append(env)}
    if(n){const v=el('button',{type:'button',className:'bt bt-l'},'Voltar');v.onclick=()=>vai(-1);pe.append(v)}
    const barra=el('div',{className:'barra'},...passos.map((_,i)=>el('i',{className:i<=n?'on':''})));barra.setAttribute('aria-hidden','true');
    const fim=el('p',{className:'fim-f'});if(p!=='mais')fim.append(el('a',{href:direto,target:'_blank',rel:'noopener'},'Prefiro ir direto ao WhatsApp'));else fim.append('O site não guarda suas respostas.');
    casa.replaceChildren(barra,el('p',{className:'conta'},`Pergunta ${n+1} de ${passos.length}`),corpo,pe,fim);
    if(mexeu||foco)h.focus({preventScroll:true});if(mexeu)casa.scrollIntoView({block:'nearest'})}
  pinta(false)}
const casa=$('#pedido');if(casa)conversa(casa,{},$('a',casa).href,false);
if(window.HTMLDialogElement){const cx=el('div',{className:'conversa'}),x=el('button',{type:'button',className:'fechar'},'Fechar'),dlg=el('dialog',{className:'caixa claro'},x,cx);dlg.setAttribute('aria-label','Antes do WhatsApp');document.body.append(dlg);
  x.onclick=()=>dlg.close();dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});dlg.addEventListener('close',()=>document.documentElement.classList.remove('preso'));
  $$('a[href^="https://wa.me/"]').filter(a=>!a.closest('#pedido')).forEach(a=>{a.setAttribute('aria-haspopup','dialog');a.addEventListener('click',e=>{if(e.ctrlKey||e.metaKey||e.shiftKey)return;e.preventDefault();
    const {ramo='',quer=''}=a.dataset;dlg.showModal();document.documentElement.classList.add('preso');conversa(cx,{ramo,quer,fixo:!!ramo&&ramo!=='outro'},a.href)})})}
}
