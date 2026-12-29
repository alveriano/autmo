// Portal: a logo em 3D. As tarefas chegam soltas por trás e saem em fila pela frente.
{
const cv=document.getElementById('portal'),gl=cv.getContext('webgl',{antialias:true,alpha:false,powerPreference:'high-performance'});
if(!gl)document.documentElement.classList.add('sem3d');else{
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
const K=1/42,CH=-58*K,P=a=>a.map(([x,y])=>[(x-100)*K,(100-y)*K]);
const E=P([[92,42],[116,42],[74,158],[40,158]]),D=P([[121,56],[160,158],[126,158],[104,100]]),F=.42;
function bloco(q,id){const v=[],p=(a,z,n)=>v.push(a[0],a[1],z,...n,id);
  const t=(a,b,c,za,zb,zc,n)=>{p(a,za,n);p(b,zb,n);p(c,zc,n)};
  for(const[z,n]of[[F,[0,0,1]],[-F,[0,0,-1]]]){t(q[0],q[1],q[2],z,z,z,n);t(q[0],q[2],q[3],z,z,z,n)}
  for(let i=0;i<4;i++){const a=q[i],b=q[(i+1)%4],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy),n=[-dy/l,dx/l,0];t(a,b,b,F,F,-F,n);t(a,b,a,F,-F,-F,n)}
  return v}
const malha=new Float32Array([...bloco(E,0),...bloco(D,1)]);
const prog=(v,f)=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(o));gl.attachShader(p,o)}gl.linkProgram(p);
  const u={};for(let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i++){const n=gl.getActiveUniform(p,i).name;u[n]=gl.getUniformLocation(p,n)}return{p,u,a:n=>gl.getAttribLocation(p,n)}};
const H='precision highp float;';
const solido=prog(H+`attribute vec3 p,n;attribute float id;uniform mat4 m;uniform float s,esp;varying vec3 w,N;
void main(){vec3 q=p;q.xy+=(id<.5?vec2(1.35,3.):vec2(1.2,-3.))*s;N=n;w=q;if(esp>.5)q.y=2.*${CH.toFixed(4)}-q.y;gl_Position=m*vec4(q,1.);}`,
H+`varying vec3 w,N;uniform float esp,luz;uniform vec3 olho;
void main(){vec3 l=vec3(0.,-.5,-1.1)-w;float d=length(l);float g=max(dot(N,l/d),0.)*2.6/(1.+d*d*.9);
float frente=step(.5,N.z);float c=.035+g*luz;c+=frente*(.80+.17*smoothstep(-1.4,1.4,w.y));
vec3 k=normalize(vec3(-.6,.7,.5));c+=(1.-frente)*max(dot(N,k),0.)*.2;
if(esp>.5)c*=.34*smoothstep(1.5,-1.38,w.y);gl_FragColor=vec4(vec3(min(c,1.)),1.);}`);
const chao=prog(H+`attribute vec2 p;uniform mat4 m;varying vec3 w;void main(){w=vec3(p.x*14.,${CH.toFixed(4)},p.y*14.);gl_Position=m*vec4(w,1.);}`,
H+`varying vec3 w;uniform float luz;
void main(){vec3 L=vec3(.05,1.5,-3.4);vec3 d=w-L;float k=(0.-L.z)/d.z;vec2 q=(L+d*k).xy;
float s=.03+max(w.z,0.)*.035;
float e=q.x-mix(.381,-.619,clamp((1.381-q.y)/2.762,0.,1.));
float r1=mix(.5,.095,clamp((1.048-q.y)/1.048,0.,1.));float r2=mix(.095,.619,clamp(-q.y/1.381,0.,1.));float r=(q.y>0.?r1:r2)-q.x;
float ab=smoothstep(-s,s,e)*smoothstep(-s,s,r)*smoothstep(1.2,.9,q.y);
float f=w.z>0.?ab*exp(-w.z*.3)*.75:0.;
float h=length(w.xz-vec2(0.,-1.));f+=.17*exp(-h*h*.16);
gl_FragColor=vec4(vec3(f*luz),.8);}`);
const fio=prog(H+`attribute vec4 p;uniform mat4 m;varying float a;void main(){a=p.w;gl_Position=m*vec4(p.xyz,1.);}`,H+`varying float a;void main(){gl_FragColor=vec4(vec3(a),a);}`);
const buf=d=>{const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,d,gl.STATIC_DRAW);return b};
const bm=buf(malha),bc=buf(new Float32Array([-1,-1,1,-1,-1,1,1,1])),bf=gl.createBuffer();
const N=innerWidth<700?380:720,FA=9;let sem=11;const rnd=()=>(sem=(sem*16807)%2147483647)/2147483647;
const T=Array.from({length:N},(_,i)=>({f:i%FA,o:Math.floor(i/FA)/Math.ceil(N/FA)+(i%FA%2)*.5/Math.ceil(N/FA),x:(rnd()-.5)*13,y:rnd()*4.4-1,a:rnd()*6.3,b:rnd()*6.3}));
const linhas=new Float32Array(N*8),sm=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
function pos(q,t,k,seg){const z=-10+17*t,c=sm(-9,-.6,z),fx=(q.f-(FA-1)/2);
  const lx=fx*(.085+Math.max(0,z)*.055),bag=1-c;
  k[0]=(q.x+Math.sin(seg*.5+q.a+z*.7)*.9)*bag+lx*c;k[1]=(q.y+Math.cos(seg*.6+q.b+z*.9)*.6)*bag+(CH+.035)*c;k[2]=z;
  k[3]=sm(0,.12,t)*(1-sm(.8,1,t))*(.32+.68*c)}
const mul=(a,b)=>{const o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o};
function camera(e,al,asp,dx,dy,fov){const n=v=>{const l=Math.hypot(...v);return v.map(x=>x/l)},x=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],d=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
  const z=n(e.map((v,i)=>v-al[i])),X=n(x([0,1,0],z)),Y=x(z,X),f=1/Math.tan(fov/2);
  return mul(new Float32Array([f/asp,0,0,0,0,f,0,0,-dx,-dy,-1.004,-1,0,0,-.2004,0]),new Float32Array([X[0],Y[0],z[0],0,X[1],Y[1],z[1],0,X[2],Y[2],z[2],0,-d(X,e),-d(Y,e),-d(z,e),1]))}
let W=0,A=0,mx=0,my=0,ax=0,ay=0;
function medir(){const d=Math.min(devicePixelRatio||1,2),w=cv.clientWidth,h=cv.clientHeight;if(!w)return;W=w;A=h;cv.width=w*d;cv.height=h*d;gl.viewport(0,0,cv.width,cv.height);if(calmo)quadro(6)}
if(!calmo&&matchMedia('(hover:hover)').matches)addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5},{passive:true});
const ligar=(pr,n,t,st,of)=>{const l=pr.a(n);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,t,gl.FLOAT,false,st,of)};
const k1=[0,0,0,0],k2=[0,0,0,0];
function quadro(seg){
  ax+=(mx-ax)*.05;ay+=(my-ay)*.05;
  const larg=W>900,i=Math.min(1,seg/1.1),s=Math.pow(1-i,3),luz=sm(.7,1.5,seg)*(.96+.04*Math.sin(seg*1.7));
  const ola=[-2.9-ax*2.2+(calmo?0:Math.sin(seg*.22)*.25),.75+ay*.9,larg?7:10.6];
  const m=camera(ola,[0,0,0],W/A,larg?.44:.06,larg?.10:.42,.72);
  gl.clearColor(0,0,0,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.disable(gl.BLEND);
  const casa=esp=>{gl.useProgram(solido.p);gl.bindBuffer(gl.ARRAY_BUFFER,bm);ligar(solido,'p',3,28,0);ligar(solido,'n',3,28,12);ligar(solido,'id',1,28,24);
    gl.uniformMatrix4fv(solido.u.m,false,m);gl.uniform1f(solido.u.s,s);gl.uniform1f(solido.u.esp,esp);gl.uniform1f(solido.u.luz,luz);gl.drawArrays(gl.TRIANGLES,0,malha.length/7)};
  casa(1);gl.clear(gl.DEPTH_BUFFER_BIT);
  gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.useProgram(chao.p);gl.bindBuffer(gl.ARRAY_BUFFER,bc);ligar(chao,'p',2,8,0);gl.uniformMatrix4fv(chao.u.m,false,m);gl.uniform1f(chao.u.luz,luz);gl.depthMask(false);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);gl.depthMask(true);
  gl.disable(gl.BLEND);casa(0);
  const v=seg*.045,al=sm(.5,1.6,seg);
  T.forEach((q,n)=>{const t=(q.o+v)%1;pos(q,t,k1,seg);pos(q,Math.max(0,t-.011),k2,seg);linhas.set([k1[0],k1[1],k1[2],k1[3]*al,k2[0],k2[1],k2[2],k2[3]*al*.1],n*8)});
  gl.enable(gl.BLEND);gl.depthMask(false);gl.useProgram(fio.p);gl.bindBuffer(gl.ARRAY_BUFFER,bf);gl.bufferData(gl.ARRAY_BUFFER,linhas,gl.DYNAMIC_DRAW);ligar(fio,'p',4,16,0);gl.uniformMatrix4fv(fio.u.m,false,m);gl.drawArrays(gl.LINES,0,N*2);gl.depthMask(true);
}
let t0=0,parado=0,rodando=false;
const passo=t=>{if(!rodando)return;if(!t0)t0=t;quadro((t-t0)/1000);requestAnimationFrame(passo)};
new ResizeObserver(medir).observe(cv);medir();
if(!calmo){new IntersectionObserver(([e])=>{const v=e.isIntersecting;if(v&&!rodando){if(parado)t0+=performance.now()-parado;rodando=true;requestAnimationFrame(passo)}else if(!v&&rodando){rodando=false;parado=performance.now()}}).observe(cv)}
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();rodando=false;document.documentElement.classList.add('sem3d')});
}}
