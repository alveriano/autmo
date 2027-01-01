// Ordem de serviço: preenche e imprime no próprio navegador. Nada é enviado.
{
const f=document.querySelector('#os'),c=n=>f.elements[n],LOJA=['loja','cnpj','endereco','fone'],K='autmo-os-loja';
const num=t=>{t=t.trim().replace(/^R\$\s*/i,'');if(!t)return 0;const n=Number(t.includes(',')?t.replace(/\./g,'').replace(',','.'):t.replace(/\.(?=\d{3}(\D|$))/g,''));return isFinite(n)&&n>=0?n:NaN};
const rs=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'}).replace(/\s/g,' ');
const imei=t=>{const d=t.replace(/\D/g,'');if(d.length<15)return true;if(d.length>15)return false;return [...d].reduce((s,x,i)=>{let n=+x;if(i%2){n*=2;if(n>9)n-=9}return s+n},0)%10===0};
const hoje=()=>{const d=new Date();return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)};
const le=()=>{try{return JSON.parse(localStorage.getItem(K))}catch{return null}},grava=v=>{try{v?localStorage.setItem(K,JSON.stringify(v)):localStorage.removeItem(K)}catch{}};
function pinta(){
  f.querySelectorAll('textarea').forEach(t=>t.parentNode.dataset.v=t.value+' ');
  f.querySelectorAll('[type=date]').forEach(d=>d.classList.toggle('vazio',!d.value));
  const a=num(c('mao').value),b=num(c('pecas').value),tem=c('mao').value.trim()||c('pecas').value.trim();
  c('total').value=!tem?'':isNaN(a+b)?'Confira os valores':rs(a+b);
  f.querySelector('.erro').textContent=imei(c('imei').value)?'':'Confira o IMEI: algum número parece errado.';
  grava(c('lembrar').checked?Object.fromEntries(LOJA.map(n=>[n,c(n).value])):null)}
function volta(){const l=le();if(l){LOJA.forEach(n=>c(n).value=l[n]||'');c('lembrar').checked=true}c('entrada').value=hoje()}
f.addEventListener('input',pinta);f.addEventListener('submit',e=>e.preventDefault());
f.querySelectorAll('[name=mao],[name=pecas]').forEach(i=>i.addEventListener('change',()=>{const n=num(i.value);if(i.value.trim()&&!isNaN(n))i.value=rs(n);pinta()}));
const sai=b=>{document.documentElement.classList.toggle('em-branco',b);window.print()};
addEventListener('afterprint',()=>document.documentElement.classList.remove('em-branco'));
f.querySelector('.imprime').onclick=()=>sai(false);f.querySelector('.branco').onclick=()=>sai(true);
f.querySelector('.limpa').onclick=()=>{if(confirm('Apagar os dados do cliente e do aparelho?')){const l=LOJA.map(n=>c(n).value),k=c('lembrar').checked;f.reset();LOJA.forEach((n,i)=>c(n).value=l[i]);c('lembrar').checked=k;c('entrada').value=hoje();pinta()}};
f.querySelectorAll('.so-js').forEach(e=>e.hidden=false);volta();pinta();
}
