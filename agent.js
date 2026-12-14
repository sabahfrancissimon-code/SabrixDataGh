/* ===== Sabrix agent platform + delivery status board =====
   Loaded BEFORE app.js. Nothing here touches app.js state at load time; every function is
   called later by app.js (show, applyAgentUI, snapshots) once the page is ready. */
var S0=null,DLV=null,dlvUnsub=null,dlvTimer=null,lastView='',agModeOn=null,agNet='',agQ='',agDF='all',agOQ='';
const agentLocked=()=>{try{return isAgent&&!!user}catch(e){return false}};

/* ---------- agent pricing: agents pay the normal price unless an agent price is set in admin ---------- */
function agPriced(src){
 if(!src)return src;
 const adj=it=>({...it,price:(+it.agentPrice>0?+it.agentPrice:+it.price)});
 return {...src,categories:(src.categories||[]).map(c=>({...c,items:(c.items||[]).map(adj)})),services:(src.services||[]).map(s=>({...s,items:(s.items||[]).map(adj)}))};
}
const agSync=raw=>agentLocked()?agPriced(raw):raw;

/* ---------- small time helpers ---------- */
const tsMs=x=>{try{return x&&x.toDate?x.toDate().getTime():(x?(Date.parse(x)||0):0)}catch(e){return 0}};
const clk=ms=>ms?new Date(ms).toLocaleTimeString([],{hour:'numeric',minute:'2-digit'}):'';
const durTxt=ms=>{if(!(ms>=0))return'';const s=Math.round(ms/1000);if(s<60)return s+' sec';const m=Math.floor(s/60);if(m<60)return m+' min'+(m<10&&s%60?' '+(s%60)+' sec':'');const h=Math.floor(m/60);return h+'h '+(m%60)+'m'};
const agoTxt=ms=>{if(!(ms>=0))return'';const s=Math.floor(ms/1000);if(s<45)return'just now';const m=Math.round(s/60);if(m<60)return m+' min ago';const h=Math.floor(m/60);if(h<24)return h+(h===1?' hour':' hours')+' ago';const d=Math.floor(h/24);return d+(d===1?' day':' days')+' ago'};
// " · delivered 2:42 PM (took 46 sec)" for an order that has both timestamps
function dlvLine(o){const d=tsMs(o.deliveredAt),c=tsMs(o.created);return d&&c&&d>=c?' · delivered '+clk(d)+' (took '+durTxt(d-c)+')':''}
// Rows for order cards: Placed / Delivered / Took
function dlvRows(o){const d=tsMs(o.deliveredAt),c=tsMs(o.created);if(!d||!c||d<c)return'';return `<div class="mo-kv"><span>Placed</span><b>${esc(clk(c))}</b></div><div class="mo-kv"><span>Delivered</span><b>${esc(clk(d))}</b></div><div class="mo-kv"><span>Took</span><b>${esc(durTxt(d-c))}</b></div>`}

/* ---------- delivery status board (customers and agents) ---------- */
function dlvListen(){
 if(dlvUnsub)return;
 try{dlvUnsub=db.collection('settings').doc('delivery').onSnapshot(d=>{DLV=d.exists?d.data():{};renderDlv()},()=>{DLV={};renderDlv()})}catch(e){}
 clearInterval(dlvTimer);dlvTimer=setInterval(renderDlv,30000);
}
document.addEventListener('DOMContentLoaded',()=>setTimeout(()=>{dlvListen();renderDlv()},0));
// Excellent: last delivery within 5 min. Good: within 60 min. Otherwise (or orders stuck waiting 30+ min): delays.
function dlvLevel(id){
 const n=((DLV||{}).nets||{})[id],w=((DLV||{}).waiting||{})[id],fresh=DLV&&DLV.waitingAt&&Date.now()-tsMs(DLV.waitingAt)<20*60000;
 const waitMs=fresh&&w&&w.count?Date.now()-tsMs(w.oldest):0;
 if(waitMs>30*60000)return{k:'bad',t:'Experiencing delays',pct:12,n,w,waitMs};
 if(!n)return{k:'none',t:'No recent deliveries',pct:0,n,w,waitMs};
 const ms=+n.ms;
 if(ms<=5*60000)return{k:'ok',t:'Excellent',pct:100,n,w,waitMs};
 if(ms<=60*60000)return{k:'mid',t:'Good',pct:55,n,w,waitMs};
 return{k:'bad',t:'Experiencing delays',pct:12,n,w,waitMs};
}
const dlvNets=()=>{try{return(S.categories||[]).filter(c=>c.enabled!==false)}catch(e){return[]}};
function renderDlv(){
 const nets=dlvNets(),now=Date.now();
 const home=document.getElementById('dlvHome'),ag=document.getElementById('agDelivery');
 if(!nets.length)return;
 const logo=c=>c.img?`<img src="${esc(c.img)}" alt="" loading="lazy">`:`<i>${esc((c.name||'?')[0])}</i>`;
 if(home){
  home.innerHTML=`<div class="dlv-head"><b>Delivery status</b><small>Live from our network</small></div>`+nets.map(c=>{const L=dlvLevel(c.id),n=L.n;
   const sub=L.k==='none'?'No recent delivery yet':'Delivered '+agoTxt(now-tsMs(n.deliveredAt))+' · took '+durTxt(+n.ms);
   return `<div class="dlv-row">${logo(c)}<div><b>${esc(c.name)}</b><small>${esc(sub)}</small></div><span class="dlv-tag ${L.k}">${esc(L.t)}</span></div>`}).join('');
 }
 if(ag){
  let best=null;nets.forEach(c=>{const L=dlvLevel(c.id);if(L.n&&(!best||tsMs(L.n.deliveredAt)>tsMs(best.L.n.deliveredAt)))best={c,L}});
  let head='';
  if(best){const n=best.L.n,L=best.L,wt=L.w&&L.w.count&&L.waitMs>0?`<p class="dlv-wait">${L.w.count} waiting now · oldest ${esc(durTxt(L.waitMs))}</p>`:'';
   const title=L.k==='ok'?'Deliveries are fast':L.k==='mid'?'Deliveries are normal':'Delays reported';
   head=`<div class="dlv-last"><div class="dlv-last-top">${logo(best.c)}<span>${esc(best.c.name)} delivery</span><em>Delivered ${esc(agoTxt(now-tsMs(n.deliveredAt)))}</em></div><h3>${title}</h3><p>Last delivery took <b>${esc(durTxt(+n.ms))}</b></p><p>Placed ${esc(clk(tsMs(n.placedAt)))} → Delivered ${esc(clk(tsMs(n.deliveredAt)))}</p>${wt}</div>`;
  }else head='<div class="dlv-last"><h3>No deliveries recorded yet</h3><p>Delivery times appear here after the next order is delivered.</p></div>';
  ag.innerHTML=`<div class="dlv-head"><b>Delivery Status</b></div>${head}<div class="dlv-sub">Gateway strength</div>`+nets.map(c=>{const L=dlvLevel(c.id),n=L.n;
   return `<div class="dlv-gw"><div class="dlv-gw-top">${logo(c)}<b>${esc(c.name)}</b><small>${n?'Last delivery took '+esc(durTxt(+n.ms))+' · '+esc(agoTxt(now-tsMs(n.deliveredAt))):'No recent delivery'}</small></div><div class="dlv-bar"><span class="${L.k}" style="width:${L.pct}%"></span></div><em class="${L.k}">${esc(L.t)}</em></div>`}).join('');
 }
}

/* ---------- agent mode: customer site is replaced by the agent platform ---------- */
function agRoute(v){
 const L=agentLocked();
 if(['agdata','agorders','agshop'].includes(v)&&!L)return'home';
 if(L&&(v==='home'||v==='track'||v==='agent'))return(v==='home'&&(lastView==='buy'||lastView==='checkout'))?'agdata':'agentdash';
 return v;
}
function agNavSync(v){
 lastView=v;
 document.querySelectorAll('.ag-nav button').forEach(b=>{const d=b.dataset.v;b.classList.toggle('on',d===v||(d==='agdata'&&(v==='buy'||v==='checkout')))});
}
function agModeSync(on){
 const root=document.documentElement;root.classList.remove('boot-agent');
 try{localStorage.sabrixAgent=on?'1':'0'}catch(e){}
 if(on===agModeOn)return;agModeOn=on;
 root.classList.toggle('agent-mode',on);
 document.querySelectorAll('.ag-only').forEach(e=>e.classList.toggle('hide',!on));
 document.querySelectorAll('.cu-only').forEach(e=>e.classList.toggle('hide',on));
 if(!S0)S0=S;
 S=agSync(S0);applyS();
 renderDlv();
 const vis=a=>a.some(x=>{const e=document.getElementById('v-'+x);return e&&!e.classList.contains('hide')});
 if(on&&vis(['home','auth','agent']))show('agentdash');
 if(!on&&vis(['agentdash','agdata','agorders','agshop']))show('home');
}

/* ---------- agent registration: payment details card ---------- */
function drawAgentPay(b,ag,pay,st){
 const fee=(+pay.fee||0).toFixed(2),cp=(t,l)=>`<button type="button" class="pay-copy" data-copy="${esc(t)}">${l||'Copy'}</button>`;
 b.innerHTML=`<div class="pay-card card">
  <h2>Payment details</h2>
  <div class="pay-warn"><b>IMPORTANT — USE YOUR REFERENCE</b><p>Type the reference below in the <b>reference / narration</b> box when you send the money. Without it we cannot match your payment to your account.</p></div>
  <div class="pay-ref"><small>YOUR REFERENCE</small><strong>${esc(ag.code)}</strong>${cp(ag.code,'Copy reference')}</div>
  <div class="pay-rows">
   <div><span>Account name</span><b>${esc(pay.name)}</b>${cp(pay.name)}</div>
   <div><span>MoMo number</span><b>${esc(pay.number)}</b>${cp(pay.number)}</div>
   <div><span>Amount</span><b>GH₵${fee}</b>${cp(fee)}</div>
  </div>
  ${st==='applied'
   ?`<button id="agPaid" type="button" class="pay-go">I have sent the money</button><small class="field-hint">Only tap this after the money has left your phone. We will check your reference and approve you.</small>`
   :`<div class="pay-wait"><span class="pay-spin"></span><div><b>Thank you! We are checking your payment</b><small>This page updates by itself as soon as you are approved.</small></div></div>`}
 </div>`;
 b.querySelectorAll('[data-copy]').forEach(x=>x.onclick=()=>{const t=x.textContent;copyBtn(x.dataset.copy,x);setTimeout(()=>{x.textContent=t},1600)});
 const g=document.getElementById('agPaid');
 if(g)g.onclick=async()=>{try{g.disabled=true;agInfo=await callAuth('agentPaid',{});drawAgentPage(agInfo.agent.status)}catch(e){toast(e.message);g.disabled=false}};
}

/* ---------- agent: Data bundles page ---------- */
const agTodayCount=()=>{const t=new Date();t.setHours(0,0,0,0);try{return AO.filter(d=>tsMs(d.data().created)>=t.getTime()&&d.data().status!=='pending').length}catch(e){return 0}};
function drawAgData(){
 const box=document.getElementById('agDataBody'),cats=dlvNets();
 if(!cats.length){box.innerHTML='<div class="card"><p class="s">Loading bundles…</p></div>';return}
 if(!agNet||!cats.find(c=>c.id===agNet))agNet=cats[0].id;
 box.innerHTML=`<div class="agd-top"><div><small>Wallet Balance</small><b>GH₵${(+walletBalance||0).toFixed(2)}</b></div><div><small>Orders Today</small><b>${agTodayCount()}</b></div></div>
 <div class="agd-nets">${cats.map(n=>{const L=dlvLevel(n.id);return `<button type="button" class="agd-net ${n.id===agNet?'on':''}" data-n="${esc(n.id)}">${n.img?`<img src="${esc(n.img)}" alt="">`:''}<span>${esc(n.name)}</span><em class="${L.k==='bad'?'bad':'ok'}">${L.k==='bad'?'Delays':'Live'}</em></button>`}).join('')}</div>
 <input id="agSearch" type="search" placeholder="🔍 Search packages…" value="${esc(agQ)}" autocomplete="off">
 <div class="agd-grid" id="agdGrid"></div>`;
 box.querySelectorAll('.agd-net').forEach(b=>b.onclick=()=>{agNet=b.dataset.n;agQ='';drawAgData()});
 document.getElementById('agSearch').oninput=e=>{agQ=e.target.value;agGrid()};
 agGrid();
}
function agGrid(){
 const c=dlvNets().find(x=>x.id===agNet),g=document.getElementById('agdGrid');if(!c||!g)return;
 const q=agQ.trim().toLowerCase();
 const l=(c.items||[]).map((x,i)=>({x,i})).filter(o=>+o.x.price>0&&o.x.off!==true&&(!q||String(o.x.label).toLowerCase().includes(q)));
 g.innerHTML=l.length?l.map(o=>`<div class="agd-card">${c.img?`<img src="${esc(c.img)}" alt="">`:''}<small>${esc(c.name)}</small><b>${esc(o.x.label)}</b><strong>GH₵${(+o.x.price).toFixed(2)}</strong><button type="button" data-i="${o.i}">Buy Now</button></div>`).join(''):'<p class="s">No packages found.</p>';
 g.querySelectorAll('button').forEach(b=>b.onclick=()=>agBuy(c.id,+b.dataset.i));
}
function agBuy(netId,i){
 pick(netId);
 setTimeout(()=>{const el=document.querySelectorAll('#sizes .sz')[i];if(el){sel(el,i);const b=document.getElementById('ben');if(b)b.focus()}},0);
}

/* ---------- agent: Order history with delivery times ---------- */
function drawAgOrders(){
 const box=document.getElementById('agOrdBody');
 box.innerHTML=`<div id="agOrdStats"></div>
 <div class="ago-chips">${[['all','All'],['today','Today'],['yest','Yest.'],['week','Week'],['month','Month']].map(f=>`<button type="button" data-f="${f[0]}" class="${f[0]===agDF?'on':''}">${f[1]}</button>`).join('')}</div>
 <label for="agOrdQ" class="ago-lbl">Search by phone</label>
 <input id="agOrdQ" inputmode="numeric" placeholder="Enter phone number" value="${esc(agOQ)}" autocomplete="off">
 <div id="agOrdList"></div>`;
 box.querySelectorAll('.ago-chips button').forEach(b=>b.onclick=()=>{agDF=b.dataset.f;box.querySelectorAll('.ago-chips button').forEach(x=>x.classList.toggle('on',x===b));agOrdList()});
 document.getElementById('agOrdQ').oninput=e=>{agOQ=e.target.value;agOrdList()};
 agOrdList();
}
function agOrdList(){
 const L=document.getElementById('agOrdList');if(!L)return;
 const day=864e5,t0=new Date();t0.setHours(0,0,0,0);const T=t0.getTime();
 const from={all:0,today:T,yest:T-day,week:T-6*day,month:T-29*day}[agDF]||0,to=agDF==='yest'?T:Infinity;
 const q=agOQ.replace(/\D/g,'');
 let all=[];try{all=AO.map(d=>({id:d.id,...d.data()}))}catch(e){}
 all=all.filter(o=>o.status!=='pending'&&(o.kind||'data')!==undefined);
 const l=all.filter(o=>{const c=tsMs(o.created);return c>=from&&c<to&&(!q||String(o.phone||'').includes(q)||String(o.buyerPhone||'').includes(q))});
 const cnt=s=>l.filter(o=>o.status===s).length,sum=l.reduce((a,o)=>a+(o.status==='failed'?0:(+o.price||0)),0),gb=l.filter(o=>o.status==='delivered').reduce((a,o)=>a+(+o.gb||0),0);
 const ST=document.getElementById('agOrdStats');
 if(ST)ST.innerHTML=`<div class="ago-stats"><div><b>${l.length}</b><small>Total Orders</small></div><div class="hi"><b>₵${sum.toFixed(2)}</b><small>Total Amount</small></div><div><b>${gb} GB</b><small>Total Data</small></div></div>
 <div class="ago-tiles"><div><b>${cnt('processing')}</b><small>Processing</small></div><div><b>${cnt('delivered')}</b><small>Completed</small></div><div><b>${cnt('failed')}</b><small>Failed</small></div><div><b>${l.filter(o=>o.refunded===true).length}</b><small>Refunded</small></div></div>`;
 const wa=(typeof S!=='undefined'&&S.whatsapp)?String(S.whatsapp).replace(/\D/g,''):'';
 L.innerHTML=l.length?l.map(o=>{const c=tsMs(o.created),d=tsMs(o.deliveredAt),full=x=>x?new Date(x).toLocaleString([],{month:'short',day:'numeric',year:'numeric',hour:'numeric',minute:'2-digit'}):'';
  const msg=encodeURIComponent('Hello, I have an issue with order '+o.id+' ('+(o.netName||'')+' '+(o.label||'')+' to '+(o.phone||'')+')');
  return `<div class="mo agoc"><div class="mo-top"><div><b>${esc(o.netName||'')} ${esc(o.label||'')}</b><br><small>${esc(o.phone||'')}</small></div><span class="pill ${pc(o.status)}">${esc(o.status==='delivered'?'Completed':o.status||'')}</span></div>
  <div class="mo-kv"><span>Order Date</span><b>${esc(full(c))}</b></div>${d&&d>=c?`<div class="mo-kv"><span>Delivered</span><b>${esc(full(d))}</b></div><div class="mo-kv"><span>Took</span><b>${esc(durTxt(d-c))}</b></div>`:''}
  ${o.gb?`<div class="mo-kv"><span>Data Bundle</span><b>${esc(o.label||'')}</b></div>`:''}<div class="mo-kv"><span>Amount</span><b>GH₵${(+o.price||0).toFixed(2)}</b></div>
  <div class="mo-kv"><span>Order ID</span><small style="word-break:break-all">${esc(o.id)}</small></div>
  ${wa?`<a class="mo-btn ago-complain" target="_blank" rel="noopener" href="https://wa.me/${wa}?text=${msg}">Complain</a>`:''}</div>`}).join(''):'<div class="card"><p class="s">No orders found for this filter.</p></div>';
}

/* ---------- agent: Shop (vouchers, Netflix, numbers, boosts) ---------- */
function drawAgShop(){if(typeof renderSvcs==='function')renderSvcs()}
