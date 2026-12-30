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

// Pedido pelo WhatsApp
if($('#pedido')){const form=$('#pedido'),extra=$('#extra'),previa=$('#previa'),aviso=$('#aviso');
const texto=()=>{const t=$$('input:checked',form).map(i=>i.value),l=t.length>1?t.slice(0,-1).join(', ')+' e '+t.at(-1):t[0];
  let m='Olá, Autmo!';if(l)m+=` Quero parar de ${l}.`;if(extra.value.trim())m+=' '+extra.value.trim();
  return m==='Olá, Autmo!'?'Olá, Autmo! Quero automatizar uma tarefa da minha empresa.':m};
const mostra=()=>{previa.textContent='Mensagem: '+texto();aviso.textContent=''};form.addEventListener('input',mostra);mostra();
form.onsubmit=e=>{e.preventDefault();const n=(window.AUTMO?.whatsapp||'').replace(/\D/g,'');
  if(!n){aviso.textContent='O número do WhatsApp da Autmo ainda não foi cadastrado no site.';return}
  open(`https://wa.me/${n}?text=${encodeURIComponent(texto())}`,'_blank','noopener')};
}}
