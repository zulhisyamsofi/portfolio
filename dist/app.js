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
// Links to a showcase land at the right moment inside its pinned scene.
const spots={'#qada':['#scene',.5],'#budget':['#money',.62],'#release':['#ship',.68]};
const toSpot=(hash,behavior)=>{const [sel,at]=spots[hash],t=$(sel);scrollTo({top:t.offsetTop+at*(t.offsetHeight-innerHeight),behavior})};
for(const hash in spots)$$('a[href="'+hash+'"]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();toSpot(hash,'auto')}));
// Arriving from another page (the résumé links to qada-tracker.html) lands there too, unless the browser is restoring a scroll position.
const nav=performance.getEntriesByType('navigation')[0];
if(Object.hasOwn(spots,location.hash)&&(!nav||nav.type==='navigate'))addEventListener('load',()=>requestAnimationFrame(()=>toSpot(location.hash,'instant')));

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
},{kind:'pass'});
const qada=$('#scene'),zoom=$('.zoom',qada),phn=$('.phone',qada),ring=$('.ring'),tracks=$$('.track',ring),arcs=$$('.arc'),dones=$$('.done',ring),mids=$$('.mid>div',qada),caps=$$('.cap',qada),scrs=$$('.scr',qada);
const mc=[.08,.12,.16,.2,.24,.3],cc=[.66,.78,.9];
// Five prayers as one ring, which opens at the top and straightens into the column of Done buttons on the Today screen.
// Units are pixels of that screen: the middle button is centred on (520,788), and each one is 130 by 176, 232 below the last.
const DX=520,DY=788,GAP=232,RAD=5*GAP/(2*Math.PI);
// Outline of prayer i, filled from its start by f, with the ring opened by u.
function strip(i,f,u){
 const len=mix(187,176,u)*f,half=mix(54,130,u)/2,r=Math.min(28*u,len/2),from=(i-2)*GAP-mix(187,176,u)/2,bend=(1-u)/RAD,head=mix(Math.PI,Math.PI/2,u),pts=[];
 const put=(s,v)=>{const a=head+bend*s/2,h=bend*s/2,c=s*(Math.abs(h)<1e-6?1:Math.sin(h)/h),t=head+bend*s;pts.push((DX+c*Math.cos(a)-v*Math.sin(t)).toFixed(1)+' '+(DY+RAD*(1-u)+c*Math.sin(a)+v*Math.cos(t)).toFixed(1))};
 const corner=(s,v,a)=>{for(let j=0;j<=6;j++){const b=a+j*Math.PI/12;put(s+r*Math.cos(b),v+r*Math.sin(b))}},side=(a,b,v)=>{for(let j=1;j<12;j++)put(mix(a,b,j/12),v)};
 const a=from+r,b=from+len-r,w=half-r;
 corner(b,w,0);side(b,a,half);corner(a,w,Math.PI/2);corner(a,-w,Math.PI);side(a,b,-half);corner(b,-w,Math.PI*1.5);
 return 'M'+pts.join('L')+'Z'}
scene('#scene',p=>{
 const W=innerWidth,H=innerHeight,m=W<821,w=phn.offsetWidth,pad=w*.022,iw=w-2*pad,k=iw/780;
 ring.style.width=iw+'px';ring.style.height=iw*1688/780+'px';ring.style.left=ring.style.top=pad+'px';
 const rx=pad+DX*k,ry=pad+DY*k,S=Math.min(W*.42,H*.36)/(RAD*k),t=ease(seg(p,.31,.48)),s=Math.exp(mix(Math.log(S),0,t)),q=(1-(s-1)/(S-1));
 const fx=(m?W/2-w/2:W*.94-w-W*.08)+rx,fy=(m?Math.max(H-w*1.95,372):H*.54-w*1.05)+ry;
 zoom.style.transform='translate('+(mix(W/2,fx,q)-rx*s)+'px,'+(mix(H*.54,fy,q)-ry*s)+'px) scale('+s+')';
 phn.style.opacity=ease(seg(p,.4,.445));ring.style.opacity=1-seg(p,.475,.49);
 const u=ease(seg(p,.31,.435));
 tracks.forEach((e,i)=>e.setAttribute('d',strip(i,1,u)));
 arcs.forEach((e,i)=>{const f=seg(p,.075+i*.04,.105+i*.04);e.setAttribute('d',f?strip(i,f,u):'')});
 dones.forEach(e=>e.style.opacity=seg(p,.44,.465));
 mids.forEach((e,i)=>show(e,still?+(p>=(i?mc[i-1]:-1)&&p<mc[i]):Math.min(i?seg(p,mc[i-1],mc[i-1]+.008):1,1-seg(p,mc[i]-.008,mc[i]))));
 const lim=[.47,...cc,2];caps.forEach((e,i)=>show(e,still?+(p>=lim[i]&&p<lim[i+1]):Math.min(seg(p,lim[i],lim[i]+.014),1-seg(p,lim[i+1]-.014,lim[i+1]))));
 scrs.forEach((e,i)=>{if(i)e.style.clipPath='inset('+(1-ease(seg(p,cc[i-1]-.022,cc[i-1]+.022)))*100+'% 0 0 0 round '+w*.095+'px)'});
},{stops:[0,.1,.14,.18,.22,.27,.55,.72,.84,1]});
// Shared by the later showcases. between() shows one item at a time, and wipe() reveals each screen over the last.
const between=(els,cuts,p,f)=>els.forEach((e,i)=>show(e,still?+(p>=cuts[i]&&p<cuts[i+1]):Math.min(cuts[i]>0?seg(p,cuts[i],cuts[i]+f):1,1-seg(p,cuts[i+1]-f,cuts[i+1]))));
const wipe=(els,cuts,p,r)=>els.forEach((e,i)=>{if(i)e.style.clipPath='inset('+(1-ease(seg(p,cuts[i-1]-.025,cuts[i-1]+.025)))*100+'% 0 0 0 round '+r+'px)'});
// Places el so that the point (x,y) of its drawing sits at (X,Y) on screen, with k pixels a unit, at scale s.
const aim=(el,x,y,X,Y,k,s,pad=0)=>el.style.transform='translate('+(X-(pad+x*k)*s)+'px,'+(Y-(pad+y*k)*s)+'px) scale('+s+')';
// Budget Tracker: a spend is typed, the budget answers, then both bubbles shrink into the Chat screen.
const cash=$('#money'),cashZoom=$('.zoom',cash),cashPhone=$('.phone',cash),say=$('.say'),typed=$$('.t',say),caret=$('.caret'),reply=$('.theirs',say),cashMids=$$('.mid>div',cash),cashCaps=$$('.cap',cash),cashScrs=$$('.scr',cash);
const ends=[239,...typed.map(e=>{const b=e.getBBox();return b.x+b.width+1.4})];
scene('#money',p=>{
 const W=innerWidth,H=innerHeight,m=W<821,w=cashPhone.offsetWidth,pad=w*.022,k=(w-2*pad)/390;
 Object.assign(say.style,{width:390*k+'px',height:844*k+'px',left:pad+'px',top:pad+'px'});
 const back=ease(seg(p,.24,.34)),t=ease(seg(p,.42,.56));
 const near=Math.min(W*(m?.86:.6)/150,H*.42/66)/k,both=Math.min(W*(m?.9:.72)/354,H*.5/142)/k;
 const left=m?W/2-w/2:W*.09,top=m?Math.max(H-w*1.95,384):H*.54-w*1.05;
 const x=mix(297,195,back),y=mix(572,610,back),s=Math.exp(mix(mix(Math.log(near),Math.log(both),back),0,t));
 aim(cashZoom,x,y,mix(W/2,left+pad+x*k,t),mix(H*.66,top+pad+y*k,t),k,s,pad);
 const n=Math.floor(seg(p,.07,.2)*typed.length+.001);typed.forEach((e,i)=>e.style.opacity=+(i<n));
 caret.setAttribute('x',ends[n]);caret.setAttribute('y',n>5?563:553);caret.style.opacity=+(p<.21);
 $('.sub',say).style.opacity=seg(p,.2,.23);
 const a=ease(seg(p,.31,.38));reply.style.opacity=a;reply.style.transform='translateY('+(1-a)*26+'px)';
 cashPhone.style.opacity=ease(seg(p,.47,.55));say.style.opacity=1-seg(p,.565,.58);
 between(cashMids,[0,.075,.3,.43],p,.01);between(cashCaps,[.55,.69,.8,.9,2],p,.014);wipe(cashScrs,[.69,.8,.9],p,w*.095);
},{stops:[0,.235,.4,.62,.75,.85,1]});
// Release automation: a change moves through five steps, which then shrink into the app's own step list.
const ship=$('#ship'),shipZoom=$('.zoom',ship),win=$('.win'),steps=$('.steps'),shipMids=$$('.mid>div',ship),shipCaps=$$('.cap',ship),shipScrs=$$('.scr',ship);
const runs=$$('.run',steps),ticks=$$('.tick',steps),rings=$$('.stop',steps),fulls=$$('.full',steps),names=$$('text',steps);
scene('#ship',p=>{
 const W=innerWidth,H=innerHeight,m=W<821,w=win.offsetWidth,k=w/1120,t=ease(seg(p,.5,.62)),far=(m?.84:.8)*W/((m?670:723)*k);
 const left=m?W*.05-240*k:W*.96-w,top=m?Math.max(H-w*.66,390):H*.54-w*.321,x=m?594:620;
 aim(shipZoom,x,107,mix(W/2,left+x*k,t),mix(H*.33,top+107*k,t),k,Math.exp(mix(Math.log(far),0,t)));
 // Step i is current from at(i) to at(i+1).
 const at=i=>.08+i*.08;
 fulls.forEach((e,i)=>e.style.opacity=i<4?Math.min(seg(p,at(i),at(i)+.01),1-seg(p,at(i+1)-.03,at(i+1)-.02)):seg(p,at(4),at(4)+.01));
 rings.forEach((e,i)=>e.style.opacity=1-seg(p,at(i),at(i)+.01));
 ticks.forEach((e,i)=>{const q=seg(p,at(i+1)-.03,at(i+1)-.01);e.style.setProperty('--o',1-q);e.style.opacity=+(q>0)});
 runs.forEach((e,i)=>e.style.setProperty('--o',1-seg(p,at(i+1)-.035,at(i+1))));
 names.forEach((e,i)=>e.style.opacity=mix(.55,1,Math.min(seg(p,at(i),at(i)+.01),i<4?1-seg(p,at(i+1)-.01,at(i+1)):1)));
 win.style.opacity=ease(seg(p,.56,.62));steps.style.opacity=1-seg(p,.6,.63);
 between(shipMids,[0,...[0,1,2,3,4].map(at),.52],p,.008);between(shipCaps,[.62,.77,.89,2],p,.014);wipe(shipScrs,[.77,.89],p,10);
},{stops:[0,.1,.18,.26,.34,.45,.7,.83,1]});
scene('.g',(p,el)=>$('.bar',el).style.transform='scaleX('+ease(seg(p,.04,.4))+')',{kind:'pass'});
wake()
