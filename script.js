/* Doodle Days — shared data + shop logic (index.html & product.html) */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const C={pink:'#F5DCE7',lav:'#DCD3F2',rose:'#C987A8',plum:'#73536E',cream:'#FFF9F2'};
const CATS=[['notebooks','Notebooks & Journals','spiral'],['pens','Cute Pens & Pencils','penholder'],['sticky','Sticky Notes','sticky'],['washi','Washi Tapes & Stickers','washi'],['cases','Pencil Cases','case'],['planners','Planners & Calendars','planner'],['desk','Desk Accessories','organiser'],['gifts','Gift Boxes','box']];
const P=[
{id:'better-days',cat:'notebooks',name:'Better Days Bow Notebook',price:650,type:'notebook',pat:'bow',a:C.cream,b:C.rose,bg:C.lav,label:'Better Days',desc:'A6 lined notebook, cream cover with tiny hand-drawn bows.',tag:'best'},
{id:'heart-trio',cat:'notebooks',name:'Lavender Heart Notebook Trio',price:1450,type:'notebook',pat:'heart',a:C.lav,b:C.cream,bg:C.pink,desc:'Three pocket notebooks in lavender, lilac and blush hearts.',tag:'new'},
{id:'dream-big',cat:'notebooks',name:'Dream Big Spiral Journal',price:890,type:'spiral',a:C.pink,b:C.plum,bg:C.cream,label:'Dream Big',desc:'Wire-bound A5 journal with soft blush cover and 120 pages.',tag:'best'},
{id:'gingham-spiral',cat:'notebooks',name:'Lilac Gingham Spiral Notebook',price:790,type:'spiral',a:C.lav,b:C.cream,gingham:1,bg:C.pink,desc:'Gingham cover, thick cream paper, lies flat while you write.',tag:'new'},
{id:'bunny-pen',cat:'pens',name:'Bunny Click Gel Pen',price:320,type:'pen',head:'bunny',a:C.pink,b:C.rose,bg:C.lav,desc:'Smooth 0.5 mm black gel ink with a squishy bunny top.',tag:'best'},
{id:'bear-pen',cat:'pens',name:'Little Bear Click Gel Pen',price:320,type:'pen',head:'bear',a:C.lav,b:'#B58F7A',bg:C.pink,desc:'Lavender barrel, caramel bear top, quick-dry ink.',tag:'new'},
{id:'pen-holder-set',cat:'pens',name:'Pastel Pen Set + Ribbed Holder',price:1650,type:'penholder',a:C.cream,b:C.rose,bg:C.lav,desc:'Five pastel click pens in a ribbed holder tied with a bow.',tag:'best'},
{id:'bow-washi',cat:'washi',name:'Bow Washi Tape',price:380,type:'washi',pat:'bow',a:C.cream,b:C.rose,bg:C.pink,desc:'15 mm tape covered in dainty rose bows. 10 m roll.',tag:'best'},
{id:'tulip-washi',cat:'washi',name:'Tulip & Gingham Washi Set',price:950,type:'washi',gingham:1,a:C.lav,b:C.rose,bg:C.cream,desc:'Four rolls of gingham, tulip and bow tape for journaling.',tag:'new'},
{id:'sticky-stand',cat:'sticky',name:'Bow, Heart & Flower Sticky Stand',price:1100,type:'sticky',a:C.pink,b:C.rose,bg:C.lav,desc:'Four shaped sticky pads on a tabletop stand. 120 sheets.',tag:'best'},
{id:'bow-case',cat:'cases',name:'Bow Embroidered Pencil Case',price:1350,type:'case',a:C.cream,b:C.rose,bg:C.pink,desc:'Soft canvas zip case with a stitched bow. Fits 20+ pens.',tag:'best'},
{id:'good-things',cat:'planners',name:'Good Things Ahead Weekly Pad',price:750,type:'planner',a:C.cream,b:C.rose,bg:C.lav,desc:'52 tear-off weeks with a gratitude box and to-do checklist.',tag:'new'},
{id:'desk-organiser',cat:'desk',name:'Bow Desk Organiser',price:1800,type:'organiser',a:C.cream,b:C.rose,bg:C.pink,desc:'Two-compartment organiser for pens, notes and small things.',tag:'new'},
{id:'bow-tumbler',cat:'gifts',name:'Bow Travel Tumbler',price:2200,type:'tumbler',a:C.cream,b:C.rose,bg:C.lav,desc:'Insulated 350 ml tumbler with a blush lid and bow print.',tag:'best'},
{id:'cozy-box',cat:'gifts',name:'Cozy Desk Gift Box',price:4500,type:'box',a:C.pink,b:C.plum,bg:C.cream,desc:'Notebook, pens, washi and sticky notes in a ribboned box.',tag:'new'}];
const BUNDLES=[['Study Date Set','A notebook, two pens and washi for a cosy study session.',['better-days','bunny-pen','bear-pen','bow-washi']],['Bow Desk Set','Everything for a pretty, tidy desk.',['desk-organiser','pen-holder-set','sticky-stand']],['Tiny Treat Box','A small gift she will actually use.',['heart-trio','tulip-washi','bow-case']]];
const money=n=>'PKR '+n.toLocaleString('en-PK');
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}};
let cart=load('dd-cart',{}),wish=load('dd-wish',[]);
const save=()=>{try{localStorage.setItem('dd-cart',JSON.stringify(cart));localStorage.setItem('dd-wish',JSON.stringify(wish))}catch(e){}};
const byId=id=>P.find(p=>p.id===id);

/* ---------- real product photography ---------- */
// Each catalogue item has its own Pexels photograph. These are real stock photos,
// used as concept imagery; replace them with supplier photos before selling stock.
const PHOTO={
 'better-days':'5594312',
 'heart-trio':'5594328',
 'dream-big':'5417691',
 'gingham-spiral':'7319175',
 'bunny-pen':'1007025',
 'bear-pen':'6193079',
 'pen-holder-set':'5554872',
 'bow-washi':'6193926',
 'tulip-washi':'6193078',
 'sticky-stand':'6193077',
 'bow-case':'3850592',
 'good-things':'5417663',
 'desk-organiser':'6192763',
 'bow-tumbler':'5554870',
 'cozy-box':'6193920'
};
const photoUrl=id=>`https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1000`;
const photoFallback=photoUrl('6193078');
function art(p){
 const id=PHOTO[p.id]||'6193078';
 return `<img class="product-photo" src="${photoUrl(id)}" alt="${p.name}" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='${photoFallback}'">`;
}

/* ---------- UI pieces ---------- */
const card=p=>`<article class="card" style="--bg:${p.bg}"><a class="pic" href="product.html?id=${p.id}" aria-label="View ${p.name}">${art(p)}</a><button class="heart ${wish.includes(p.id)?'on':''}" data-act="wish" data-id="${p.id}" aria-label="Add ${p.name} to wishlist">♥</button><div class="info"><h3><a href="product.html?id=${p.id}">${p.name}</a></h3><p>${p.desc}</p><div class="row"><b>${money(p.price)}</b><button class="ghost" data-act="quick" data-id="${p.id}">Quick view</button></div><button class="btn sm" data-act="add" data-id="${p.id}">Add to cart</button></div></article>`;
const fill=(sel,list)=>{const e=$(sel);if(e)e.innerHTML=list.length?list.map(card).join(''):'<p class="empty">Nothing matches that yet. Try another word or category.</p>'};
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('show'),1800)}
const count=()=>Object.values(cart).reduce((a,b)=>a+b,0);
function refresh(){save();$('#cartCount').textContent=count();$('#wishCount').textContent=wish.length;$$('.heart').forEach(h=>h.classList.toggle('on',wish.includes(h.dataset.id)));if($('#drawer').classList.contains('open'))drawer(drawer.mode)}
function drawer(mode){drawer.mode=mode;const d=$('#drawer'),b=$('#drawerBody');d.classList.add('open');d.setAttribute('aria-hidden','false');$('#scrim').hidden=false;$('#drawerTitle').textContent=mode==='cart'?'Your cart':'Your wishlist';
if(mode==='cart'){const ids=Object.keys(cart);b.innerHTML=ids.length?ids.map(id=>{const p=byId(id);return `<div class="line"><div class="th" style="--bg:${p.bg}">${art(p)}</div><div><h4>${p.name}</h4><small>${money(p.price)}</small><div class="qty"><button data-act="dec" data-id="${id}" aria-label="Decrease">−</button><span>${cart[id]}</span><button data-act="inc" data-id="${id}" aria-label="Increase">+</button></div></div><button class="x" data-act="rm" data-id="${id}" aria-label="Remove ${p.name}">✕</button></div>`}).join(''):'<p class="empty">Your cart is empty. Add something lovely.</p>';
const sub=ids.reduce((s,id)=>s+byId(id).price*cart[id],0);$('#drawerFoot').innerHTML=`<div class="sub"><span>Subtotal</span><b>${money(sub)}</b></div><small>Cash on Delivery available. Delivery calculated at checkout.</small><button class="btn" data-act="checkout">Checkout</button>`}
else{b.innerHTML=wish.length?wish.map(id=>{const p=byId(id);return `<div class="line"><div class="th" style="--bg:${p.bg}">${art(p)}</div><div><h4>${p.name}</h4><small>${money(p.price)}</small><button class="btn sm" data-act="add" data-id="${id}">Add to cart</button></div><button class="x" data-act="wish" data-id="${id}" aria-label="Remove from wishlist">✕</button></div>`}).join(''):'<p class="empty">Tap a heart on any product to save it here.</p>';$('#drawerFoot').innerHTML=''}}
function closeAll(){$('#drawer').classList.remove('open');$('#drawer').setAttribute('aria-hidden','true');$('#scrim').hidden=true;$('#modal').hidden=true}
function quick(id){const p=byId(id),m=$('#modal');m.innerHTML=`<div class="box" role="dialog" aria-label="${p.name}"><button class="x" data-act="close" aria-label="Close">✕</button><div class="pic" style="--bg:${p.bg}">${art(p)}</div><div><h3>${p.name}</h3><b>${money(p.price)}</b><p>${p.desc}</p><button class="btn" data-act="add" data-id="${id}">Add to cart</button> <a class="ghost" href="product.html?id=${id}">Full details</a></div></div>`;m.hidden=false;$('#scrim').hidden=false}

document.addEventListener('click',e=>{const t=e.target.closest('[data-act]');if(!t)return;const id=t.dataset.id,a=t.dataset.act;
if(a==='add'){cart[id]=(cart[id]||0)+(+t.dataset.n||1);refresh();toast('Added to cart')}
else if(a==='bundle'){BUNDLES[+t.dataset.i][2].forEach(i=>cart[i]=(cart[i]||0)+1);refresh();toast('Set added to cart')}
else if(a==='inc'){cart[id]++;refresh()}
else if(a==='dec'){cart[id]>1?cart[id]--:delete cart[id];refresh()}
else if(a==='rm'){delete cart[id];refresh()}
else if(a==='wish'){wish=wish.includes(id)?wish.filter(w=>w!==id):[...wish,id];refresh();toast(wish.includes(id)?'Saved to wishlist':'Removed from wishlist')}
else if(a==='quick')quick(id);
else if(a==='cart'||a==='wishlist'){$('#modal').hidden=true;drawer(a==='cart'?'cart':'wish')}
else if(a==='close')closeAll();
else if(a==='checkout')toast('Demo shop: checkout is not connected');
else if(a==='filter'){shop.cat=id;renderShop();if(t.classList.contains('tile'))$('#shop').scrollIntoView({behavior:'smooth'})}});
$('#scrim').addEventListener('click',closeAll);document.addEventListener('keydown',e=>e.key==='Escape'&&closeAll());
$('#navToggle')?.addEventListener('click',()=>{const o=document.body.classList.toggle('menu');$('#navToggle').setAttribute('aria-expanded',o)});
$$('.links a').forEach(a=>a.addEventListener('click',()=>document.body.classList.remove('menu')));

/* ---------- pages ---------- */
const shop={cat:'all',q:''};
function renderShop(){const q=shop.q.toLowerCase();fill('#shopGrid',P.filter(p=>(shop.cat==='all'||p.cat===shop.cat)&&(p.name+p.desc).toLowerCase().includes(q)));$$('.chips button').forEach(b=>b.classList.toggle('on',b.dataset.id===shop.cat))}
if($('#shopGrid')){
$('#chips').innerHTML=[['all','All']].concat(CATS).map(c=>`<button data-act="filter" data-id="${c[0]}">${c[1]}</button>`).join('');
$('#search').addEventListener('input',e=>{shop.q=e.target.value;renderShop()});
$('#catGrid').innerHTML=CATS.map((c,i)=>{const p=P.find(x=>x.cat===c[0])||P[0];return `<button class="tile t${i}" data-act="filter" data-id="${c[0]}" style="--bg:${p.bg}"><span class="art">${art(p)}</span><span class="nm">${c[1]}</span></button>`}).join('');
renderShop();fill('#newGrid',P.filter(p=>p.tag==='new'));fill('#bestGrid',P.filter(p=>p.tag==='best').slice(0,8));
$('#bundles').innerHTML=BUNDLES.map((b,i)=>{const items=b[2].map(byId);return `<article class="bundle b${i}"><div class="stack">${items.map((p,j)=>`<span style="--r:${(j-1.5)*7}deg">${art(p)}</span>`).join('')}</div><h3>${b[0]}</h3><p>${b[1]}</p><div class="row"><b>${money(items.reduce((s,p)=>s+p.price,0))}</b><button class="btn sm" data-act="bundle" data-i="${i}">Add set</button></div></article>`}).join('');
$('#hero-art').innerHTML=[['notebook','l1'],['pen','l2'],['sticky','l3'],['washi','l4'],['case','l5'],['tumbler','l6']].map((x,i)=>`<span class="h ${x[1]}">${art(P.find(p=>p.type===x[0]))}</span>`).join('');
$('#news').addEventListener('submit',e=>{e.preventDefault();toast('Thank you! Check your inbox soon.');e.target.reset()})}
if($('#pd')){const p=byId(new URLSearchParams(location.search).get('id'))||P[0];document.title=p.name+' | Doodle Days';
$('#pd').innerHTML=`<div class="pic" style="--bg:${p.bg}">${art(p)}</div><div class="det"><p class="hand">${CATS.find(c=>c[0]===p.cat)[1]}</p><h1>${p.name}</h1><b class="price">${money(p.price)}</b><p>${p.desc}</p><ul><li>Cash on Delivery across Pakistan</li><li>Wrapped in tissue, ready to gift</li><li>Free delivery on orders over PKR 5,000</li></ul><div class="qty big"><button id="m" aria-label="Decrease">−</button><span id="n">1</span><button id="pl" aria-label="Increase">+</button></div><button class="btn" id="addN" data-act="add" data-id="${p.id}" data-n="1">Add to cart</button> <button class="ghost wbtn" data-act="wish" data-id="${p.id}">${'♥ Wishlist'}</button></div>`;
let n=1;const set=v=>{n=Math.max(1,v);$('#n').textContent=n;$('#addN').dataset.n=n};$('#m').onclick=()=>set(n-1);$('#pl').onclick=()=>set(n+1);
fill('#related',P.filter(x=>x.cat===p.cat&&x.id!==p.id).concat(P.filter(x=>x.cat!==p.cat)).slice(0,4))}
refresh();
