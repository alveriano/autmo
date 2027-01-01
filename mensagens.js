// Mensagens de cobrança: troca os campos no texto. Nada sai do navegador.
{
const casa=document.querySelector('#mensagens'),c=n=>casa.querySelector(`[name=${n}]`);
const valor=t=>{t=t.trim().replace(/^R\$\s*/i,'');if(!t)return'';const n=Number(t.includes(',')?t.replace(/\./g,'').replace(',','.'):t.replace(/\.(?=\d{3}(\D|$))/g,''));return isFinite(n)&&n>0?n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'}).replace(/\s/g,' '):t};
const dia=t=>t?t.split('-').reverse().slice(0,2).join('/'):'';
const dados=()=>({nome:c('nome').value.trim(),negocio:c('negocio').value.trim(),de:c('ramo').value,valor:valor(c('valor').value),dia:dia(c('dia').value),pix:c('pix').value.trim()});
const blocos=[...casa.querySelectorAll('.msg')].map(li=>({li,p:li.querySelector('.texto'),molde:li.querySelector('.texto').textContent}));
const aviso=casa.querySelector('.aviso');
function pinta(){const d=dados();
  blocos.forEach(b=>{b.p.replaceChildren(...b.molde.split(/(\[[^\]]+\])/).map(x=>{
    const k={'[nome]':'nome','[seu negócio]':'negocio','[valor]':'valor','[dia]':'dia','[chave Pix]':'pix'}[x];
    if(k&&d[k])return d[k];if(x[0]==='['){const m=document.createElement('mark');m.textContent=x;return m}return x}));
    b.p.normalize();
    if(d.de)trocaRamo(b.p,d.de);
    b.li.querySelector('.abre-zap').href='https://wa.me/?text='+encodeURIComponent(b.p.textContent)})}
function trocaRamo(p,de){const w=document.createTreeWalker(p,4);let n;while(n=w.nextNode())if(n.data.includes('mensalidade')){n.data=n.data.replace('mensalidade','mensalidade '+de);return}}
async function copia(t){try{await navigator.clipboard.writeText(t);return true}catch{const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';document.body.append(a);a.select();const ok=document.execCommand('copy');a.remove();return ok}}
blocos.forEach(b=>{const bt=b.li.querySelector('.copia');bt.hidden=false;bt.onclick=async()=>{const falta=b.p.querySelectorAll('mark').length,ok=await copia(b.p.textContent);
  bt.textContent=ok?'Copiada':'Não copiou';aviso.textContent=ok?(falta?'Mensagem copiada. Troque as partes entre colchetes antes de enviar.':'Mensagem copiada.'):'Não deu para copiar. Selecione o texto e copie.';
  clearTimeout(bt.t);bt.t=setTimeout(()=>{bt.textContent='Copiar';aviso.textContent=''},3500)}});
casa.querySelector('form').hidden=false;
casa.querySelector('form').addEventListener('input',pinta);casa.querySelector('form').addEventListener('submit',e=>e.preventDefault());
pinta();
}
