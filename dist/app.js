const QADA=0.5,QSEL='#scene';
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),seg=(p,a,b)=>cl((p-a)/(b-a)),ease=t=>t*t*(3-2*t),mix=(a,b,t)=>a+(b-a)*t;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const scenes=[];let running=false;
// kind 'pin': progress through a sticky section. kind 'pass': from entering the bottom of the screen to leaving the top.
// With reduced motion, a pinned scene jumps between its stops instead of moving.
function scene(sel,fn,{kind='pin',stops}={}){$$(sel).forEach(el=>scenes.push({el,fn,kind,stops,p:null}))}
function goal(s){const r=s.el.getBoundingClientRect(),v=innerHeight;let p=s.kind==='pin'?cl(-r.top/Math.max(1,r.height-v)):cl((v-r.top)/(v+r.height));
 if(still)p=s.stops?s.stops.reduce((a,b)=>Math.abs(b-p)<Math.abs(a-p)?b:a):1;return p}
function tick(){let more=false;for(const s of scenes){const g=goal(s);let p=s.p===null||still?g:s.p+(g-s.p)*.16;if(Math.abs(g-p)<.0004)p=g;else more=true;if(p!==s.p||s.dirty){s.p=p;s.dirty=false;s.fn(p,s.el)}}
 if(more)requestAnimationFrame(tick);else running=false}
function wake(){if(!running){running=true;requestAnimationFrame(tick)}}
addEventListener('scroll',wake,{passive:true});addEventListener('resize',()=>{scenes.forEach(s=>s.dirty=true);wake()});addEventListener('load',wake);
// The Qada Tracker link lands at the right moment inside the pinned opening scene.
const toQada=behavior=>{const t=$(QSEL);scrollTo({top:t.offsetTop+QADA*(t.offsetHeight-innerHeight),behavior})};
$$('a[href="#qada"]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();toQada('auto')}));
// Arriving from another page (the résumé links to qada-tracker.html) lands there too, unless the browser is restoring a scroll position.
const nav=performance.getEntriesByType('navigation')[0];
if(location.hash==='#qada'&&(!nav||nav.type==='navigate'))addEventListener('load',()=>requestAnimationFrame(()=>toQada('instant')));

// Light or dark. The script in the page head applies the saved choice, or the device setting, before first paint.
// Until the visitor uses the button, the page keeps following the device.
const root=document.documentElement,themeBtn=$('.theme'),device=matchMedia('(prefers-color-scheme: dark)');
const saved=()=>{try{return localStorage.getItem('theme')}catch{return null}};
function setTheme(t){root.dataset.theme=t;themeBtn.setAttribute('aria-pressed',t==='dark');$('meta[name=theme-color]').content=getComputedStyle(root).getPropertyValue('--bg').trim()}
themeBtn.addEventListener('click',()=>{const t=root.dataset.theme==='dark'?'light':'dark';setTheme(t);try{localStorage.setItem('theme',t)}catch{}});
device.addEventListener('change',e=>{if(!saved())setTheme(e.matches?'dark':'light')});
setTheme(root.dataset.theme);

const iso=$('.iso'),pls=$$('.pl').reverse(),lead=$('.lead'),keys=$$('.keys li'),intro=$('.intro'),h1=$('h1');
const show=(e,o)=>{e.style.opacity=o;e.style.visibility=o?'visible':'hidden'};
scene('#top',p=>{
 const W=innerWidth,H=innerHeight,m=W<821,open=ease(seg(p,.05,.6)),mv=ease(seg(p,.03,.42)),w=iso.offsetWidth;
 iso.style.transform='translate('+W*(m?.5:mix(.72,.4,mv))+'px,'+H*(m?mix(.5,.36,mv):mix(.61,.56,mv))+'px) scale('+mix(m?1:1.12,m?.92:.88,mv)+') rotateX('+mix(50,57,mv)+'deg) rotateZ('+mix(-28,-42,mv)+'deg)';
 const gap=w*mix(.05,m?.25:.33,open);pls.forEach((e,i)=>e.style.transform='translateZ('+(2-i)*gap+'px)');
 show(intro,1-seg(p,.07,.16));h1.style.transform='scale('+mix(1,m?.5:.34,ease(seg(p,.05,.34)))+')';
 let s='';keys.forEach((k,i)=>{const o=seg(p,.34+i*.08,.41+i*.08);show(k,o);if(!m&&o>0){const a=$('.a',pls[i]).getBoundingClientRect(),b=k.getBoundingClientRect(),st=lead.getBoundingClientRect(),x=a.left-st.left,y=a.top-st.top,X=b.left-st.left,Y=b.top-st.top+.5;s+='<circle cx="'+x+'" cy="'+y+'" r="4"/><path pathLength="1" stroke-dasharray="1" stroke-dashoffset="'+(1-o)+'" d="M'+x+' '+y+'L'+(X-36)+' '+Y+'H'+X+'"/>'}});lead.innerHTML=s;
},{stops:[0,1]});
const stops={flow:[12,112,212,312]};
scene('.pj',(p,el)=>{const t=still?1:seg(p,.12,.62),a=$('.art',el),k=a.dataset.art;el.style.setProperty('--d',still?1:ease(seg(p,.02,.3)));
 if(k==='flow'){const q=t*3,i=Math.min(2,Math.floor(q)),f=ease(cl((q-i-.25)/.5));$('.go',a).setAttribute('x',mix(stops.flow[i],stops.flow[i+1],f));$('.go',a).setAttribute('y',mix([170,118,66][i],[118,66,14][i],f))}
 if(k==='apps'){$('.draw',a).style.setProperty('--o',1-seg(t,.1,.7));$$('.on',a).forEach(e=>e.style.opacity=seg(t,.7,.9))}
 if(k==='rel')$$('.draw',a).forEach((e,i)=>e.style.setProperty('--o',1-seg(t,i*.15,.7+i*.15)))},{kind:'pass'});
const zoom=$('.zoom'),phn=$('.zoom .phone'),ring=$('.ring'),arcs=$$('.arc'),mids=$$('.mid>div'),caps=$$('.cap'),scrs=$$('.scr');
const mc=[.08,.12,.16,.2,.24,.3],cc=[.66,.78,.9];
scene('#scene',p=>{
 const W=innerWidth,H=innerHeight,m=W<821,w=phn.offsetWidth,pad=w*.022,iw=w-2*pad,k=iw/780;
 ring.style.width=iw+'px';ring.style.height=iw*1688/780+'px';ring.style.left=ring.style.top=pad+'px';
 const rx=pad+680*k,ry=pad+84*k,S=Math.min(W*.42,H*.36)/(51.6*k),t=ease(seg(p,.31,.48)),s=Math.exp(mix(Math.log(S),0,t)),q=(1-(s-1)/(S-1));
 const fx=(m?W/2-w/2:W*.94-w-W*.08)+rx,fy=(m?Math.max(H-w*1.95,372):H*.54-w*1.05)+ry;
 zoom.style.transform='translate('+(mix(W/2,fx,q)-rx*s)+'px,'+(mix(H*.54,fy,q)-ry*s)+'px) scale('+s+')';
 phn.style.opacity=ease(seg(p,.36,.44));ring.style.opacity=1-seg(p,.475,.49);
 arcs.forEach((a,i)=>a.setAttribute('stroke-dasharray',58*seg(p,.075+i*.04,.105+i*.04)+' 999'));
 mids.forEach((e,i)=>show(e,still?+(p>=(i?mc[i-1]:-1)&&p<mc[i]):Math.min(i?seg(p,mc[i-1],mc[i-1]+.008):1,1-seg(p,mc[i]-.008,mc[i]))));
 const lim=[.47,...cc,2];caps.forEach((e,i)=>show(e,still?+(p>=lim[i]&&p<lim[i+1]):Math.min(seg(p,lim[i],lim[i]+.014),1-seg(p,lim[i+1]-.014,lim[i+1]))));
 scrs.forEach((e,i)=>{if(i)e.style.clipPath='inset('+(1-ease(seg(p,cc[i-1]-.022,cc[i-1]+.022)))*100+'% 0 0 0 round '+w*.095+'px)'});
},{stops:[0,.1,.14,.18,.22,.27,.55,.72,.84,1]});
scene('.g',(p,el)=>$('.bar',el).style.transform='scaleX('+ease(seg(p,.04,.4))+')',{kind:'pass'});
wake()
