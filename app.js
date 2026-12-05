(function(){
'use strict';
// Product catalogue: id, name, type, audience, price (INR), emoji, tint
var P=[
[1,'Classic Oxford Shirt','cloth','men',1299,'👔','#c9d8ee'],
[2,'Slim-fit Chinos','cloth','men',1599,'👖','#e6d3b3'],
[3,'Hooded Sweatshirt','cloth','men',1899,'🧥','#cfd8c4'],
[4,'Graphic Cotton Tee','cloth','men',699,'👕','#f1c9c0'],
[5,'Floral Midi Dress','cloth','women',2199,'👗','#f5cfe0'],
[6,'Silk Blend Kurti','cloth','women',1799,'🥻','#f3e0a8'],
[7,'High-rise Jeans','cloth','women',1999,'👖','#b9c9e4'],
[8,'Knit Cardigan','cloth','women',1699,'🧶','#e6cdb8'],
[9,'Dino Print Tee Set','cloth','kids',799,'🦖','#cfe8c8'],
[10,'Denim Dungarees','cloth','kids',1199,'👶','#c3d6ee'],
[11,'Party Frock','cloth','kids',1499,'🎀','#f6d1dc'],
[12,'Cozy Pyjama Set','cloth','kids',899,'🌙','#d9d1f0'],
[13,'Urban Runner Sneakers','shoe','men',2999,'👟','#c9d8ee'],
[14,'Leather Derby Formals','shoe','men',3799,'👞','#d9c3a8'],
[15,'Trail Hiking Boots','shoe','men',4299,'🥾','#cfd8c4'],
[16,'Block Heel Sandals','shoe','women',2499,'👡','#f5cfe0'],
[17,'Stiletto Pumps','shoe','women',2899,'👠','#f1c0c8'],
[18,'Comfort Walk Sneakers','shoe','women',2699,'👟','#e0d8f0'],
[19,'Light-up Kids Sneakers','shoe','kids',1599,'✨','#f3e0a8'],
[20,'School Black Shoes','shoe','kids',1399,'👞','#cfcfcf'],
[21,'Rain Boots','shoe','kids',999,'🥾','#b9e0e6']
].map(function(a){return{id:a[0],name:a[1],type:a[2],aud:a[3],price:a[4],emoji:a[5],tint:a[6]}});
var byId={};P.forEach(function(p){byId[p.id]=p});
var st={type:'all',aud:'all',q:'',sort:'rel'};
var cart={};
var $=function(i){return document.getElementById(i)};
var inr=function(n){return '₹'+n.toLocaleString('en-IN')};
function el(tag,cls,text){var e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e}

// Cart persistence with strict validation (never trust stored data)
try{var raw=JSON.parse(localStorage.getItem('tw_cart2')||'{}');
 Object.keys(raw).forEach(function(k){var q=parseInt(raw[k],10);
  if(valid(k)&&q>0&&q<=10)cart[k]=q})}catch(e){}
function save(){try{localStorage.setItem('tw_cart2',JSON.stringify(cart))}catch(e){}}

function chips(){var box=$('chips');box.textContent='';
 [['all|all','Everything'],['cloth|all','Clothing'],['shoe|all','Shoes'],['all|men','Men'],['all|women','Women'],['all|kids','Kids']].forEach(function(c){
  var b=el('button','chip',c[1]);b.dataset.f=c[0];
  if(c[0]===st.type+'|'+st.aud)b.classList.add('on');box.appendChild(b)});
 var s=el('select');s.id='sort';s.setAttribute('aria-label','Sort');
 [['rel','Featured'],['lo','Price: low to high'],['hi','Price: high to low']].forEach(function(o){
  var op=el('option',null,o[1]);op.value=o[0];if(o[0]===st.sort)op.selected=true;s.appendChild(op)});
 box.appendChild(s)}

function render(){
 var q=st.q.toLowerCase();
 var list=P.filter(function(p){return(st.type==='all'||p.type===st.type)&&(st.aud==='all'||p.aud===st.aud)&&(!q||(p.name+' '+p.aud+' '+p.type).toLowerCase().indexOf(q)>-1)});
 if(st.sort==='lo')list.sort(function(a,b){return a.price-b.price});
 if(st.sort==='hi')list.sort(function(a,b){return b.price-a.price});
 var g=$('grid');g.textContent='';
 $('status').textContent=list.length+' item'+(list.length===1?'':'s');
 if(!list.length){g.appendChild(el('div','empty','No products match your search.'));}
 list.forEach(function(p){
  var c=el('div','card'),im=el('div','img',p.emoji);im.style.background=p.tint;
  var inf=el('div','info');
  inf.appendChild(el('small',null,p.aud+' · '+(p.type==='shoe'?'shoes':'clothing')));
  inf.appendChild(el('div',null,p.name));
  inf.appendChild(el('div','price','From '+inr(p.price)));
  inf.appendChild(el('small',null,'★ '+Q[p.id][2]+' · '+Q[p.id][1]+' quality'));var b=el('button','add','View details & size');b.dataset.view=p.id;inf.appendChild(b);
  c.appendChild(im);c.appendChild(inf);g.appendChild(c)});
 chips()}

function drawCart(){
 var box=$('items');box.textContent='';var total=0,n=0;
 Object.keys(cart).forEach(function(k){var pk=k.split('|'),p=byId[pk[0]],q=cart[k];total+=priceFor(p,pk[1])*q;n+=q;
  var r=el('div','row');r.appendChild(el('div','e',p.emoji));
  var nm=el('div','n',p.name);nm.appendChild(el('div',null,'Size '+pk[1]+' · '+inr(priceFor(p,pk[1]))));nm.lastChild.style.color='var(--muted)';r.appendChild(nm);
  var qq=el('div','q');
  var m=el('button',null,'−');m.dataset.dec=k;var t=el('span',null,' '+q+' ');var a=el('button',null,'+');a.dataset.inc=k;
  qq.appendChild(m);qq.appendChild(t);qq.appendChild(a);r.appendChild(qq);box.appendChild(r)});
 if(!n)box.appendChild(el('div','empty','Your cart is empty.'));
 $('count').textContent=n;$('total').textContent=inr(total)}

function toast(m){var t=$('toast');t.textContent=m;t.classList.add('show');clearTimeout(toast.h);toast.h=setTimeout(function(){t.classList.remove('show')},1800)}
function change(id,d){if(!valid(id))return;var q=(cart[id]||0)+d;
 if(q<=0)delete cart[id];else cart[id]=Math.min(q,10);save();drawCart()}

document.addEventListener('click',function(e){
 var t=e.target.closest('button');if(!t)return;
 if(t.dataset.f){var f=t.dataset.f.split('|');st.type=f[0];st.aud=f[1];render();$('shop').scrollIntoView()}
 else if(t.dataset.view)openModal(parseInt(t.dataset.view,10));
 else if(t.dataset.size){sel.size=t.dataset.size;buildModal(byId[sel.id])}
 else if(t.dataset.mclose)closeModal();
 else if(t.dataset.madd){if(!sel.size){toast('Please select a size first');return}change(sel.id+'|'+sel.size,1);closeModal();toast('Added to cart')}
 else if(t.dataset.buy){if(!sel.size){toast('Please select a size first');return}openPay([[sel.id+'|'+sel.size,1]],false)}
 else if(t.dataset.back)buildModal(byId[sel.id]);
 else if(t.dataset.place)placeOrder();
 else if(t.dataset.pm){pay.method=t.dataset.pm;Array.prototype.forEach.call(document.querySelectorAll('[data-pm]'),function(b){b.classList.toggle('on',b===t)})}
 else if(t.dataset.inc)change(t.dataset.inc,1);
 else if(t.dataset.dec)change(t.dataset.dec,-1);
 else if(t.dataset.go==='shop')$('browse').scrollIntoView();
 else if(t.id==='cartBtn')$('drawer').classList.add('open');
 else if(t.id==='close')$('drawer').classList.remove('open');
 else if(t.id==='theme'){var r=document.documentElement,dark=getComputedStyle(r).colorScheme==='dark';r.dataset.theme=dark?'light':'dark'}
 else if(t.id==='checkout'){if(!Object.keys(cart).length){toast('Cart is empty');return}$('drawer').classList.remove('open');openPay(Object.keys(cart).map(function(k){return[k,cart[k]]}),true)}
});
document.addEventListener('change',function(e){if(e.target.id==='sort'){st.sort=e.target.value;render()}});
$('q').addEventListener('input',function(e){st.q=e.target.value.replace(/[^\w\s\-]/g,'').slice(0,60);render()});

// Quality details: material, grade, rating, care, fit/sole
var Q={1:['100% cotton poplin','Premium',4.5,'Machine wash cold, iron medium','Regular fit, button-down collar'],
2:['97% cotton, 3% elastane','Good',4.2,'Machine wash cold','Slim fit, stretch comfort'],
3:['80% cotton, 20% polyester fleece','Good',4.3,'Machine wash cold, tumble dry low','Relaxed fit, brushed inside'],
4:['100% combed cotton, 180 GSM','Standard',4.0,'Machine wash cold','Regular fit, soft hand-feel'],
5:['Viscose crepe, lined','Premium',4.6,'Hand wash or dry clean','A-line, midi length'],
6:['Silk-cotton blend','Premium',4.4,'Dry clean recommended','Straight fit, side slits'],
7:['98% cotton, 2% elastane denim','Good',4.3,'Wash inside out, cold','High rise, skinny leg'],
8:['Acrylic-wool blend knit','Good',4.1,'Hand wash, dry flat','Relaxed fit, button front'],
9:['100% organic cotton','Premium',4.5,'Machine wash warm','Regular fit, skin-safe dyes'],
10:['Soft cotton denim','Good',4.2,'Machine wash cold','Adjustable straps'],
11:['Net and satin, cotton lining','Good',4.4,'Gentle hand wash','Flared, back zip'],
12:['100% cotton jersey','Standard',4.1,'Machine wash cold','Elastic waist, relaxed fit'],
13:['Mesh upper, EVA foam sole','Good',4.4,'Wipe clean, air dry','Cushioned, flexible sole'],
14:['Full-grain leather, rubber sole','Premium',4.6,'Polish regularly, avoid water','Lace-up, padded insole'],
15:['Waterproof leather, grip-lug sole','Premium',4.5,'Brush off mud, air dry','Ankle support, deep tread'],
16:['Faux leather, TPR sole','Standard',4.0,'Wipe with damp cloth','2-inch block heel, ankle strap'],
17:['Patent PU, leather lining','Good',4.2,'Wipe clean, store in dustbag','3-inch heel, pointed toe'],
18:['Knit upper, memory-foam insole','Good',4.5,'Wipe clean, air dry','Lightweight, all-day comfort'],
19:['Synthetic upper, LED sole','Standard',4.1,'Wipe clean','Velcro strap, rechargeable lights'],
20:['Synthetic leather, rubber sole','Good',4.2,'Wipe clean, polish','Scuff-resistant, easy buckle'],
21:['Natural rubber','Standard',4.3,'Rinse and air dry','Waterproof, pull-on handles']};
var sel={id:0,size:''};
function sizesFor(p){var a=[],i;
 if(p.type==='shoe'){if(p.aud==='kids')return['10C','11C','12C','13C','1Y','2Y','3Y'];
  var lo=p.aud==='men'?6:3,hi=p.aud==='men'?11:8;for(i=lo;i<=hi;i++)a.push(String(i));return a}
 return p.aud==='kids'?['2-3Y','4-5Y','6-7Y','8-9Y']:['S','M','L','XL','XXL']}
var STEP=30;function priceFor(p,s){var i=sizesFor(p).indexOf(s);return p.price+(i>0?i*STEP:0)}
function valid(k){var a=String(k).split('|'),p=byId[parseInt(a[0],10)];return !!p&&sizesFor(p).indexOf(a[1])>-1}
function sizeNote(p,s){
 if(p.type==='cloth'){if(p.aud==='kids')return 'Suitable for age '+s.replace('Y',' years');
  var c={S:36,M:38,L:40,XL:42,XXL:44}[s];if(p.aud==='women')c-=4;
  return (p.aud==='women'?'Bust':'Chest')+' fit: '+c+' in / '+Math.round(c*2.54)+' cm'}
 if(p.aud==='kids')return 'Kids UK size '+s+' (C = child, Y = youth)';
 var n=parseInt(s,10),cm=p.aud==='men'?24.5+(n-6)*.85:22+(n-3)*.85;
 return 'UK '+s+' · foot length about '+cm.toFixed(1)+' cm'}
function openModal(id){var p=byId[id];if(!p)return;sel.id=id;sel.size='';buildModal(p);$('modal').hidden=false}
function closeModal(){$('modal').hidden=true}
function buildModal(p){
 var q=Q[p.id],box=$('mbox');box.textContent='';box.style.gridTemplateColumns='';
 var im=el('div','mimg',p.emoji);im.style.background=p.tint;
 var d=el('div','mdet');
 var x=el('button','ibtn','✕');x.dataset.mclose='1';x.style.float='right';x.setAttribute('aria-label','Close');d.appendChild(x);
 var t=el('h2',null,p.name);t.id='mTitle';d.appendChild(t);
 d.appendChild(el('div','price',sel.size?inr(priceFor(p,sel.size)):'From '+inr(p.price)));
 d.appendChild(el('span','badge',q[1]+' quality'));
 d.appendChild(el('span','stars','  ★ '+q[2]+' / 5'));
 var ul=el('ul','spec');
 [['Material',q[0]],['Fit',q[4]],['Care',q[3]]].forEach(function(r){var li=el('li');li.appendChild(el('b',null,r[0]));li.appendChild(document.createTextNode(r[1]));ul.appendChild(li)});
 d.appendChild(ul);
 d.appendChild(el('h4',null,(p.type==='shoe'?'Select size (UK)':'Select size')+' (+₹30 per size up)'));
 var sz=el('div','sizes');
 sizesFor(p).forEach(function(s){var b=el('button','chip'+(s===sel.size?' on':''),s);b.dataset.size=s;sz.appendChild(b)});
 d.appendChild(sz);
 d.appendChild(el('div','note',sel.size?sizeNote(p,sel.size):'Choose a size to see fit details'));
 var br=el('div','btnrow');var a=el('button','ghost','Add to cart');a.dataset.madd='1';var bn=el('button','cta','Buy now');bn.dataset.buy='1';br.appendChild(a);br.appendChild(bn);d.appendChild(br);
 box.appendChild(im);box.appendChild(d)}
var pay={items:[],method:'upi',fromCart:false};
var PM={upi:'UPI',card:'Card',net:'Net banking',cod:'Cash on delivery'};
function openPay(items,fromCart){pay.items=items;pay.fromCart=fromCart;pay.method='upi';buildPay();$('modal').hidden=false}
function fld(id,label,max,type,ac){var w=el('div','fld');var l=el('label',null,label);l.htmlFor=id;var i=el('input');i.id=id;i.type=type||'text';i.maxLength=max;i.autocomplete=ac||'off';w.appendChild(l);w.appendChild(i);return w}
function payTotal(){var t=0;pay.items.forEach(function(it){var a=it[0].split('|');t+=priceFor(byId[parseInt(a[0],10)],a[1])*it[1]});return t}
function buildPay(){
 var box=$('mbox');box.textContent='';box.style.gridTemplateColumns='';
 var L=el('div','mdet'),R=el('div','mdet');
 var x=el('button','ibtn','✕');x.dataset.mclose='1';x.style.float='right';x.setAttribute('aria-label','Close');L.appendChild(x);
 var h=el('h2',null,'Checkout');h.id='mTitle';L.appendChild(h);
 pay.items.forEach(function(it){var a=it[0].split('|'),p=byId[parseInt(a[0],10)];
  var r=el('div','row');r.appendChild(el('div','e',p.emoji));
  var n=el('div','n',p.name+' × '+it[1]);var s=el('div',null,'Size '+a[1]+' · '+inr(priceFor(p,a[1])*it[1]));s.style.color='var(--muted)';n.appendChild(s);r.appendChild(n);L.appendChild(r)});
 var tr=el('div','row');tr.style.fontWeight='600';tr.appendChild(el('div','n','Total'));tr.appendChild(el('div',null,inr(payTotal())));L.appendChild(tr);
 L.appendChild(el('h4',null,'Payment method'));
 var pm=el('div','sizes');Object.keys(PM).forEach(function(k){var b=el('button','chip'+(k===pay.method?' on':''),PM[k]);b.dataset.pm=k;pm.appendChild(b)});L.appendChild(pm);
 L.appendChild(el('div','note','Demo checkout: no real payment is taken and no card details are collected. A live store passes this step to a secure gateway such as Razorpay or Stripe.'));
 R.appendChild(el('h4',null,'Delivery address'));
 R.appendChild(fld('fName','Full name',60,'text','name'));
 R.appendChild(fld('fPhone','Mobile number (10 digits)',10,'tel','tel'));
 R.appendChild(fld('fPin','PIN code',6,'text','postal-code'));
 R.appendChild(fld('fAddr','Address',200,'text','street-address'));
 var er=el('div','err');er.id='err';R.appendChild(er);
 var br=el('div','btnrow');var bk=el('button','ghost','Back');
 if(pay.fromCart){bk.dataset.mclose='1'}else{bk.dataset.back='1'}
 var pl=el('button','cta','Pay now');pl.dataset.place='1';br.appendChild(bk);br.appendChild(pl);R.appendChild(br);
 box.appendChild(L);box.appendChild(R)}
function placeOrder(){
 var v=function(i){return $(i).value.trim()};
 var e=!/^[A-Za-z .'-]{2,60}$/.test(v('fName'))?'Enter a valid full name.':!/^[6-9]\d{9}$/.test(v('fPhone'))?'Enter a valid 10-digit mobile number.':!/^\d{6}$/.test(v('fPin'))?'Enter a 6-digit PIN code.':(v('fAddr').length<8||v('fAddr').length>200)?'Enter your full address (8 to 200 characters).':'';
 if(e){$('err').textContent=e;return}
 var buf=new Uint32Array(1);crypto.getRandomValues(buf);
 var id='TW'+(10000000+buf[0]%90000000),total=payTotal(),name=v('fName');
 if(pay.fromCart){pay.items.forEach(function(it){delete cart[it[0]]});save();drawCart()}
 var box=$('mbox');box.textContent='';box.style.gridTemplateColumns='1fr';
 var d=el('div','ok');d.appendChild(el('div','big','✅'));
 var h=el('h2',null,'Order placed (demo)');h.id='mTitle';d.appendChild(h);
 d.appendChild(el('p',null,'Thank you, '+name+'! Order '+id+' for '+inr(total)+' via '+PM[pay.method]+'.'));
 d.appendChild(el('p',null,'Estimated delivery in 3 to 5 days.'));
 var b=el('button','cta','Continue shopping');b.dataset.mclose='1';d.appendChild(b);box.appendChild(d)}
$('modal').addEventListener('click',function(e){if(e.target===this)closeModal()});
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeModal()});

render();drawCart();
})();
