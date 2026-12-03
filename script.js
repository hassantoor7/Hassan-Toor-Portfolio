const PROJECTS=[["Tickblaze", "Trading Tech · WordPress", "https://tickblaze.com/"], ["PropShopTrader", "Trading Platform · WordPress", "https://propshoptrader.com/"], ["Hat Creek Training", "Training · WordPress", "https://www.hatcreektraining.com/"], ["MI Furniture", "Furniture · WordPress", "https://mi-furniture.co.uk/"], ["Hygrove Contracting", "Construction · GHL", "https://hygrovecontracting.com/"], ["Crescent Park Plumbing", "Home Services · GHL", "https://www.crescentparkplumbing.com/home"], ["Rutland Plumbing", "Plumbing · GHL", "https://rutlandplumbing.ca/home"], ["Gennari Partners", "Coaching · GHL", "https://gennaripartners.com/home"], ["Elevated Roofing", "Roofing · GHL", "https://elevatedroofingsolutions.ca/home"], ["School of Threaded Arts", "Education Funnel", "https://schoolofthreadedarts.com/cksr"], ["Hook Agency", "Lead Gen Funnel", "https://go.hookagency.com/get-more-leads"], ["Vehicle Response Training", "Safety Funnel", "https://go.vehicleresponsetraining.com/safety-training-1473"], ["Edge Electric", "Electrical · GHL", "https://edgeelectric.ca/"], ["Jaybird Media", "Production · GHL", "https://jaybirdmedia.ca/"], ["Mentoring w/ Mentees", "Coaching Funnel", "https://mentoringwiththementees.org/"], ["Tattoo Trade School", "Education Hub", "https://tattootradeschool.com/"], ["Move the Needle", "Campaign Funnel", "https://tattootradeschool.com/move-the-needle247943"], ["Crash to Cash", "Lead Gen · GHL", "https://go.crashtocash.com/"], ["ElevateMD", "Health Funnel", "https://link.elevatemd.com/emd-pro"], ["Her Influence Academy", "Masterclass Funnel", "https://blueprint.herinfluenceacademy.com/"], ["JC Formworks", "Construction", "https://jcformworks.ca/"], ["Atmoserra", "Business Website", "https://www.atmoserra.ca/"], ["Khurana Associates", "Professional Services", "https://khuranaassoc.ca/"], ["Reflections Hall", "Events & Venue", "https://reflectionshall.ca/"], ["Iron Forge", "Industrial Services", "https://ironforge.ca/"], ["MHD Building", "Construction", "https://mhdbuilding.ca/"], ["MWH Contracting", "Contracting", "https://www.mwhcontracting.ca/"], ["Wyse Enterprise", "Business Services", "https://wyseenterprise.ca/"], ["RoadQuest Driving", "Driving School", "https://roadquestdrivingacademy.com/"], ["Hannah Fitness", "Fitness & Coaching", "https://www.hannahfitness.com/"], ["Emria Contracting", "Construction", "https://emriacontracting.com/"], ["Okanagan Shaped", "Local Business", "https://okanaganshaped.ca/"], ["Silverwood Homes", "Home Builder", "https://silverwoodhomes.ca/"], ["Rivers Edge Massage", "Wellness", "https://riversedgemassage.ca/"], ["Arctic Snow", "Snow Services", "https://arcticsnow.ca/"], ["J&J Construction", "Construction", "https://jandjconstruction.ca/"], ["Vin Pearl Nail Spa", "Beauty & Spa", "https://vinpearlnailspa.com/"], ["Mindful Money Coach", "Financial Coaching", "https://themindfulmoneycoach.com/"], ["Emblazon Design", "Business · Wix", "https://www.emblazondesign.net/"], ["Tessarand", "Ecommerce · Shopify", "https://tessarand.com/"]];

const STEP=8;
const grid=document.querySelector('#projects'),count=document.querySelector('#result-count'),more=document.querySelector('#more');
let filter='All',query='',limit=STEP;

const group=p=>p[1].includes('WordPress')?'WordPress':p[1].includes('GHL')?'GHL':/Funnel|Masterclass|Education Hub/.test(p[1])?'Funnel':'Other';
const tagLabel={WordPress:'WP',GHL:'GHL',Funnel:'Funnel',Other:''};
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');

let view='grid';
const listHead=document.querySelector('.list-head');
const shotA=u=>'https://image.thum.io/get/width/1200/crop/900/noanimate/'+u;
const shotB=u=>'https://s.wordpress.com/mshots/v1/'+encodeURIComponent(u)+'?w=800';
window.shotLoaded=img=>{
  if(img.naturalWidth===400&&img.naturalHeight===300)return shotFail(img); /* mshots "generating" placeholder */
  img.closest('.shot').classList.add('loaded');
};
window.shotFail=img=>{
  const step=+(img.dataset.step||0);
  if(step===0){img.dataset.step=1;img.src=shotB(img.dataset.url)}
  else if(step<3){img.dataset.step=step+1;setTimeout(()=>{img.src=shotB(img.dataset.url)+'&r='+step},2500)}
  else img.closest('.shot').classList.add('failed');
};
function card(p,n){
  const i=PROJECTS.indexOf(p),g=group(p),host=new URL(p[2]).hostname.replace('www.',''),num=String(i+1).padStart(2,'0');
  const wide=n%8===0?' wide':'';
  return `<a class="card g-${g}${wide}" style="--d:${n%STEP}" href="${p[2]}" target="_blank" rel="noopener" data-g="${g}" data-host="${host}" data-cat="${esc(p[1])}" data-name="${esc(p[0])}" data-url="${p[2]}">
    <div class="frame">
      <div class="bar"><i></i><i></i><i></i><span class="url mono">${host}</span></div>
      <div class="shot">
        <div class="shot-art" aria-hidden="true"><span class="mono">${num}</span><strong>${esc(p[0])}</strong></div>
        <img loading="lazy" alt="Screenshot of ${esc(p[0])}" data-url="${p[2]}" src="${shotA(p[2])}" onload="shotLoaded(this)" onerror="shotFail(this)">
        <div class="shot-glare" aria-hidden="true"></div>
        <span class="visit mono">Visit site ↗</span>
      </div>
    </div>
    <div class="card-meta">
      <span class="c-num mono">${num}</span>
      <div class="c-txt"><h3>${esc(p[0])}</h3><p>${esc(p[1])}</p></div>
      <span class="c-tag mono t-${g}">${tagLabel[g]||'Web'}</span>
    </div>
  </a>`;
}
function row(p,n){
  const i=PROJECTS.indexOf(p),g=group(p),host=new URL(p[2]).hostname.replace('www.','');
  const tag=tagLabel[g]?`<span class="p-tag t-${g}">${tagLabel[g]}</span>`:'';
  return `<a class="project" style="--d:${n%STEP}" data-g="${g}" data-host="${host}" data-cat="${esc(p[1])}" data-name="${esc(p[0])}" data-url="${p[2]}" href="${p[2]}" target="_blank" rel="noopener">
    <span class="p-idx">${String(i+1).padStart(2,'0')}</span>
    <span class="p-name">${esc(p[0])}${tag}</span>
    <span class="p-cat">${esc(p[1])}</span>
    <span class="p-host">${host}</span>
    <span class="p-arr" aria-hidden="true">↗</span>
  </a>`;
}
function render(){
  const rows=PROJECTS.filter(p=>(filter==='All'||group(p)===filter)&&(p[0]+' '+p[1]).toLowerCase().includes(query));
  const keep=grid.children.length&&grid.dataset.view===view?grid.querySelectorAll('.card,.project').length:0;
  grid.className='projects '+(view==='grid'?'is-grid':'is-list');grid.dataset.view=view;
  listHead.hidden=view!=='list';
  const html=rows.slice(0,limit).map((p,n)=>view==='grid'?card(p,n):row(p,n)).join('');
  grid.innerHTML=html||'<p class="empty">No matches. Try another name or category.</p>';
  count.textContent=`Showing ${Math.min(limit,rows.length)} of ${rows.length} projects`;
  more.hidden=limit>=rows.length;
  bindCards();
  grid.querySelectorAll('.shot img').forEach(img=>{const u=img.dataset.url;setTimeout(()=>{if(img.isConnected&&img.dataset.url===u&&!img.closest('.shot').matches('.loaded,.failed')&&!img.dataset.step)shotFail(img)},14000)});
}
document.querySelectorAll('[data-view]').forEach(b=>b.addEventListener('click',()=>{
  view=b.dataset.view;
  document.querySelectorAll('[data-view]').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b))});
  render();
}));
function bindCards(){
  if(!window.matchMedia('(hover:hover) and (pointer:fine)').matches||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  grid.querySelectorAll('.card').forEach(c=>{
    c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
      c.style.setProperty('--rx',((.5-y)*9)+'deg');c.style.setProperty('--ry',((x-.5)*11)+'deg');
      c.style.setProperty('--gx',x*100+'%');c.style.setProperty('--gy',y*100+'%')});
    c.addEventListener('pointerleave',()=>{c.style.setProperty('--rx','0deg');c.style.setProperty('--ry','0deg')});
  });
}
document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{
  filter=b.dataset.filter;limit=STEP;
  document.querySelectorAll('[data-filter]').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b))});
  render();
}));
document.querySelector('#search').addEventListener('input',e=>{query=e.target.value.toLowerCase().trim();limit=STEP;render()});
more.addEventListener('click',()=>{limit+=STEP;render()});
render();

document.querySelector('#year').textContent=new Date().getFullYear();

/* header border on scroll */
const hdr=document.querySelector('.top');
const onScroll=()=>hdr.classList.toggle('scrolled',scrollY>8);
addEventListener('scroll',onScroll,{passive:true});onScroll();

/* lead-flow animation: light up nodes in sequence */
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const nodes=[...document.querySelectorAll('.flow li')];
const pulse=document.querySelector('.pulse');
if(nodes.length){
  const first=nodes[0],last=nodes[nodes.length-1];
  const setTravel=()=>{if(pulse){pulse.style.top=(first.offsetTop+first.offsetHeight/2-2.5+first.parentElement.offsetTop)+'px';pulse.style.setProperty('--travel',(last.offsetTop-first.offsetTop)+'px')}};
  setTravel();addEventListener('resize',setTravel);
  if(reduce){nodes.forEach(n=>n.classList.add('on'))}
  else{
    let k=0;
    setInterval(()=>{
      if(k===0)nodes.forEach(n=>n.classList.remove('on'));
      if(k<nodes.length)nodes[k].classList.add('on');
      k=(k+1)%(nodes.length+1);
    },4800/(nodes.length+1));
  }
}

/* =====================================================
   MOTION ENGINE
   ===================================================== */
const fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
const lerp=(a,b,t)=>a+(b-a)*t;
const mouse={x:innerWidth/2,y:innerHeight/2};
addEventListener('pointermove',e=>{mouse.x=e.clientX;mouse.y=e.clientY},{passive:true});

/* ---- split text ---- */
function splitNode(el,mode){
  const walk=node=>{
    [...node.childNodes].forEach(n=>{
      if(n.nodeType===3){
        const frag=document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(part=>{
          if(!part)return;
          if(/^\s+$/.test(part)){frag.appendChild(document.createTextNode(' '));return}
          const w=document.createElement('span');w.className='w';
          if(mode==='chars'){[...part].forEach(c=>{const ch=document.createElement('span');ch.className='ch';ch.textContent=c;w.appendChild(ch)})}
          else{const wi=document.createElement('span');wi.className='wi';wi.textContent=part;w.appendChild(wi)}
          frag.appendChild(w);
        });
        n.replaceWith(frag);
      }else if(n.nodeType===1&&n.tagName!=='BR')walk(n);
    });
  };
  el.setAttribute('aria-label',el.textContent.replace(/\s+/g,' ').trim());
  walk(el);
  [...el.querySelectorAll('.w')].forEach(w=>w.setAttribute('aria-hidden','true'));
  const parts=el.querySelectorAll(mode==='chars'?'.ch':'.wi');
  parts.forEach((p,i)=>p.style.transitionDelay=(mode==='chars'?0.25+i*0.025:i*0.06)+'s');
}
document.querySelectorAll('.split').forEach(el=>splitNode(el,'chars'));
document.querySelectorAll('.split-words').forEach(el=>splitNode(el,'words'));
/* after the intro, let char hovers be snappy */
setTimeout(()=>document.querySelectorAll('.split .ch').forEach(c=>c.style.transitionDelay='0s'),4200);

/* ---- text scramble ---- */
const GLYPHS='!<>-_\\/[]{}—=+*^?#01ABCDEFX';
function scramble(el){
  if(el.dataset.done)return;el.dataset.done=1;
  const final=el.textContent;let frame=0;const total=final.length*1.6+12;
  const tick=()=>{
    let out='';
    for(let i=0;i<final.length;i++){
      const reveal=i*1.6+10;
      if(frame>=reveal||final[i]===' ')out+=final[i];
      else out+='<span class="sc">'+GLYPHS[Math.floor(Math.random()*GLYPHS.length)]+'</span>';
    }
    el.innerHTML=out;
    if(frame++<total)requestAnimationFrame(tick);else el.textContent=final;
  };
  tick();
}

/* ---- count up ---- */
function countUp(el){
  const to=+el.dataset.count,start=performance.now(),dur=1600;
  const step=t=>{const k=Math.min(1,(t-start)/dur),e=1-Math.pow(1-k,4);el.textContent=Math.round(to*e);if(k<1)requestAnimationFrame(step)};
  requestAnimationFrame(step);
}

/* ---- staggered reveals for lists / cards / headings ---- */
const revealTargets=[
  ...document.querySelectorAll('.sec-note,.services article,.steps article,.chips li,.list-head,.controls,.contact-row,.foot>*,.flow li')
];
if(!reduce){
  revealTargets.forEach(el=>el.classList.add('reveal'));
  const groups=new Map();
  revealTargets.forEach(el=>{const k=el.parentElement;groups.set(k,(groups.get(k)||0)+1);el.style.transitionDelay=((groups.get(k)-1)*0.09)+'s'});
}
const io=new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting)return;
  const t=e.target;
  t.classList.add('in');
  if(t.classList.contains('reveal'))setTimeout(()=>t.style.transitionDelay='',1400);
  if(t.classList.contains('scramble'))scramble(t);
  if(t.dataset.count)countUp(t);
  io.unobserve(t);
}),{threshold:.2,rootMargin:'0px 0px -8% 0px'});
document.querySelectorAll('.reveal,.split-words,.scramble:not(.hero .scramble),[data-count]').forEach(el=>io.observe(el));

/* ---- loader → ready ---- */
function startHero(){
  document.body.classList.remove('is-loading');
  document.documentElement.classList.add('ready');
  document.body.classList.add('ready');
  document.querySelectorAll('.hero .scramble').forEach(scramble);
  setTimeout(()=>{heroLive=true;const f=document.querySelector('.flow');if(f)f.style.transition='opacity .3s'},2400);
}
var heroLive=false;
(function loader(){
  const L=document.querySelector('.loader');
  if(!L||reduce||sessionStorageGet()){if(L)L.remove();startHero();return}
  const num=document.querySelector('#loader-num'),words=[...L.querySelectorAll('.loader-words span')];
  let n=0,wi=-1;const start=performance.now(),dur=1900;
  const step=t=>{
    const k=Math.min(1,(t-start)/dur),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
    n=Math.round(e*100);num.textContent=n;L.style.setProperty('--p',e);
    const w=Math.min(words.length-1,Math.floor(e*words.length));
    if(w!==wi){if(wi>=0){words[wi].classList.remove('on');words[wi].classList.add('out')}words[w].classList.add('on');wi=w}
    if(k<1)requestAnimationFrame(step);
    else setTimeout(()=>{L.classList.add('done');setTimeout(startHero,250);setTimeout(()=>L.remove(),1300);sessionStorageSet()},350);
  };
  requestAnimationFrame(step);
})();
function sessionStorageGet(){try{return sessionStorage.getItem('ht-intro')}catch(e){return null}}
function sessionStorageSet(){try{sessionStorage.setItem('ht-intro','1')}catch(e){}}

/* ---- brainstorm network canvas ---- */
(function brain(){
  const cv=document.querySelector('#brain');if(!cv)return;
  const ctx=cv.getContext('2d'),stage=cv.parentElement;
  let W,H,dpr,pts=[],sparks=[],inView=true;
  const WORDS=['idea','lead','CRM','funnel','GA4','form','SMS','email','pipeline','tag','zap','webhook','checkout','page'];
  function size(){
    dpr=Math.min(devicePixelRatio||1,2);W=stage.clientWidth;H=stage.clientHeight;
    cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
    const count=Math.round(Math.min(110,W*H/11000));
    pts=Array.from({length:count},(_,i)=>({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35,r:Math.random()*1.6+.6,word:i%7===0?WORDS[i/7%WORDS.length|0]:null,glow:0}));
  }
  size();addEventListener('resize',size);
  new IntersectionObserver(([e])=>inView=e.isIntersecting).observe(stage);
  stage.addEventListener('click',e=>{
    const r=stage.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
    for(let i=0;i<26;i++){const a=Math.random()*Math.PI*2,s=Math.random()*4+1;sparks.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:1})}
    pts.forEach(p=>{const dx=p.x-x,dy=p.y-y,d=Math.hypot(dx,dy)||1;if(d<260){p.vx+=dx/d*3*(1-d/260);p.vy+=dy/d*3*(1-d/260);p.glow=1}});
  });
  const LINK=130;
  function frame(){
    requestAnimationFrame(frame);
    if(!inView)return;
    ctx.clearRect(0,0,W,H);
    const r=stage.getBoundingClientRect(),mx=mouse.x-r.left,my=mouse.y-r.top;
    for(const p of pts){
      const dx=mx-p.x,dy=my-p.y,d=Math.hypot(dx,dy);
      if(d<220&&d>0&&!reduce){const f=d<90?-.12:.012;p.vx+=dx/d*f;p.vy+=dy/d*f;p.glow=Math.min(1,p.glow+.05)}
      p.vx*=.98;p.vy*=.98;
      const sp=Math.hypot(p.vx,p.vy);if(sp<.15){p.vx+=(Math.random()-.5)*.05;p.vy+=(Math.random()-.5)*.05}
      if(!reduce){p.x+=p.vx;p.y+=p.vy}
      if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
      p.x=Math.max(0,Math.min(W,p.x));p.y=Math.max(0,Math.min(H,p.y));
      p.glow*=.985;
    }
    for(let i=0;i<pts.length;i++){
      const a=pts[i];
      for(let j=i+1;j<pts.length;j++){
        const b=pts[j],d=Math.hypot(a.x-b.x,a.y-b.y);
        if(d<LINK){
          const g=Math.max(a.glow,b.glow),al=(1-d/LINK);
          ctx.strokeStyle=g>.1?`rgba(255,90,31,${al*(.25+g*.6)})`:`rgba(238,237,230,${al*.12})`;
          ctx.lineWidth=g>.1?1:.6;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke();
        }
      }
      const md=Math.hypot(a.x-mx,a.y-my);
      if(md<170){ctx.strokeStyle=`rgba(255,90,31,${(1-md/170)*.7})`;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(mx,my);ctx.stroke()}
    }
    for(const p of pts){
      ctx.fillStyle=p.glow>.1?`rgba(255,${120-p.glow*40|0},60,${.5+p.glow*.5})`:'rgba(238,237,230,.45)';
      ctx.beginPath();ctx.arc(p.x,p.y,p.r+p.glow*2,0,Math.PI*2);ctx.fill();
      if(p.word){ctx.font='11px "JetBrains Mono",monospace';ctx.fillStyle=`rgba(238,237,230,${.16+p.glow*.7})`;ctx.fillText(p.word,p.x+7,p.y-6)}
    }
    sparks=sparks.filter(s=>(s.life-=.025)>0);
    for(const s of sparks){s.x+=s.vx;s.y+=s.vy;s.vx*=.95;s.vy*=.95;ctx.fillStyle=`rgba(255,120,60,${s.life})`;ctx.beginPath();ctx.arc(s.x,s.y,2*s.life+.5,0,Math.PI*2);ctx.fill()}
  }
  frame();
})();

/* ---- custom cursor ---- */
const cursor=document.querySelector('.cursor');
if(fine&&cursor&&!reduce){
  document.documentElement.classList.add('has-cursor');
  const dot=cursor.querySelector('.c-dot'),ring=cursor.querySelector('.c-ring'),label=cursor.querySelector('.c-label');
  let rx=mouse.x,ry=mouse.y;
  (function loop(){rx=lerp(rx,mouse.x,.18);ry=lerp(ry,mouse.y,.18);
    dot.style.transform=`translate(${mouse.x}px,${mouse.y}px)`;ring.style.transform=`translate(${rx}px,${ry}px)`;requestAnimationFrame(loop)})();
  document.addEventListener('pointerover',e=>{
    const v=e.target.closest('.project,.card'),l=e.target.closest('a,button'),t=e.target.closest('input');
    cursor.classList.toggle('view',!!v);cursor.classList.toggle('hover',!v&&!!l);cursor.classList.toggle('text',!!t);
    label.textContent=v?'Visit':'';
  });
  document.addEventListener('pointerleave',()=>cursor.style.opacity=0);
  document.addEventListener('pointerenter',()=>cursor.style.opacity=1);
}

/* ---- magnetic buttons ---- */
if(fine&&!reduce)document.querySelectorAll('.magnetic').forEach(el=>{
  const inner=el.querySelector('span');
  el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;
    el.style.transform=`translate(${x*.3}px,${y*.4}px)`;if(inner)inner.style.transform=`translate(${x*.15}px,${y*.2}px)`});
  el.addEventListener('pointerleave',()=>{el.style.transition='transform .6s cubic-bezier(.16,1,.3,1)';el.style.transform='';if(inner)inner.style.transform='';setTimeout(()=>el.style.transition='',600)});
});

/* ---- spotlight + tilt cards ---- */
if(fine&&!reduce)document.querySelectorAll('.spot').forEach(c=>{
  c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
    c.style.setProperty('--mx',x*100+'%');c.style.setProperty('--my',y*100+'%');
    c.style.setProperty('--rx',((.5-y)*10)+'deg');c.style.setProperty('--ry',((x-.5)*12)+'deg')});
});

/* ---- hero 3D parallax ---- */
const side=document.querySelector('.hero-side'),portrait=document.querySelector('.portrait'),flow=document.querySelector('.flow');
if(fine&&!reduce&&side){
  portrait.classList.add('tilt');
  let tx=0,ty=0;
  (function loop(){
    const r=side.getBoundingClientRect(),nx=(mouse.x-(r.left+r.width/2))/innerWidth,ny=(mouse.y-(r.top+r.height/2))/innerHeight;
    tx=lerp(tx,nx,.08);ty=lerp(ty,ny,.08);
    portrait.style.transform=`rotateY(${tx*18}deg) rotateX(${-ty*14}deg) translate3d(${tx*-20}px,${ty*-20}px,0)`;
    if(heroLive)flow.style.transform=`translate3d(${tx*40}px,${ty*30}px,60px) rotateY(${tx*10}deg)`;
    requestAnimationFrame(loop);
  })();
}

/* ---- project hover preview ---- */
const preview=document.querySelector('.preview');
if(fine&&!reduce&&preview){
  const name=preview.querySelector('.pv-name'),host=preview.querySelector('.pv-host'),tag=preview.querySelector('.pv-tag');
  const colors={WordPress:'linear-gradient(135deg,#8ab4ff,#c9dbff)',GHL:'linear-gradient(135deg,#7be38b,#d4f7a8)',Funnel:'linear-gradient(135deg,#ff5a1f,#ffb36b)',Other:'linear-gradient(135deg,#eeede6,#bdbcb2)'};
  let px=mouse.x,py=mouse.y,vx=0,on=false;
  const pvShot=preview.querySelector('.pv-shot');
  grid.addEventListener('pointerover',e=>{const a=e.target.closest('.project');if(!a){if(e.target.closest('.card')){preview.classList.remove('on')}return}
    pvShot.style.backgroundImage=`url("${shotA(a.dataset.url)}")`;
    name.textContent=a.dataset.name;host.textContent=a.dataset.host;tag.textContent=a.dataset.cat;
    preview.style.setProperty('--pv',colors[a.dataset.g]);preview.classList.add('on');on=true});
  grid.addEventListener('pointerleave',()=>{preview.classList.remove('on');on=false});
  (function loop(){const nx=lerp(px,mouse.x+170,.12);vx=nx-px;px=nx;py=lerp(py,mouse.y,.12);
    preview.style.transform=`translate(${px}px,${py}px)`;preview.style.setProperty('--rot',Math.max(-14,Math.min(14,vx*.6))+'deg');requestAnimationFrame(loop)})();
}

/* ---- scroll-driven: progress, marquee velocity, contact ghost & reveal ---- */
const prog=document.querySelector('.progress'),track=document.querySelector('#marquee .track'),ghost=document.querySelector('.contact-ghost'),contact=document.querySelector('.contact');
let lastY=scrollY,vel=0,mPos=0,mDir=1;
(function loop(){
  const y=scrollY,max=document.documentElement.scrollHeight-innerHeight;
  prog.style.setProperty('--s',max>0?y/max:0);
  const dv=y-lastY;lastY=y;vel=lerp(vel,dv,.1);
  if(dv)mDir=dv>0?1:-1;
  if(track&&!reduce){
    mPos-=(0.6+Math.abs(vel)*.6)*mDir;
    const half=track.scrollWidth/2;if(mPos<-half)mPos+=half;if(mPos>0)mPos-=half;
    track.style.transform=`translateX(${mPos}px) skewX(${Math.max(-12,Math.min(12,-vel*.4))}deg)`;
  }
  if(contact&&!reduce){
    const r=contact.getBoundingClientRect(),k=Math.max(0,Math.min(1,1-(r.top/innerHeight)));
    contact.style.setProperty('--ci',(6*(1-k))+'%');contact.style.setProperty('--cr',(40*(1-k))+'px');
    if(ghost)ghost.style.transform=`translateX(${-k*30}%)`;
  }
  requestAnimationFrame(loop);
})();
