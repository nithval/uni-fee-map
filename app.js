/* University fee map: lat/lon satellite tiles on a canvas, pan and pinch, one card per place. No network calls, no storage. */
(()=>{
const $=i=>document.getElementById(i),cv=$('map'),c=cv.getContext('2d'),U=window.UNIS,KX=Math.cos(51*Math.PI/180);
const LABEL={c:'Charges some new non-EU students',u:'Unclear',n:'No fee found'},COL={c:'#e5322d',u:'#8b929e',n:'#dfe6f2'};
const order=U.map((_,i)=>i).sort((a,b)=>'nuc'.indexOf(U[a].s)-'nuc'.indexOf(U[b].s));   // red drawn last, on top
const load=u=>{const i=new Image();i.onload=draw;i.src=u;return i};
let W,H,dpr,view={x:10.4,y:51.1,k:60},sel=null,st='';   // x = lon, y = lat at the centre of the free area, k = screen px per degree of latitude
const wide=load('tiles/wide.jpg'),region=load('tiles/region.jpg'),germany=load('tiles/germany.webp');
const top0=()=>Math.min(170,H*.24),bot0=()=>Math.min(64,H*.11);
const cy=()=>sel!==null?Math.max(96,(H-$('card').offsetHeight)/2+20):(top0()+H-bot0())/2;
const sx=lo=>W/2+(lo-view.x)*KX*view.k,sy=la=>cy()-(la-view.y)*view.k;
const fit=(w,s,e,n)=>{view={x:(w+e)/2,y:(s+n)/2,k:Math.min((W-24)/((e-w)*KX),(H-top0()-bot0()-16)/(n-s))};limit()};
const home=()=>{if(!st)return fit(5.8,47.2,15.1,55.1);const p=window.STATES[st].flat(),X=p.map(q=>q[0]),Y=p.map(q=>q[1]);fit(Math.min(...X),Math.min(...Y),Math.max(...X),Math.max(...Y))};
const limit=()=>{view.k=Math.max(18,Math.min(6000,view.k));view.x=Math.max(2,Math.min(19,view.x));view.y=Math.max(44,Math.min(58,view.y))};
function tile(im,w,s,e,n){if(!im.complete||!im.naturalWidth)return;const X=sx(w),Y=sy(n);c.drawImage(im,X,Y,sx(e)-X,sy(s)-Y)}
function path(rings){for(const r of rings){for(let i=0;i<r.length;i++){const x=sx(r[i][0]),y=sy(r[i][1]);i?c.lineTo(x,y):c.moveTo(x,y)}c.closePath()}}
const shown_=u=>!st||u.st===st;
const rad=()=>Math.max(4.5,Math.min(9,view.k/14));
let raf=0;function draw(){if(!raf)raf=requestAnimationFrame(paint)}
function paint(){raf=0;c.setTransform(dpr,0,0,dpr,0,0);c.fillStyle='#0b2244';c.fillRect(0,0,W,H);
 tile(wide,-24,28,48,72);tile(region,0,43,22,59);tile(germany,5.2,47,15.6,55.3);c.lineJoin='round';
 const de=window.BORDERS.find(b=>b[0]===276)[1];
 c.save();c.beginPath();c.rect(-10,-10,W+20,H+20);path(de);c.fillStyle='rgba(3,12,34,.34)';c.fill('evenodd');c.restore();
 for(const[id,rs]of window.BORDERS){if(id===276)continue;c.beginPath();path(rs);c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=1;c.stroke()}
 for(const[n,rs]of Object.entries(window.STATES)){c.beginPath();path(rs);if(n===st){c.fillStyle='rgba(255,246,205,.16)';c.fill()}c.strokeStyle=n===st?'#ffe27a':'rgba(255,255,255,.4)';c.lineWidth=n===st?2:.8;c.stroke()}
 c.save();c.beginPath();path(de);c.shadowColor='#ffd628';c.shadowBlur=12;c.strokeStyle='#ffe27a';c.lineWidth=2.4;c.stroke();c.restore();
 const r=rad();
 for(const i of order){const u=U[i];if(!shown_(u)||i===sel)continue;const x=sx(u.lo),y=sy(u.la);if(x<-20||y<-20||x>W+20||y>H+20)continue;
  c.beginPath();c.arc(x,y,u.s==='c'?r:r*.85,0,7);c.fillStyle=COL[u.s];c.fill();c.lineWidth=1.4;c.strokeStyle=u.s==='n'?'#0b2244':'#fff';c.stroke()}
 c.textAlign='center';c.textBaseline='middle';
 if(view.k>700){c.font='700 12px IN,sans-serif';const used=[];for(const i of order.slice().reverse()){const u=U[i];if(!shown_(u)||i===sel)continue;const x=sx(u.lo),y=sy(u.la)-17;
   if(used.some(q=>Math.abs(q[0]-x)<130&&Math.abs(q[1]-y)<16))continue;used.push([x,y]);c.shadowColor='#000';c.shadowBlur=5;c.fillStyle='#fff';c.fillText(short(u),x,y);c.shadowBlur=0}}
 if(sel!==null){const u=U[sel],x=sx(u.lo),y=sy(u.la);
  c.beginPath();c.arc(x,y,19,0,7);c.fillStyle='rgba(255,216,61,.6)';c.fill();c.beginPath();c.arc(x,y,10,0,7);c.fillStyle=COL[u.s];c.fill();c.lineWidth=2.5;c.strokeStyle='#fff';c.stroke();
  c.font='800 14px IN,sans-serif';const t=u.c,w=c.measureText(t).width+22,X=Math.max(w/2+6,Math.min(W-w/2-6,x));
  c.fillStyle='#fff';c.beginPath();c.roundRect(X-w/2,y-49,w,29,9);c.fill();c.fillStyle='#0d0d10';c.fillText(t,X,y-34)}}
const short=u=>{const s=u.n.replace('Hochschule für angewandte Wissenschaften','HAW').replace('Technische Universität','TU').replace('Technische Hochschule','TH').replace('Universität','Uni').replace('Hochschule','HS').split(/ – |,| \(/)[0];return s.length>26?s.slice(0,25)+'…':s};
const size=()=>{dpr=Math.min(3,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;draw()};

const el=(t,txt,cls)=>{const e=document.createElement(t);if(txt)e.textContent=txt;if(cls)e.className=cls;return e};
let prev=null;
const SHEETS=['card','list','info'],isOpen=()=>SHEETS.some(id=>!$(id).hidden);
/* hide = put the windows away; shown = one window is up, so the phone's back button closes it; close = the person closed it */
const hide=()=>{if(document.activeElement&&document.activeElement!==document.body)document.activeElement.blur();for(const id of SHEETS){$(id).hidden=true;$(id).style.transform='';$(id).style.display='none'}if(sel!==null){view.y-=(cy()-(top0()+H-bot0())/2)/view.k;sel=null}if(prev){view=prev;prev=null}document.body.classList.remove('card-open');draw()};
const shown=()=>{if(!(history.state&&history.state.sheet))history.pushState({sheet:1},'')};
const close=()=>{if(isOpen())hide()};
addEventListener('popstate',()=>{if(!(history.state&&history.state.sheet))hide()});
if(history.state&&history.state.sheet)history.replaceState(null,'');
const sheet=id=>{for(const o of SHEETS)if(o!==id){$(o).hidden=true;$(o).style.display='none'}$(id).hidden=false;$(id).style.display='';shown()};
function fees(b,ba,ma){const g=el('div',null,'fees');for(const[k,v]of[['Bachelor',ba],['Master',ma]]){const d=el('div');d.append(el('small',k+' / semester'),el('b',v));g.append(d)}b.append(g)}
function srcline(u){const p=el('p',null,'src');for(const[t,h]of u.links||[]){const a=el('a',t+' ↗');a.href=h;a.target='_blank';a.rel='noopener noreferrer';p.append(a)}p.append(document.createTextNode('Checked 1 Jan 2027.'));return p}
function open(i,move){const u=U[i],b=$('cardbody');b.textContent='';
 b.append(el('div',u.c+' · '+u.st,'where'),el('h2',u.n),el('span',LABEL[u.s],'status '+u.s));
 const note=t=>b.append(el('p',t));
 if(u.s==='c'){
  if(u.some!==undefined){const d=el('div','Only some programmes. ','some');d.append(document.createTextNode(u.some));b.append(d)}
  if(u.lists)for(const[h,ba,ma]of u.lists){b.append(el('div',h,'fh'));fees(b,ba,ma)}else{if(u.head)b.append(el('div',u.head,'fh'));fees(b,u.ba,u.ma)}
  b.append(srcline(u));
  for(const t of u.notes||[])note(t);
  const d=el('dl');for(const[k,v]of[['From',u.from],['Who pays',u.who],['Exempt, for example',u.ex.join('; ')]])if(v)d.append(el('dt',k),el('dd',v));b.append(d);
  b.append(el('p','Other exemptions exist and differ by university. Check the official page before you apply.','last'))}
 else if(u.s==='u'){for(const t of u.notes)note(t);if(!u.nc){note('Ask the uni before you apply.');b.append(srcline(u))}}
 else{note(u.w?'No fee found, but our source is weak. Ask the uni.':'No tuition fee found for new non-EU students. Check the official page before you apply.');
  for(const t of u.notes||[])note(t);note('The semester contribution is not counted here. Some special programmes can have their own fees.');b.append(srcline(u))}
 sel=i;sheet('card');document.body.classList.add('card-open');b.scrollTop=0;
 if(move){prev=prev||{...view};view.k=Math.max(view.k,240)}view.x=u.lo;view.y=u.la;limit();draw()}
const norm=x=>x.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const ALIAS={'Technische Universität München':'tum munich muenchen','Ludwig-Maximilians-Universität München':'lmu munich muenchen','Friedrich-Alexander-Universität Erlangen-Nürnberg':'fau'};
const text=u=>norm(u.n+' '+u.c+' '+(ALIAS[u.n]||'')+(u.c==='München'?' munich':u.c==='Köln'?' cologne':u.c==='Nürnberg'?' nuremberg':''));
function row(i){const u=U[i],b=el('button');b.type='button';b.dataset.i=i;b.append(el('i',null,u.s),document.createTextNode(u.n),el('small',u.c+' · '+LABEL[u.s]));b.onclick=()=>open(i,true);return b}
function list(q){const k=norm(q||'').trim(),box=$('items');box.textContent='';let last='';
 U.map((u,i)=>i).filter(i=>shown_(U[i])&&text(U[i]).includes(k)).sort((a,b)=>U[a].c.localeCompare(U[b].c,'de')||U[a].n.localeCompare(U[b].n,'de')).forEach(i=>{
  if(U[i].c!==last){last=U[i].c;box.append(el('h3',last))}box.append(row(i))});
 if(!box.children.length)box.append(el('p','Nothing found'+(st?' in '+st+'. Try “All states”.':'. Private, church-run, police and Bundeswehr institutions are not on this map.')))}
function several(ids){const box=$('items');box.textContent='';box.append(el('h3',ids.length+' places here'));for(const i of ids)box.append(row(i));sheet('list');$('q').value='';box.scrollTop=0}
$('find').onclick=()=>{hide();sheet('list');$('q').value='';list('');$('items').scrollTop=0};
$('q').oninput=e=>list(e.target.value);
for(const n of Object.keys(window.STATES).sort())$('state').append(new Option(n,n));
$('state').onchange=e=>{close();st=e.target.value;home();draw()};
$('about').onclick=()=>{hide();sheet('info')};
/* close as soon as the finger lifts, even if it slid a little; the click stays for mouse and keyboard */
document.querySelectorAll('.x,.back').forEach(b=>{b.onclick=close;b.addEventListener('touchend',e=>{const t=e.changedTouches[0],q=b.getBoundingClientRect(),g=24;
 if(t&&t.clientX>q.left-g&&t.clientX<q.right+g&&t.clientY>q.top-g&&t.clientY<q.bottom+g){if(e.cancelable)e.preventDefault();close()}},{passive:false})});
addEventListener('keydown',e=>{if(e.key==='Escape'&&isOpen())close()});
/* swipe a bottom window down to close it, when its text is scrolled to the top */
for(const id of['card','info']){const w=$(id),b=w.querySelector('.body');let y0=null,dy=0;
 w.addEventListener('touchstart',e=>{y0=e.touches.length===1&&b.scrollTop<=0&&!e.target.closest('button,a')?e.touches[0].clientY:null;dy=0},{passive:true});
 w.addEventListener('touchmove',e=>{if(y0===null)return;dy=e.touches[0].clientY-y0;if(dy<=8){w.style.transform='';if(dy<-6)y0=null;return}if(e.cancelable)e.preventDefault();w.style.transform='translateY('+dy+'px)'},{passive:false});
 const end=()=>{if(y0===null)return;y0=null;if(dy>70)close();else w.style.transform=''};
 w.addEventListener('touchend',end);w.addEventListener('touchcancel',()=>{y0=null;w.style.transform=''})}
document.querySelectorAll('#zoom button').forEach(b=>b.onclick=()=>{const z=+b.dataset.z;if(!z){if(isOpen())close();home()}else{view.k*=z;limit()}draw()});

/* pan, pinch, wheel, tap */
const pts=new Map();let moved=0,start=null;
const zoomAt=(x,y,f)=>{const lo=view.x+(x-W/2)/(KX*view.k),la=view.y-(y-cy())/view.k;view.k*=f;view.k=Math.max(18,Math.min(6000,view.k));view.x=lo-(x-W/2)/(KX*view.k);view.y=la+(y-cy())/view.k;limit();draw()};
cv.onpointerdown=e=>{try{cv.setPointerCapture(e.pointerId)}catch{}pts.set(e.pointerId,[e.clientX,e.clientY]);if(pts.size===1){moved=0;start=[e.clientX,e.clientY]}else moved=99};
cv.onpointermove=e=>{const p=pts.get(e.pointerId);if(!p)return;const q=[e.clientX,e.clientY];
 if(pts.size===1){view.x-=(q[0]-p[0])/(KX*view.k);view.y+=(q[1]-p[1])/view.k;limit()}
 else{const o=[...pts].find(([id])=>id!==e.pointerId)[1],d0=Math.hypot(p[0]-o[0],p[1]-o[1]),d1=Math.hypot(q[0]-o[0],q[1]-o[1]);if(d0>0)zoomAt((q[0]+o[0])/2,(q[1]+o[1])/2,d1/d0)}
 pts.set(e.pointerId,q);if(start)moved=Math.max(moved,Math.hypot(q[0]-start[0],q[1]-start[1]));draw()};
cv.onpointercancel=e=>pts.delete(e.pointerId);
cv.onpointerup=e=>{if(!pts.delete(e.pointerId)||pts.size||moved>8)return;tap(e.clientX,e.clientY)};
cv.onwheel=e=>{e.preventDefault();zoomAt(e.clientX,e.clientY,Math.exp(-e.deltaY*.0015))};
/* one dot under the finger opens it; several (same city, same spot) give a list to pick from, so none is ever unreachable */
/* the browser sends a click after the touch: without this it lands on whatever window the tap just opened */
let born=0;for(const id of SHEETS)$(id).addEventListener('click',e=>{if(performance.now()-born<450){e.preventDefault();e.stopPropagation()}},true);
function tap(x,y){born=performance.now();if(!$('info').hidden){close();return}
 const near=U.map((u,i)=>[shown_(u)?Math.hypot(sx(u.lo)-x,sy(u.la)-y):1e9,i]).filter(a=>a[0]<20).sort((a,b)=>a[0]-b[0]);
 if(!near.length){if(isOpen())close();return}
 if(near.length===1){open(near[0][1],false);return}
 if(near.length>8&&view.k<1500){close();view.x+=(x-W/2)/(KX*view.k);view.y-=(y-cy())/view.k;view.k*=3;limit();draw();return}
 close();several(near.map(a=>a[1]))}
addEventListener('resize',size);
size();home();draw();
window.MAP={view:(x,y,k)=>{view={x,y,k};draw()},get:()=>({...view,cy:cy()}),pos:n=>{const u=U.find(u=>u.n===n);return[sx(u.lo),sy(u.la)]},open:n=>open(U.findIndex(u=>u.n===n),true),close};
})();
