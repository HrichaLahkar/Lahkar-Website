/* Pop-up info cards for every Spring Valley unit, business, restaurant and brand,
   plus the "Find a Spring Valley" list. Data comes from units.js, businesses.js and icons.js.
   Open a card from anywhere with: LahkarCards.open('sv-paruwa-chariali'), ('b-dairy'), ('r-veggie-foods') or ('find').
   Any element with data-card="id" opens that card when clicked. */
(function(){
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const U=window.SV_UNITS||[],B=window.LAHKAR_BUSINESSES||[],P=window.LAHKAR_PLACES||[],IC=window.LAHKAR_ICONS||{};

const css=`
.mdl{position:fixed;inset:0;z-index:100;display:grid;place-items:center;padding:16px}
.mdl[hidden]{display:none}
.mdl-bg{position:absolute;inset:0;background:rgba(42,40,38,.45)}
.mdl-card{position:relative;width:min(720px,100%);max-height:min(88vh,900px);overflow:auto;background:#ebe5d8 var(--paper);background-blend-mode:multiply;border-radius:16px;box-shadow:0 18px 50px rgba(42,40,38,.35);padding:26px 26px 24px;overscroll-behavior:contain}
.mdl-x{position:absolute;top:10px;right:10px;width:40px;height:40px;border-radius:50%;border:1px solid #cfc3a8;background:rgba(244,239,228,.85);font:400 24px/1 Figtree,sans-serif;color:var(--ink);cursor:pointer;display:grid;place-items:center;z-index:2}
.mdl-x:hover{border-color:var(--red);color:var(--red)}.mdl-x:focus-visible{outline:3px solid var(--gold);outline-offset:2px}
.mdl-nav{display:flex;gap:8px;margin:0 50px 14px 0}
.mdl-nav button{font:600 14px Figtree,sans-serif;color:var(--red);background:rgba(244,239,228,.6);border:1px solid #cfc3a8;border-radius:999px;padding:6px 14px;cursor:pointer}
.mdl-nav button:hover{border-color:var(--red)}.mdl-nav button:focus-visible{outline:3px solid var(--gold);outline-offset:2px}
.ol-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:22px 18px;margin:10px 0 4px}
.ol-grid button{display:block;width:100%;background:none;border:0;padding:0;cursor:pointer;text-align:center;color:var(--ink)}
.ol-grid figure{margin:0 0 8px;padding:6px;background:#f8f4ea;box-shadow:0 3px 10px rgba(42,40,38,.18);aspect-ratio:1/1;display:grid;place-items:center;overflow:hidden;transition:transform .18s ease,box-shadow .18s ease}
.ol-grid img,.ol-grid svg{width:100%;height:100%;display:block;object-fit:contain}.ol-grid img{object-fit:cover}
.ol-grid b{font:600 15px Figtree,sans-serif}
.ol-grid button:hover figure,.ol-grid button:focus-visible figure{transform:scale(1.05);box-shadow:0 8px 20px rgba(42,40,38,.26)}
.ol-grid button:hover b{color:var(--red)}
.ol-grid button:focus-visible{outline:3px solid var(--gold);outline-offset:4px;border-radius:4px}
@media(max-width:600px){.ol-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.ol-grid b{font-size:14px}}
.mc-prints{display:flex;justify-content:center;align-items:center;gap:18px;flex-wrap:wrap;margin:6px 34px 18px 0}
.mc-prints figure{margin:0;padding:7px;background:#f8f4ea;box-shadow:0 3px 10px rgba(42,40,38,.2);transform:rotate(-1.2deg);flex:1 1 0;min-width:0;max-width:100%}
.mc-prints figure:nth-child(2){transform:rotate(1.4deg)}
.mc-prints img{display:block;width:100%;height:auto;max-height:46vh;object-fit:contain}
.mc-prints figure.small{flex:.55 1 0}.mc-prints figure.small img{max-height:30vh}.mc-prints figure.large{flex:1.6 1 0}
.mc-prints.one figure{flex:0 1 auto}.mc-prints.one img{width:auto;max-width:100%}
.mc-ph{display:grid;place-items:center;gap:6px;height:150px;margin:0 34px 18px 0;border:1px dashed #cfc3a8;border-radius:10px;color:var(--soft);font-size:13px}
.mc-ph svg{width:70px;height:70px;opacity:.7;filter:saturate(.75)}
.mc-k{font-size:13px;color:var(--soft);margin:0 0 4px}
.mc-t{font-family:Fraunces,Georgia,serif;font-weight:700;font-size:clamp(24px,3vw,30px);line-height:1.1;letter-spacing:-.02em;color:var(--red);margin:0 40px 10px 0}
.mc-logos{display:flex;flex-wrap:wrap;gap:10px 22px;align-items:center;margin:0 0 10px}
.mc-logos img{height:44px;width:auto;mix-blend-mode:multiply;filter:saturate(.85)}
.mc-tags{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 12px}
.mc-tags span{font-size:13px;font-weight:600;padding:2px 10px;border-radius:999px;border:1px solid #cfc3a8;color:var(--soft)}
.mc-tags span:first-child{border-color:var(--red);color:var(--red)}
.mc-text{margin:0 0 14px;font-size:16px;line-height:1.6;color:var(--ink)}
.mc-dl{display:grid;grid-template-columns:auto minmax(0,1fr);gap:4px 16px;margin:0 0 6px;font-size:15px}
.mc-dl dt{color:var(--soft)}.mc-dl dd{margin:0}.mc-dl dd.todo{color:var(--soft);font-style:italic}
.mc-gk{font:600 13px Figtree,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:var(--red);margin:22px 0 10px;padding-top:16px;border-top:1px solid #cfc3a8}
.mc-gal{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.mc-gal button{padding:5px;background:#f8f4ea;border:0;box-shadow:0 2px 8px rgba(42,40,38,.18);cursor:zoom-in;aspect-ratio:1/1;transition:transform .15s}
.mc-gal button:hover{transform:scale(1.04)}.mc-gal button:focus-visible{outline:3px solid var(--gold);outline-offset:2px}
.mc-gal img{width:100%;height:100%;object-fit:cover;display:block}
.mc-prints img{cursor:zoom-in}
.zoom{position:fixed;inset:0;z-index:300;background:rgba(30,28,26,.82);display:grid;place-items:center;padding:24px;cursor:zoom-out}
.zoom img{max-width:100%;max-height:100%;box-shadow:0 10px 40px rgba(0,0,0,.5);background:#f8f4ea;padding:6px}
@media(max-width:600px){.mc-gal{grid-template-columns:repeat(2,minmax(0,1fr))}}
.mc-links{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}
.mc-links a,.mc-links button{font:600 14px Figtree,sans-serif;color:var(--red);background:rgba(244,239,228,.6);border:1px solid #cfc3a8;border-radius:999px;padding:7px 14px;cursor:pointer;text-decoration:none}
.mc-links a:hover,.mc-links button:hover{border-color:var(--red)}
.fd-town{border-top:1px solid #cfc3a8;padding:12px 0}
.fd-town h3{font-family:Fraunces,Georgia,serif;font-size:19px;margin:0 0 8px;color:var(--ink)}
.fd-town.hl h3{color:var(--red)}
.fd-list{display:flex;flex-wrap:wrap;gap:8px}
.fd-list button{font:500 15px Figtree,sans-serif;text-align:left;background:rgba(244,239,228,.6);border:1px solid #cfc3a8;border-radius:10px;padding:8px 14px;cursor:pointer;color:var(--ink)}
.fd-list button:hover{border-color:var(--red)}
.fd-list small{display:block;font-size:12.5px;color:var(--soft)}
.fd-intro{color:var(--soft);margin:0 40px 6px 0;font-size:15.5px}
@media(max-width:600px){.mdl{padding:8px}.mdl-card{padding:20px 16px;max-height:92vh}.mc-prints{margin-right:30px;gap:10px}.mc-prints figure{flex-basis:100%}}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

/* the drawn shopfront used until a unit's illustration arrives */
const shop=full=>`<svg viewBox="0 0 400 260" style="width:100%;height:auto;max-height:200px" aria-hidden="true"><defs><pattern id="awn" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="20" height="40" fill="#9f4527"/><rect x="20" width="20" height="40" fill="#f4efe4"/></pattern></defs><rect y="222" width="400" height="38" fill="#b7b0a2"/><rect x="60" y="${full?40:80}" width="280" height="${full?182:142}" fill="#f4efe4"/><rect x="60" y="${full?40:80}" width="280" height="9" fill="#2f3236"/>${full?'<g fill="#5f6266"><rect x="90" y="66" width="60" height="40"/><rect x="170" y="66" width="60" height="40"/><rect x="250" y="66" width="60" height="40"/></g>':''}<rect x="80" y="${full?118:100}" width="240" height="26" fill="#efe9dc" stroke="#2a2826" stroke-width="1.5"/><text x="200" y="${full?136:118}" text-anchor="middle" font-family="Fraunces,serif" font-weight="700" font-size="17" fill="#2a2826">Spring Valley</text><path d="M50 ${full?150:132}h300l-14 24H64z" fill="url(#awn)"/><g opacity=".85"><rect x="100" y="${full?180:162}" width="90" height="42" fill="#c49a45"/><rect x="215" y="${full?180:162}" width="44" height="42" fill="#5b3a26"/><rect x="270" y="${full?180:162}" width="40" height="42" fill="#c49a45"/></g></svg>`;

/* registry */
const R={};
U.forEach(u=>{const full=u.kind==='full';R['sv-'+u.id]={kind:'unit',u,
  k:'Spring Valley · '+u.town,t:u.area?u.area:u.town,
  tags:full?['Bakery, restaurant and dairy','Kitchen on site']:['Retail outlet','Fresh tea and coffee'],
  text:u.note||(full?'A full Spring Valley: tea stall, live bakery, restaurant and sweet shop, with its own bakery and kitchen.':'A Spring Valley retail outlet with our bakes, and tea and coffee made fresh.'),
  dl:[['Opened',u.year],['Address',u.address],['Phone',u.phone],['Hours',u.hours]],
  photos:(u.photos&&u.photos.length?u.photos:(u.photo?[u.photo]:[])),more:u.more||[],ph:shop(full),
  links:[{label:'All Spring Valleys',open:'find'}]}});
B.forEach(b=>{const links=[];
  if(b.id==='spring-valley')links.push({label:'Find a Spring Valley',open:'find'});
  if(b.id==='retail')U.filter(u=>u.kind==='retail').forEach(u=>links.push({label:u.area,open:'sv-'+u.id}));
  (b.restaurants||[]).forEach(id=>{const p=P.find(x=>x.id===id);if(p)links.push({label:p.name,open:'r-'+id})});
  [b.link2].filter(Boolean).forEach(l=>{if(/oven/.test(l.href))links.push({label:l.label,href:l.href})});
  R['b-'+b.id]={kind:b.id==='spring-valley'?'outlets':'business',k:'Our businesses',t:b.name,logos:b.logos||[],tags:[],text:b.text,
   dl:[['Since',b.since],['Where',b.where],['Contact',b.contact]],photos:(b.photos||(b.photo?[b.photo]:[])),
   ph:`<svg viewBox="0 0 56 56" aria-hidden="true">${IC[b.icon]||''}</svg>`,links}});
R['h-engineer']={kind:'business',k:'Where it began',t:'A textile engineer',logos:[],tags:['1938','Ludhiana'],
  text:'Bali Ram Lahkar trained at the Government Hosiery Institute in Ludhiana, Punjab. In the photograph of the first-year students’ annual dinner for the 1936–37 session, he is listed first among those standing, as Mr. B. R. Lahkar. After graduating in 1938 he worked for the government as a textile engineer during British rule, directly under the Commissioner of Industries, setting up weaving and knitting training centres in places such as Sylhet, Nalbari, Badarpur and Gauripur. He later left government service, and in 1947 started his own hosiery mill in Tezpur. The second photograph shows him at his desk, around 1980.',
  dl:[],photos:['photos/engineer-ludhiana-1937.webp','photos/engineer-office-1980.webp','photos/founder-hat.webp','photos/founder-reading.webp','photos/founder-garden.webp'],ph:'',links:[{label:'Assam Hosiery Mills',open:'h-hosiery'}]};
R['h-hosiery']={kind:'business',k:'Where it began',t:'Assam Hosiery Mills',logos:['logos/assam-hosiery.webp'],tags:['1947','Tezpur'],
  text:'Bali Ram Lahkar started his own hosiery mill in Tezpur in 1947, making socks and vests, with banyans sold under the Rhino brand. A technocrat entrepreneur, he went on to run several other ventures too, including railway catering, a ferry service, an atta chakki, a mechanised biscuit plant, and trading in salt, rice and coal by the wagon load. When his health failed, all of these had to close while his children were still at school. In June 1979 his son Hemanta Kumar Lahkar, back home with a master’s in physics, restarted the hosiery mill against the family’s advice. The revived mill sold through Statefed, the state co-operative, and supplied the Assam Police.',
  dl:[],photos:['photos/hosiery-mill.webp','photos/hosiery-knitting.webp','photos/hosiery-visit.webp','photos/hosiery-finishing.webp'],ph:'',links:[]};
P.forEach(p=>{R['r-'+p.id]={kind:'place',k:p.id==='top-bakery'?'Our brands':'Speciality restaurants',t:p.name,logos:p.logos||[],tags:p.tags||[],text:p.text,
  dl:[['Since',p.since],['Where',p.where],['Contact',p.contact]],photos:p.photos||[],
  ph:`<svg viewBox="0 0 56 56" aria-hidden="true">${IC.plate||''}</svg>`,
  links:p.id==='top-bakery'?[]:[{label:'All speciality restaurants',open:'b-speciality-restaurants'}]}});

/* modal shell */
const m=document.createElement('div');m.className='mdl';m.hidden=true;
m.innerHTML='<div class="mdl-bg" data-close></div><div class="mdl-card" role="dialog" aria-modal="true" aria-labelledby="mdl-t"><button class="mdl-x" type="button" aria-label="Close" data-close>×</button><div class="mdl-body"></div></div>';
document.body.appendChild(m);
const body=m.querySelector('.mdl-body'),cardEl=m.querySelector('.mdl-card');
let lastFocus=null,stack=[];

const src=p=>typeof p==='string'?p:p.src;
const gallery=(ph0,more)=>{const ph=[null,null,...ph0.slice(2),...(more||[])];return ph.length>2?`<p class="mc-gk">More photos</p><div class="mc-gal">${ph.slice(2).map(p=>`<button type="button" data-zoom="${esc(src(p))}"><img src="${esc(src(p))}" alt="" loading="lazy"></button>`).join('')}</div>`:''};
const prints=ph=>{if(!ph.length)return '';return `<div class="mc-prints${ph.length===1?' one':''}">${ph.slice(0,2).map(p=>{const o=typeof p==='string'?{src:p}:p;return `<figure${o.size?` class="${esc(o.size)}"`:''}><img src="${esc(o.src)}" alt="" loading="lazy" data-zoom="${esc(o.src)}"></figure>`}).join('')}</div>`};
const render=id=>{
  if(id==='find')return finder();
  const c=R[id];if(!c)return '';
  if(c.kind==='outlets')return `<p class="mc-k">Our businesses</p><h2 class="mc-t" id="mdl-t">Spring Valley outlets</h2><div class="ol-grid">${U.map(u=>{const ph=u.thumb||(u.photos&&u.photos[0])||u.photo;const src=ph?(typeof ph==='string'?ph:ph.src):'';return `<button type="button" data-open="sv-${esc(u.id)}"><figure>${src?`<img src="${esc(src)}" alt="" loading="lazy">`:shop(u.kind==='full')}</figure><b>SV ${esc(u.area?u.area+', '+u.town:u.town)}</b></button>`}).join('')}</div>`;
  const pics=c.photos.length?prints(c.photos):`<div class="mc-ph">${c.ph}<span>Illustration to come</span></div>`;
  return `${pics}<p class="mc-k">${esc(c.k)}</p><h2 class="mc-t" id="mdl-t">${esc(c.t)}</h2>
  ${c.logos&&c.logos.length?`<div class="mc-logos">${c.logos.map(l=>`<img src="${esc(l)}" alt="">`).join('')}</div>`:''}
  ${c.tags.length?`<div class="mc-tags">${c.tags.map(t=>`<span>${esc(t)}</span>`).join('')}</div>`:''}
  <p class="mc-text">${esc(c.text)}</p>
  <dl class="mc-dl">${c.dl.map(([k,v])=>`<dt>${esc(k)}</dt><dd${v?'':' class="todo"'}>${v?(k==='Phone'?`<a href="tel:+91${esc(v.replace(/^0|\s/g,''))}">${esc(v)}</a>`:esc(v)):'To add'}</dd>`).join('')}</dl>
  ${c.links.length?`<div class="mc-links">${c.links.map(l=>l.href?`<a href="${esc(l.href)}">${esc(l.label)} →</a>`:`<button type="button" data-open="${esc(l.open)}">${esc(l.label)}</button>`).join('')}</div>`:''}
  ${gallery(c.photos,c.more)}`;
};
let hlTown='';
const finder=()=>{
  const towns=[...new Set(U.map(u=>u.town))];
  return `<h2 class="mc-t" id="mdl-t">Find a Spring Valley</h2><p class="fd-intro">${U.length} Spring Valleys in ${towns.length} towns. Choose one to see more.</p>`+
  towns.map(t=>`<div class="fd-town${t===hlTown?' hl':''}" data-town="${esc(t)}"><h3>${esc(t)}</h3><div class="fd-list">${U.filter(u=>u.town===t).map(u=>`<button type="button" data-open="sv-${esc(u.id)}">${esc(u.area||u.town)}<small>${u.kind==='full'?'Bakery, restaurant and dairy':'Retail outlet'}${u.year?' · since '+esc(u.year):''}</small></button>`).join('')}</div></div>`).join('')+
  `<div class="mc-links"><a href="index.html#places" data-close>See them on the map</a></div>`;
};
const show=(id,push)=>{
  const html=render(id);if(!html)return;
  if(m.hidden){lastFocus=document.activeElement;stack=[];document.documentElement.style.overflow='hidden';m.hidden=false}
  else if(push&&cur)stack.push(cur);
  cur=id;
  body.innerHTML=`<div class="mdl-nav">${stack.length?'<button type="button" data-back>← Back</button>':''}<button type="button" data-home>Home</button></div>`+html;
  cardEl.scrollTop=0;
  if(id==='find'&&hlTown){const el=body.querySelector(`.fd-town.hl`);if(el)el.scrollIntoView({block:'center'})}
  m.querySelector('.mdl-x').focus();
};
let cur=null;
const close=()=>{m.hidden=true;document.documentElement.style.overflow='';cur=null;stack=[];hlTown='';if(lastFocus&&lastFocus.focus)lastFocus.focus()};
m.addEventListener('click',e=>{
  if(e.target.closest('[data-close]')){if(e.target.closest('a[href]'))close();else{e.preventDefault();close()}return}
  const z=e.target.closest('[data-zoom]');if(z){const d=document.createElement('div');d.className='zoom';d.innerHTML=`<img src="${esc(z.dataset.zoom)}" alt="">`;d.addEventListener('click',ev=>{ev.stopPropagation();d.remove()});document.body.appendChild(d);return}
  const o=e.target.closest('[data-open]');if(o){show(o.dataset.open,true);return}
  if(e.target.closest('[data-home]')){close();if(location.hash)history.replaceState(null,'',location.pathname);window.scrollTo({top:0,behavior:'smooth'});return}
  if(e.target.closest('[data-back]')){const p=stack.pop();if(p){cur=null;show(p,false)}}
});
document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;const z=document.querySelector('.zoom');if(z){z.remove();return}if(!m.hidden)close()});
document.addEventListener('click',e=>{
  const t=e.target.closest('[data-card]');if(!t||m.contains(t))return;
  e.preventDefault();hlTown=t.dataset.town||'';show(t.dataset.card,false);
});
window.LahkarCards={open:(id,town)=>{hlTown=town||'';show(id,false)},close,has:id=>id==='find'||!!R[id]};
/* open from a link like index.html#sv-balipara */
const h=location.hash.slice(1);if(h&&(h==='find'||R[h]))setTimeout(()=>show(h,false),50);
})();
