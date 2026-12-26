/* delivery time */
function dur(s){s=Math.max(1,Math.round(s));const h=Math.floor(s/3600),m=Math.floor(s%3600/60);return (h?h+'h ':'')+(m?m+'m ':'')+(s%60)+'s'}
function tookTxt(o){const t=x=>x&&x.toDate?x.toDate().getTime():(x?+new Date(x):0),d=t(o.deliveredAt),c=t(o.created);return o.status==='delivered'&&d&&c?dur((d-c)/1000):''}
let custMode=localStorage.custMode==='1',pushDone=false;
let GWERR=false;
function setCust(v){custMode=v;v?localStorage.custMode='1':localStorage.removeItem('custMode');applyAgentUI()}
function toCustomer(){setCust(true);agClose();show('home')}
function agLogout(){agClose();auth.signOut().then(()=>{show('home');toast('Signed out')}).catch(()=>toast('Could not sign out. Try again.'))}
function agProfileCard(){const b=$('agProfileCard');if(!b)return;if(!(isAgent&&user&&!custMode)){b.innerHTML='';return}const p=agProf||{},f=(id,l,v)=>`<label>${l}<input id="${id}" value="${esc(v||'')}"></label>`;
 b.innerHTML=`<div class="ap"><div class="ap-h"><i>${agi('badge-check')}</i><h2>${esc(p.fullName||'Agent')}</h2><small>Agent · ${esc(p.code||'')} · GH₵${(+walletBalance||0).toFixed(2)}</small></div>${f('apName','Full name',p.fullName)}${f('apUser','Username',p.username)}${f('apPhone','Phone',p.phone)}${f('apTown','Town',p.town)}<button type="button" onclick="agSaveProfile()">Save changes</button><button type="button" onclick="agLogout()">Log out</button><button type="button" class="danger" onclick="agDeleteAccount()">Delete account</button></div>`}
async function agSaveProfile(){const v=i=>$(i).value.trim();try{const r=await callAuth('agentUpdateProfile',{fullName:v('apName'),username:v('apUser'),phone:v('apPhone'),town:v('apTown')});agProf=r.agent;agProfileCard();renderDrawer();toast('Profile saved')}catch(e){toast(e.message)}}
async function agDeleteAccount(){if(Date.now()-new Date(auth.currentUser.metadata.lastSignInTime)>240000)return toast('For safety, log out, log in again, then delete');if(!confirm('Delete your account permanently? This cannot be undone.'))return;try{await callAuth('agentDelete',{});await auth.currentUser.delete();toast('Account deleted')}catch(e){toast(e.message)}}
let NT=[],NTAB='all',NSET=null;
const nIcon=t=>/Balance|Withdraw/.test(t)?'wallet':/Order/.test(t)?'package':/Support|Complaint/.test(t)?'message-circle':'bell';
const nDate=s=>{try{return new Date(s).toLocaleString([], {day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit'})}catch(e){return''}};
async function agNotes(){const o=$('agNotes');if(o){o.remove();return}const b=document.createElement('div');b.id='agNotes';document.body.appendChild(b);b.innerHTML='<p style="padding:20px">Loading…</p>';try{const r=await callAuth('agentNotes',{});NT=r.items||[];NSET={smsOff:r.smsOff,pushOff:r.pushOff};NTAB='all';ntDraw()}catch(e){b.remove();toast(e.message)}}
function ntDraw(set){const b=$('agNotes');if(!b)return;const un=NT.filter(n=>!n.read).length,l=NTAB==='unread'?NT.filter(n=>!n.read):NT;
 if(set){b.innerHTML=`<div class="nt-h"><b>Notification settings</b><button type="button" onclick="ntDraw()">✕</button></div><label class="nt-set"><input type="checkbox" id="ntSms" ${NSET.smsOff?'':'checked'} onchange="ntPrefs()"> Text (SMS) notifications</label><label class="nt-set"><input type="checkbox" id="ntPush" ${NSET.pushOff?'':'checked'} onchange="ntPrefs()"> Notifications on this device</label><p class="s" style="padding:0 16px 16px">Turn these off if you do not want texts or phone alerts. You will still see everything in this list.</p>`;return}
 b.innerHTML=`<div class="nt-h"><span class="nt-b">${agi('bell')}</span><div><b>Notifications</b><small>${un} unread</small></div><button type="button" class="nt-l" onclick="ntAct('readAll')">✓ Mark all read</button><button type="button" class="nt-l nt-r" onclick="ntAct('clear')">🗑 Clear all</button><button type="button" onclick="ntDraw(1)" aria-label="Settings">⚙</button><button type="button" onclick="$('agNotes').remove()" aria-label="Close">✕</button></div>
 <div class="nt-tabs"><button type="button" class="${NTAB==='all'?'on':''}" onclick="NTAB='all';ntDraw()">All (${NT.length})</button><button type="button" class="${NTAB==='unread'?'on':''}" onclick="NTAB='unread';ntDraw()">Unread (${un})</button></div>
 <div class="nt-list">${l.map(n=>`<div class="nt-i ${n.read?'':'unread'}" onclick="ntOpen('${n.id}')"><span class="nt-ic">${agi(nIcon(n.title))}</span><div><b>${esc(n.title)}</b><p>${esc(n.text)}</p><small>${esc(nDate(n.at))}</small></div><span class="nt-x">${n.read?'':'<i class="dot"></i>'}<button type="button" onclick="event.stopPropagation();ntAct('delete','${n.id}')" aria-label="Delete">🗑</button></span></div>`).join('')||'<p class="s" style="padding:24px;text-align:center">No notifications</p>'}</div>`}
async function ntAct(act,id){try{await callAuth('agentNotesAction',{action:act,id});if(act==='readAll')NT=NT.map(n=>({...n,read:true}));else if(act==='clear')NT=[];else if(act==='delete')NT=NT.filter(n=>n.id!==id);else if(act==='read')NT=NT.map(n=>n.id===id?{...n,read:true}:n);ntDraw()}catch(e){toast(e.message)}}
function ntOpen(id){const n=NT.find(x=>x.id===id);if(!n)return;if(!n.read)ntAct('read',id);if(/Support|Complaint/.test(n.title)){$('agNotes').remove();show('support')}}
async function ntPrefs(){NSET={smsOff:!$('ntSms').checked,pushOff:!$('ntPush').checked};try{await callAuth('agentNotePrefs',NSET);toast('Saved')}catch(e){toast(e.message)}}
function agContent(){const g=document.querySelector('#v-agentdash .agd-grid');if(!g)return;let n=$('agNotice');if(!n){n=document.createElement('div');n.id='agNotice';n.className='ag-panel';g.prepend(n)}n.textContent=S.agentNotice||'';n.classList.toggle('hide',!S.agentNotice);document.querySelectorAll('#agSlides h3').forEach((h,i)=>{const t=S['agentSlide'+(i+1)];if(t)h.textContent=t});const w=document.querySelector('#agHello .ag-sub');if(w&&S.agentWelcome)w.textContent=S.agentWelcome}
firebase.initializeApp(FIREBASE_CONFIG);
const auth=firebase.auth(),db=firebase.firestore(),fn={httpsCallable:callApi};
const $=i=>document.getElementById(i);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let S=DEFAULTS,cat,item,user,unsubs=[];
const mergeS=d=>({...DEFAULTS,...d,services:typeof mergeServices==='function'?mergeServices(d.services):(Array.isArray(d.services)?d.services:[])});
const ico=s=>s.img?`<img src="${esc(s.img)}" alt="">`:esc(s.icon||'✨'),hi=s=>s.img?' has-img':'';
const pf=x=>(isAgent&&+x.agentPrice>0)?+x.agentPrice:+x.price;
const okItem=x=>+x.price>0&&x.off!==true;
const svcCat=id=>{const s=(S.services||[]).find(x=>x.id===id);return s?{id:s.id,name:s.name,code:'',img:s.img||'',svc:true,items:(s.items||[]).filter(x=>x.label)}:null};
function renderSvcs(){const l=(S.services||[]).filter(s=>s.enabled!==false).concat((((S.smm||{}).items||[]).length&&!(S.smm||{}).hidden)?[{id:'boost',name:'Social Media Boost',tagline:'Followers, likes & views',icon:'🚀',img:'img/boost.webp',available:boostOn()}]:[]);$('svcHead').classList.toggle('hide',!l.length);$('svcs').innerHTML=l.map(s=>{const a=s.available===true;return`<div class="net ${a?'':'off'}" onclick="openSvc('${esc(s.id)}')"><div class="net-media">${s.img?`<img src="${esc(s.img)}" alt="${esc(s.name)}" loading="lazy" decoding="async">`:`<div class="ph" style="font-size:3.6rem">${esc(s.icon||'✨')}</div>`}</div><span>${esc(s.name)}</span>${a?'<em class="ribbon">NEW</em>':''}<small class="net-caption" style="${a?'':'color:#a8620a'}">${a?'Tap to order':'Not available yet'}</small></div>`}).join('')}
function openSvc(id){if(id==='boost'&&boostOn())return openBoost();const s=(S.services||[]).find(x=>x.id===id)||(id==='boost'?{id:'boost',name:'Social Media Boost',icon:'🚀',img:'img/boost.webp',colors:['#FF4F00','#ec4899'],available:false,note:''}:null);if(!s)return;const c=svcCat(id);
 if(s.available===true&&c&&c.items.some(okItem))return pick(id);
 const g=s.colors||['#0fa968','#06784a'];
 $('svcPage').innerHTML=`<div class="svc-ic${hi(s)}" style="--g1:${esc(g[0])};--g2:${esc(g[1])}">${ico(s)}</div><h1>${esc(s.name)}</h1><span class="svc-tag soon">Not available right now</span><p>${esc(s.note||'This product is not available at the moment. Please wait, we will make it available very soon.')}</p><div class="row"><a class="ghost" style="padding:12px 20px;border-radius:14px;border:1px solid var(--bd)" href="https://wa.me/${esc(String(S.whatsapp||'').replace(/\D/g,''))}?text=${encodeURIComponent('Hello, please notify me when '+s.name+' is available')}" target="_blank" rel="noopener">💬 Notify me on WhatsApp</a><button type="button" onclick="show('home')">Back to home</button></div>`;show('service')}
let boostCat=null,bSel=null,bPlat='all';
const boostOn=()=>{const m=S.smm||{};return m.enabled===true&&+m.usdRate>0&&(m.items||[]).some(x=>x.on!==false)};
const boostPrice=(it,q)=>Math.max(1,Math.ceil((+it.rate/1000)*q*(1+(+S.smm.markup||0)/100)*(+S.smm.usdRate)*100)/100);
const platOf=id=>SMM_PLATFORMS.find(p=>p.id===id)||{id:'other',n:'More'};
const logoHTML=id=>{const c=((S.smm||{}).logos||{})[id];return c?`<img src="${esc(c)}" alt="" loading="lazy" decoding="async">`:(SMM_LOGO_SVG[id]||SMM_LOGO_SVG.other)};
const bItems=()=>((S.smm||{}).items||[]).filter(x=>x.on!==false);
const HINTS={instagram:'Instagram profile or post link',facebook:'Facebook page or post link',tiktok:'TikTok profile or video link',youtube:'YouTube channel or video link',twitter:'Twitter / X profile or post link',spotify:'Spotify track, artist or playlist link',snapchat:'Snapchat profile link',linkedin:'LinkedIn profile or page link',telegram:'Telegram channel or group link',discord:'Discord invite link',twitch:'Twitch channel link',soundcloud:'SoundCloud track or profile link'};
function openBoost(){bPlat='all';bSel=null;$('bfSearch').value='';$('bfLink').value='';renderPlat();fillCat();show('boost')}
function renderPlat(){const have=new Set(bItems().map(x=>x.platform||'other'));const t=[{id:'all',n:'All'}].concat(SMM_PLATFORMS.filter(p=>have.has(p.id))).concat(have.has('other')?[{id:'other',n:'More'}]:[]);$('platGrid').innerHTML=t.map(p=>`<button type="button" class="plat2 ${bPlat===p.id?'on':''}" onclick="pickPlat('${p.id}')"><span class="pl">${logoHTML(p.id)}</span><b>${esc(p.n)}</b></button>`).join('')}
function pickPlat(id){bPlat=id;renderPlat();fillCat()}
function bFiltered(){const q=$('bfSearch').value.trim().toLowerCase();return bItems().filter(x=>(bPlat==='all'||(x.platform||'other')===bPlat)&&(!q||(x.name+' '+(x.category||'')).toLowerCase().includes(q)))}
const catOf=x=>x.category||platOf(x.platform||'other').n;
function fillCat(){const cats=[...new Set(bFiltered().map(catOf))];$('bfCat').innerHTML=cats.map(c=>`<option>${esc(c)}</option>`).join('')||'<option value="">No services found</option>';fillSvc()}
function fillSvc(){const c=$('bfCat').value;$('bfSvc').innerHTML=bFiltered().filter(x=>catOf(x)===c).map(x=>`<option value="${esc(x.id)}">${esc(x.id)} - ${esc(x.name)}</option>`).join('');chooseSvc()}
function chooseSvc(){bSel=bItems().find(x=>String(x.id)===String($('bfSvc').value))||null;if(!bSel){$('bfOv').innerHTML='';$('bfQty').value='';$('bfPrice').value='';$('bfRange').textContent='';$('bfHint').textContent='';return}
 $('bfOv').innerHTML=`<b>Service overview</b><div class="ovg"><div><small>Price per 1000</small><strong>GH₵${boostPrice(bSel,1000).toFixed(2)}</strong></div><div><small>Refill</small><strong>${bSel.refill?'Yes ♻️':'No'}</strong></div><div><small>Minimum</small><strong>${bSel.min}</strong></div><div><small>Maximum</small><strong>${bSel.max}</strong></div></div>`;
 $('bfQty').value=bSel.min;$('bfRange').textContent='Min: '+bSel.min+' - Max: '+bSel.max;$('bfHint').textContent='Required format: '+(HINTS[bSel.platform]||'Link to your page or post');bfUpdate()}
function bfQuick(n){if(!bSel)return;$('bfQty').value=n==='min'?bSel.min:Math.min(n,bSel.max);bfUpdate()}
function bfUpdate(){if(!bSel)return;const q=Math.floor(+$('bfQty').value);$('bfPrice').value=(q>=+bSel.min&&q<=+bSel.max)?'GH₵'+boostPrice(bSel,q).toFixed(2):''}
function bfGo(){if(!bSel)return toast('Choose a service first');const link=$('bfLink').value.trim(),q=Math.floor(+$('bfQty').value);if(!/^https?:\/\/\S{4,}$/i.test(link))return toast('Paste the full link starting with https://');if(!(q>=+bSel.min&&q<=+bSel.max))return toast('Quantity must be between '+bSel.min+' and '+bSel.max);boostCat={id:'smm',name:'Social Boost',svc:true,smm:true,img:'',items:[{label:bSel.name.slice(0,70)+' ×'+q,price:boostPrice(bSel,q),gb:0,smmService:bSel.id,smmQty:q,smmLink:link}]};pick('smm');sel(document.querySelector('#sizes .sz'),0);gaEvent('begin_boost',{service:bSel.name})}
/* ---------- My Orders: works for guests (this device) and logged-in customers ---------- */
const allIds=()=>{try{return JSON.parse(localStorage.allIds||'[]')}catch(e){return[]}};
function myCard(o){const price=(+o.price||0).toFixed(2);let x='';
 if(o.voucherPin)x+=`<div class="mo-kv"><span>PIN</span><code>${esc(o.voucherPin)}</code></div><div class="mo-kv"><span>Serial</span><code>${esc(o.voucherSerial||'')}</code></div>`;
 if(o.vnPhone)x+=`<div class="mo-kv"><span>Number</span><code>${esc(o.vnPhone)}</code></div><div class="mo-kv"><span>SMS code</span><code>${esc(o.vnCode||'waiting…')}</code></div>`;
 if(o.smmOrderId)x+=`<div class="mo-kv"><span>Boost status</span><b>${esc(o.smmStatus||'Pending')}</b></div>${o.smmRemains?`<div class="mo-kv"><span>Remaining</span><b>${esc(o.smmRemains)}</b></div>`:''}`;
 return`<div class="mo"><div class="mo-top"><div><b>${esc(o.netName||'')} ${esc(o.label||'')}</b><br><small>${esc(fmtDate(o.created))}</small></div><span class="pill ${pc(o.status)}">${esc(o.status||'')}</span></div><div class="mo-kv"><span>Amount</span><b>GH₵${price}</b></div><div class="mo-kv"><span>Number</span><b>${esc(o.phone||'')}</b></div>${tookTxt(o)?`<div class="mo-kv"><span>Delivery time</span><b>${tookTxt(o)}</b></div>`:''}${x}<div class="mo-kv"><span>Tracking ID</span><small style="word-break:break-all">${esc(o.id)}</small></div><button type="button" class="mo-btn" onclick="myTrack('${esc(o.id)}')">Track this order</button></div>`}
function myTrack(id){$('tid').value=id;show('track');track()}
async function loadMy(){const box=$('myList');box.innerHTML='<p class="s" style="margin-top:14px">Loading your orders…</p>';const map=new Map();
 (typeof orderDocs!=='undefined'?orderDocs:[]).forEach(d=>map.set(d.id,{id:d.id,...d.data()}));
 const ids=allIds().filter(i=>!map.has(i)).slice(0,40);
 await Promise.all(ids.map(i=>db.collection('orders').doc(i).get().then(d=>{if(d.exists)map.set(i,{id:i,...d.data()})}).catch(()=>{})));
 const l=[...map.values()].sort((a,b)=>{const t=o=>{const c=o.created;return c&&c.toDate?c.toDate().getTime():(c?+new Date(c):0)};return t(b)-t(a)});
 box.innerHTML=l.length?l.map(myCard).join(''):'<div class="card" style="margin-top:14px"><p class="s">No orders on this device yet. Orders you place appear here automatically, even without an account. You can also search by your phone number above.</p></div>'}
async function myFind(){const q=$('myQ').value.trim();if(!q)return;const box=$('myList');box.innerHTML='<p class="s" style="margin-top:14px">Searching…</p>';
 try{if(/^0\d{9}$/.test(q)){const r=await callPublic('trackByPhone',{phone:q});const l=(r&&r.orders)||[];box.innerHTML=l.length?l.map(myCard).join(''):'<p class="s" style="margin-top:14px">No recent orders found for this number.</p>'}
 else{const d=await db.collection('orders').doc(q).get();box.innerHTML=d.exists?myCard({id:q,...d.data()}):'<p class="s" style="margin-top:14px">No order found with that tracking ID.</p>'}}
 catch(e){box.innerHTML='<p class="s" style="margin-top:14px">We could not search right now. Check your internet and try again.</p>'}}
let smTimer=null;
function showSmm(dd,id){const on=!!dd.smmOrderId;$('bBox').classList.toggle('hide',!on);clearInterval(smTimer);if(!on)return;$('bStat').textContent=dd.smmStatus||'Pending';$('bRem').textContent=dd.smmRemains||'—';if(dd.status==='processing')smTimer=setInterval(()=>callPublic('smmCheck',{orderId:id}).catch(()=>{}),20000)}
const SMM_DONE={processing:{s:'Your boost order has been sent. It usually starts within minutes and can take a few hours to finish.',pill:'Boost in progress…'},delivered:{t:'Boost delivered',s:'Your order is complete. Thank you!',pill:'Delivered ✅'}};
function buyText(){const v=cat&&cat.svc,q=x=>document.querySelector('#v-buy '+x);q('.eyebrow').textContent=v?'SELECTED SERVICE':'SELECTED NETWORK';q('.buy-options h2').textContent=v?'Choose an option':'Data size';q('.product-phone label').textContent=v?'Your WhatsApp / phone number *':'Beneficiary phone number *';q('.product-phone .field-hint').textContent=v?'We will deliver your order to this number.':'Enter the number that should receive the data bundle.';q('.back-link').textContent=v?'← Back':'← Back to networks';if(cat&&cat.smm){q('.eyebrow').textContent='SOCIAL BOOST';q('.buy-options h2').textContent='Your order';q('.product-phone label').textContent='Your phone number *';q('.product-phone .field-hint').textContent='We send order updates to this number.'}}
const SVC_DONE={processing:{s:'Your order is being prepared. We will send it to your number shortly.',pill:'Preparing your order…'},delivered:{t:'Order delivered',s:'Your order has been delivered. Check your phone or WhatsApp.',pill:'Delivered ✅'}};

let toastTimer;
let wdRows=[],rerenderActivity=null,wdId=null,wdIdAmt=0,wdBusy=false,wdAccount=null,wdCanVerify=true,wdEmailHint='',wdSetupMode=false,wdResendAt=0,wdPoll=0,wdInfo={min:5,fee:0};
let doneUnsub=null,doneFailed=false,orderRef=null,orderSig='',orderCreated=false,payBusy=false;
const toast=t=>{const e=$('toast');e.textContent=t;e.style.display='block';clearTimeout(toastTimer);toastTimer=setTimeout(()=>e.style.display='none',4500)};
const rec=()=>{try{return JSON.parse(localStorage.ids||'[]')}catch(e){return[]}};
const recent=()=>{$('recent').innerHTML=rec().length?'<p class="s">Your recent orders</p>'+rec().map(i=>`<button class="ghost" style="margin:0 6px 6px 0" onclick="$('tid').value='${i}';track()">${i.slice(0,6)}…</button>`).join(''):''};
const show=v=>{if(v==='home'&&isAgent&&user&&!storeMode&&!custMode)v='agentdash';if(v==='agentmsg'&&!isAgent)v=user?'agent':'auth';clearInterval(chatTimer);if(v==='agentmsg'){setTimeout(loadChat,0);chatTimer=setInterval(loadChat,8000)}if(v==='agentdash'&&!isAgent)v=user?'agent':'auth';if(v==='agent'&&isAgent)v='agentdash';if(v==='agorders'&&!isAgent)v=user?'agent':'auth';agChrome(v);if(v==='account')agProfileCard();if(v==='support'){if(!user)v='auth';else setTimeout(supLoad,0)}if(v==='wallet'&&typeof depPoll==='function'&&$('topBtn'))depPoll();if(v==='my')setTimeout(loadMy,0);if(v==='agent')setTimeout(loadAgentPage,0);if(v==='agorders')setTimeout(renderOrdersPage,0);clearInterval(agentTimer);if(v==='agentdash'){renderAgent();agentTimer=setInterval(tickAgent,1000)}if(v!=='done'&&doneUnsub){doneUnsub();doneUnsub=null}if((v==='account'||v==='wallet'||v==='transactions'||v==='orders')&&!user)v='auth';['home','service','boost','my','agent','agentdash','agorders','agentmsg','support','buy','checkout','done','track','auth','account','wallet','transactions','orders','terms','privacy','refund'].forEach(x=>{const e=$('v-'+x);if(e)e.classList.toggle('hide',x!==v)});document.querySelectorAll('.bottom-item').forEach(b=>b.classList.toggle('active',b.dataset.view===v||(v==='wallet'||v==='orders'&&b.dataset.view==='account')));if(v==='track')recent();if(v==='wallet'||v==='transactions'){wdPoll=0;setTimeout(loadWithdrawals,0)}if(v==='account'&&user){$('accountEmail').textContent=user.email||'Your Sabrix account';$('profileName').textContent=(user.displayName||'My Profile')}scrollTo(0,0)};
const setT=t=>{document.documentElement.dataset.theme=t;localStorage.theme=t;const dark=t==='dark';$('th').setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');$('th').setAttribute('title',dark?'Switch to light mode':'Switch to dark mode');$('th').setAttribute('aria-pressed',String(dark));};
setT(localStorage.theme||'light');$('th').onclick=()=>setT(document.documentElement.dataset.theme==='dark'?'light':'dark');
$('menuToggle').onclick=()=>{const open=$('headerMenu').classList.toggle('menu-open');$('menuToggle').setAttribute('aria-expanded',String(open));$('menuToggle').setAttribute('aria-label',open?'Close menu':'Open menu')};function closeMenu(){$('headerMenu').classList.remove('menu-open');$('menuToggle').setAttribute('aria-expanded','false');$('menuToggle').setAttribute('aria-label','Open menu')}function menuGo(view){if((view==='transactions'||view==='account')&&!user)view='auth';show(view);closeMenu()}document.addEventListener('click',e=>{if(!$('headerMenu').contains(e.target)&&!$('menuToggle').contains(e.target))closeMenu()});
const FEE=()=>(S.fee||0)/100,C=id=>S.categories.find(c=>c.id===id)||svcCat(id)||(id==='smm'?boostCat:null)||{name:id};
function applyS(){
 document.title=S.name+' – Affordable Data Bundles';
 const lg=`<img src="${esc(S.logo||'img/logo-96.png')}" alt="" onerror="this.style.display='none'">`+`<span>${esc(S.name)}</span>`;$('lg').innerHTML=lg;$('flg').innerHTML=lg;document.querySelectorAll('.auth-mark img').forEach(i=>i.src=S.logo||'img/logo-96.png');
 $('hT').textContent=S.heroTitle;$('hS').textContent=S.heroSub;$('fab').textContent=S.about;$('fn').textContent=S.name;
 $('nets').innerHTML=S.categories.filter(c=>c.enabled!==false).map(c=>`<div class="net" onclick="pick('${esc(c.id)}')"><div class="net-media">${c.img?`<img src="${esc(c.img)}" alt="${esc(c.name)} logo" loading="lazy" decoding="async">`:`<div class="ph">${esc(c.name[0])}</div>`}</div><span>${esc(c.name)}</span><small class="net-caption">Choose network</small></div>`).join('');
 renderSvcs();renderQB();
 $('soc').innerHTML=(S.socials||[]).map(s=>`<a href="${esc(s.u)}" target="_blank" rel="noopener">${esc(s.n)}</a>`).join('');
 const wa=`https://wa.me/${S.whatsapp}?text=Hello%20admin,%20I%20need%20help%20with%20my%20order`;$('wa').href=wa;$('fwa').href=wa;
 $('fmail').textContent='✉️ '+S.email;$('fmail').href='mailto:'+S.email;$('fph').textContent='📞 '+S.phone;$('fph').href='tel:'+S.phone;
 $('yr').textContent=new Date().getFullYear();$('fnote').textContent=(S.est?'Est. '+S.est+' · ':'')+(S.footerNote||'');
 const wl=S.whatsapp?'https://wa.me/'+String(S.whatsapp).replace(/\D/g,''):'';
 document.querySelectorAll('.lg-name').forEach(e=>e.textContent=S.name||'Sabrix Data Hub');
 document.querySelectorAll('.lg-email').forEach(e=>e.textContent=S.email||'');
 document.querySelectorAll('.lg-phone').forEach(e=>e.textContent=S.phone||'');
 document.querySelectorAll('.lg-wa').forEach(e=>e.textContent=wl)}
let storeMode=false,agUnread=0,chatTimer=null,waitTimer=null,qbNet=null,qbItem=null,isAgent=false,agentTimer=null,agentTried=false,AO=[],pricesReady=false;applyS();setTimeout(()=>{pricesReady=true;renderQB()},8000);
db.collection('settings').doc('site').get({source:'server'}).catch(()=>db.collection('settings').doc('site').get()).then(d=>{if(d&&d.exists){S=mergeS(d.data());applyS()}pricesReady=true;renderQB()}).catch(()=>{pricesReady=true;renderQB()});
function pick(id){if(!pricesReady&&id!=='smm')return toast('Loading the latest prices… please tap again in a moment');resetOrder();cat=C(id);item=null;gaEvent('select_item',{item_list_name:cat.name});$('bn').textContent=cat.name;$('bp').textContent='Choose your preferred data size.';
 const image=$('buyImg'),initial=$('buyInitial');if(cat.img){image.src=cat.img;image.alt=cat.name+' logo';image.hidden=false;initial.hidden=true}else{image.hidden=true;initial.hidden=false;initial.textContent=(cat.name||'S').charAt(0).toUpperCase()}
 $('summaryNetwork').textContent=(cat.name||'S').charAt(0).toUpperCase();$('summaryName').textContent='Choose a data size';$('summaryPrice').textContent='GH₵0.00';$('summarySubtotal').textContent='GH₵0.00';$('summaryTotal').textContent='GH₵0.00';
 const prices=(cat.items||[]).map(x=>pf(x)).filter(p=>p>0);$('priceRange').textContent=prices.length?'GH₵'+Math.min(...prices).toFixed(2)+' – GH₵'+Math.max(...prices).toFixed(2):'';
 $('sizes').innerHTML=(cat.items||[]).map((x,i)=>cat.svc&&!okItem(x)?`<div class="sz off">${esc(x.label)}<small>Not available yet</small></div>`:`<div class="sz" onclick="sel(this,${i})">${esc(x.label)}<small>GH₵${pf(x).toFixed(2)}</small></div>`).join('');
 $('continueBtn').disabled=true;$('payBtn').disabled=true;show('buy');refreshSummary();buyText()}
const total=()=>+(pf(item)*(1+FEE())).toFixed(2),okPhone=p=>/^0\d{9}$/.test(p);
function sel(el,i){resetOrder();item=cat.items[i];document.querySelectorAll('.sz').forEach(s=>s.classList.remove('on'));el.classList.add('on');
 $('continueBtn').disabled=false;$('bp').textContent=cat.name+' · '+item.label;refreshSummary()}
function refreshSummary(){if(!$('summaryName'))return;const phone=$('ben').value.trim();$('summaryPhone').textContent=phone||'Not entered';if(item){$('summaryName').textContent=cat.name+' – '+item.label;$('summaryPrice').textContent='GH₵'+total().toFixed(2);$('summarySubtotal').textContent='GH₵'+total().toFixed(2);$('summaryTotal').textContent='GH₵'+total().toFixed(2)}else{$('summaryName').textContent='Choose a data size';$('summaryPrice').textContent='GH₵0.00';$('summarySubtotal').textContent='GH₵0.00';$('summaryTotal').textContent='GH₵0.00'}}
$('ben').addEventListener('input',()=>{refreshSummary();$('continueBtn').disabled=!(item&&okPhone($('ben').value.trim()))});
$('continueBtn').onclick=async()=>{if(!item)return toast('Choose a data size first');if(!okPhone($('ben').value.trim()))return toast('Enter a valid 10-digit beneficiary number');
 let nn=$('benNote');if(!nn){nn=document.createElement('p');nn.id='benNote';nn.style.cssText='color:#dc2626;font-weight:700;margin:8px 0';$('ben').after(nn)}nn.textContent='';
 if(cat&&!cat.svc){const cb=$('continueBtn'),old=cb.innerHTML;cb.disabled=true;cb.textContent='Checking number…';try{const v=await callPublic('verifyRecipient',{net:cat.id,phone:$('ben').value.trim()});if(v&&v.allowed===false){nn.textContent=v.message;toast(v.message);cb.disabled=false;cb.innerHTML=old;return}}catch(e){}cb.disabled=false;cb.innerHTML=old}
refreshSummary();$('payBtn').disabled=false;$('payBtn').innerHTML='<span class="pay-dot"></span><span><b>Pay with Paystack</b><small>GH₵'+total().toFixed(2)+' · Secure Mobile Money payment</small></span><strong class="pay-arrow">→</strong>';if(user){$('walBtn').classList.remove('hide');$('walletChoiceHint').textContent='Available balance: GH₵'+walletBalance.toFixed(2)}$('walletNotice').textContent='';show('checkout')};
function resetOrder(){orderRef=null;orderSig='';orderCreated=false}
function setPayBusy(b){payBusy=b;$('payBtn').disabled=b;$('walBtn').disabled=b}
// One checkout = one order. Clicking again re-uses the same order, so nothing is ever charged twice.
async function newOrder(method){const b=$('ben').value.trim(),by=$('byr').value.trim();if(!item)return toast('Select an option');if(!okPhone(b))return toast('Enter a valid 10-digit number');if(!okPhone(by))return toast('Enter your 10-digit phone number');
 const sig=[cat.id,item.label,item.smmLink||'',b,by,$('em').value,method,user?user.uid:''].join('|');
 if(!orderRef||orderSig!==sig){orderRef=db.collection('orders').doc();orderSig=sig;orderCreated=false}
 if(!orderCreated){
  await (user?callAuth:callPublic)('createOrder',{id:orderRef.id,network:cat.id,netName:cat.name,...(cat.smm?{smmService:item.smmService,smmQty:item.smmQty,smmLink:item.smmLink}:{}),label:item.label,phone:b,buyerPhone:by,email:$('em').value||'',method});
  orderCreated=true;
 }
 return orderRef.id}
async function precheck(id){
 let q;try{q=await callPublic('precheck',{orderId:id})}catch(e){resetOrder();const m=(e&&e.message)||'Could not confirm availability. Please try again.';$('walletNotice').textContent=m;toast(m);return null}
 if(Math.abs(q.price-pf(item))>0.004){if(isAgent&&+item.agentPrice>0)item.agentPrice=q.price;else item.price=q.price;refreshSummary();toast('The price was updated to GH₵'+(+q.price).toFixed(2)+'. Please check it and tap pay again.');return null}
 return q}
$('payBtn').onclick=async()=>{
 if(payBusy)return;setPayBusy(true);
 try{
  const id=await newOrder('paystack');if(!id)return;
  const q=await precheck(id);if(!q)return;
  let paid=false;await loadPaystack();
  PaystackPop.setup({key:PAYSTACK_PUBLIC_KEY,email:user?user.email:($('em').value||$('ben').value+'@sabrixdata.com'),amount:Math.round((q.total||total())*100),currency:'GHS',ref:id,channels:['mobile_money'],metadata:{orderId:id},
   callback:r=>{paid=true;addPending('o',id);resetOrder();showConfirmation(id,'paystack');
    callPublic('verifyAndDeliver',{reference:r.reference,orderId:id}).then(d=>{removePending('o',id);if(d&&d.ok===false){doneFailed=true;setDoneStatus('error');showDoneAlert(d.message||'We could not deliver this order. Your money has been returned to your wallet.')}}).catch(e=>showDoneAlert('We received your payment but could not confirm it just yet ('+e.message+'). Keep your tracking ID. Your order will complete automatically as soon as your internet connection is back.'))},
   onClose:()=>{if(!paid){resetOrder();toast('Payment cancelled')}}}).openIframe();
 }catch(e){toast((e&&e.message)||'Could not start the payment. Please try again.')}
 finally{setPayBusy(false)}
};
$('walBtn').onclick=async()=>{
 if(payBusy)return;
 if(!user)return toast('Sign in to use your Sabrix Wallet');
 const due=total();
 if(walletBalance<due){$('walletNotice').textContent='You do not have enough available wallet balance. Your balance is GH₵'+walletBalance.toFixed(2)+' and this order costs GH₵'+due.toFixed(2)+'. Please use Paystack or add money to your wallet.';toast('Insufficient wallet balance. Please use Paystack.');return;}
 setPayBusy(true);
 let id;
 try{id=await newOrder('wallet')}catch(e){setPayBusy(false);return toast((e&&e.message)||'Could not create your order. Please try again.')}
 if(!id){setPayBusy(false);return}
 if(!(await precheck(id))){setPayBusy(false);return}
 showConfirmation(id,'wallet');
 try{
  const rr=await fn.httpsCallable('walletBuy')({orderId:id}),d=(rr&&rr.data)||rr||{};
  resetOrder();
  if(d.ok===false){doneFailed=true;setDoneStatus('error');showDoneAlert(d.message||'We could not deliver this order. Your money has been returned to your wallet.')}
 }catch(e){
  const msg=e&&e.message?e.message:'Wallet payment could not be completed';
  doneFailed=true;setDoneStatus('error');
  showDoneAlert(msg+'. Check your wallet balance and Transactions before trying again, and contact support with your tracking ID if you were charged.');
 }finally{setPayBusy(false)}
};
const DONE={
 pending:{t:'Order received',s:'Confirming your payment…',pill:'Confirming payment…',cls:'pe',badge:'…',bc:''},
 processing:{t:'Order placed',s:'Your data bundle is being delivered. This usually takes a few minutes.',pill:'Delivering your data…',cls:'pe',badge:'✓',bc:''},
 delivered:{t:'Data delivered',s:'Your data bundle has been sent to the beneficiary number.',pill:'Delivered ✅',cls:'ok',badge:'✓',bc:'is-ok'},
 failed:{t:'Delivery failed',s:'We could not deliver this bundle. Please contact support with your tracking ID.',pill:'Failed',cls:'fa',badge:'✕',bc:'is-fail'},
 error:{t:'Payment not completed',s:'Your order was not completed.',pill:'Not completed',cls:'fa',badge:'✕',bc:'is-fail'}
};
const gaEvent=(n,p)=>{try{window.gtag&&window.gtag('event',n,p||{})}catch(e){}};
function initGA(){const id=typeof GA_MEASUREMENT_ID!=='undefined'?GA_MEASUREMENT_ID:'';if(!/^G-[A-Z0-9]+$/i.test(id))return;window.dataLayer=window.dataLayer||[];window.gtag=function(){window.dataLayer.push(arguments)};window.gtag('js',new Date());window.gtag('config',id);const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(id);document.head.appendChild(s)}
window.addEventListener('load',()=>setTimeout(initGA,2000));
/* ---------- Agent program ---------- */
const agentFee=()=>+(S.agentFee===undefined?50:S.agentFee);
function applyAgentUI(){const on=isAgent&&!!user&&!custMode;document.body.classList.toggle('agent-mode',on);if(on){drawNav();renderDrawer()}if(!user&&typeof agProf!=='undefined')agProf=null;$('agentPromo').classList.toggle('hide',on);$('agentMenuTxt').textContent=isAgent&&user?'Agent dashboard':'Be an agent';['agFeeTxt','agFee2'].forEach(i=>{const e=$(i);if(e)e.textContent=agentFee()})}
function openAgent(){if(isAgent&&user){setCust(false);return show('agentdash')}show('agent')}
let agInfo=null,agPoll=null,agGender='';
const copyBtn=(t,b)=>{try{navigator.clipboard.writeText(t)}catch(e){}if(b)b.textContent='Copied ✓'};
async function loadAgentPage(){clearInterval(agPoll);if(!user){return drawAgentPage('guest')}
 drawAgentPage('loading');
 try{agInfo=await callAuth('agentStatus',{});drawAgentPage(agInfo.agent?agInfo.agent.status:'none')}catch(e){$('agentBody').innerHTML='<div class="card"><p class="s">We could not load this page. Check your connection and try again.</p></div>';return}
 agPoll=setInterval(async()=>{if($('v-agent').classList.contains('hide')){clearInterval(agPoll);return}try{const r=await callAuth('agentStatus',{});if(JSON.stringify(r.agent)!==JSON.stringify(agInfo&&agInfo.agent)){agInfo=r;drawAgentPage(r.agent?r.agent.status:'none')}}catch(e){}},15000)}
function drawAgentPage(st){const b=$('agentBody'),ag=agInfo&&agInfo.agent,pay=(agInfo&&agInfo.pay)||{fee:agentFee(),number:S.phone,name:S.name};
 if(st==='loading'){b.innerHTML='<div class="card"><p class="s">Loading…</p></div>';return}
 if(st==='guest'){b.innerHTML='<div class="card ag-steps"><b>First, create your Sabrix account</b><p class="s">You need an account on this site before you can register as an agent.</p><button id="agGo" type="button" style="padding:14px;border-radius:14px;background:var(--pri);color:#fff;font-weight:800">Sign up or log in</button></div>';$('agGo').onclick=()=>show('auth');return}
 if(st==='none'){b.innerHTML=`<div class="card ag-form"><b>Agent registration</b><label for="agName">Full name</label><input id="agName" value="${esc(user.displayName||'')}" autocomplete="name"><label for="agPhone">Mobile phone number</label><input id="agPhone" inputmode="tel" placeholder="0241234567" autocomplete="tel"><label>Gender</label><div class="ag-gender"><button type="button" data-g="male">Male</button><button type="button" data-g="female">Female</button></div><label for="agUser">Agent username</label><input id="agUser" placeholder="e.g. kofi_data" autocomplete="off" autocapitalize="none"><small class="field-hint">3 to 20 letters, numbers or underscores. This is your unique agent name.</small><label for="agTown">Town or area (optional)</label><input id="agTown" autocomplete="address-level2"><button id="agSubmit" type="button" style="padding:15px;border-radius:16px;background:var(--pri);color:#fff;font-weight:800;margin-top:6px">Continue</button></div>`;
  agGender='';b.querySelectorAll('.ag-gender button').forEach(x=>x.onclick=()=>{agGender=x.dataset.g;b.querySelectorAll('.ag-gender button').forEach(y=>y.classList.toggle('on',y===x))});
  $('agSubmit').onclick=submitAgent;return}
 if(st==='applied'){b.innerHTML=`<div class="card ag-steps"><b>Pay the GH₵${esc(pay.fee)} agent fee</b><ol><li>Send <b>GH₵${esc(pay.fee)}</b> by Mobile Money to <b>${esc(pay.number)}</b> <button type="button" class="ag-copy" onclick="copyBtn('${esc(pay.number)}',this)">Copy</button><br><small>Account name: <b>${esc(pay.name)}</b> <button type="button" class="ag-copy" onclick="copyBtn('${esc(pay.name)}',this)">Copy</button></small></li><li>Use your referral code as the payment reference:</li></ol><div class="ag-code"><b>${esc(ag.code)}</b><button type="button" onclick="copyBtn('${esc(ag.code)}',this)">Copy</button></div><ol start="3"><li>Come back here and tap <b>I have paid</b>.</li></ol><button type="button" class="ag-copy" onclick="copyBtn('Send GH₵${esc(pay.fee)} to ${esc(pay.number)} (${esc(pay.name)}). Reference: ${esc(ag.code)}',this)">Copy all payment details</button><button id="agPaid" type="button" style="padding:15px;border-radius:16px;background:var(--pri);color:#fff;font-weight:800">I have paid</button><small class="field-hint">Your agent access starts after we confirm the payment. Do not tap the button before you have sent the money.</small></div>`;
  $('agPaid').onclick=async()=>{try{$('agPaid').disabled=true;agInfo=await callAuth('agentPaid',{});drawAgentPage(agInfo.agent.status)}catch(e){toast(e.message);$('agPaid').disabled=false}};return}
 clearInterval(waitTimer);
 if(st==='paid_claimed'){const t0=ag.paidClaimedAt?new Date(ag.paidClaimedAt).getTime():Date.now();b.innerHTML=`<div class="card ag-steps"><b>Waiting for admin approval</b><div class="ag-wait" id="agWait">00:00</div><p class="s">We are checking that your payment arrived. This page updates by itself the moment you are approved, and you will get a notification.</p><div class="ag-code"><b>${esc(ag.code)}</b><button type="button" onclick="copyBtn('${esc(ag.code)}',this)">Copy</button></div><small class="field-hint">Your referral code. If you have not sent the GH₵${esc(pay.fee)} yet, send it to ${esc(pay.number)} (${esc(pay.name)}) with this code as the reference.</small></div>`;const tick=()=>{const e=$('agWait');if(!e)return clearInterval(waitTimer);const s=Math.max(0,Math.floor((Date.now()-t0)/1000)),pad=n=>String(n).padStart(2,'0');e.textContent=(s>=3600?pad(Math.floor(s/3600))+':':'')+pad(Math.floor(s%3600/60))+':'+pad(s%60)};tick();waitTimer=setInterval(tick,1000);return}
 if(st==='approved'){if(isAgent)return show('agentdash');b.innerHTML='<div class="ag-note">You are approved! Opening your dashboard…</div>';return}
 b.innerHTML='<div class="ag-note">Your agent application is not active right now. Please contact support on WhatsApp.</div>'}
async function submitAgent(){const v=i=>$(i).value.trim();if(!agGender)return toast('Choose male or female');
 try{$('agSubmit').disabled=true;agInfo=await callAuth('agentApply',{fullName:v('agName'),phone:v('agPhone'),gender:agGender,username:v('agUser'),town:v('agTown')});drawAgentPage(agInfo.agent.status)}catch(e){toast(e.message||'Could not register');$('agSubmit').disabled=false}}
function goStore(){storeMode=true;show('home');storeMode=false;setTimeout(()=>{const n=$('nets');if(n)n.scrollIntoView({behavior:'smooth'})},60)}
async function loadChat(){try{const r=await callAuth('agentChat',{}),box=$('agChat');if(!box)return;const stick=box.scrollTop+box.clientHeight>=box.scrollHeight-40;box.innerHTML=(r.msgs||[]).map(m=>`<div class="bub ${m.from==='agent'?'me':m.from==='system'?'sy':''}">${m.from==='admin'?'<small>Sabrix Admin</small>':m.from==='system'?'<small>Sabrix</small>':''}<p>${esc(m.text)}</p><time>${esc(new Date(m.at).toLocaleString())}</time></div>`).join('')||'<p class="s">No messages yet. Say hello to the admin.</p>';if(stick)box.scrollTop=box.scrollHeight;agUnread=0;agBadge()}catch(e){}}
async function sendChat(){const i=$('agMsgIn'),t=i.value.trim();if(!t)return;i.value='';try{await callAuth('agentChatSend',{text:t});loadChat()}catch(e){toast(e.message||'Could not send');i.value=t}}
$('agMsgSend').onclick=sendChat;$('agMsgIn').addEventListener('keydown',e=>{if(e.key==='Enter')sendChat()});
function agBadge(){document.querySelectorAll('.ag-msgbadge:not(.ag-notebadge)').forEach(b=>{b.textContent=agUnread;b.classList.toggle('hide',!agUnread)})}
const pushOk=()=>'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window&&typeof FCM_VAPID_KEY!=='undefined'&&FCM_VAPID_KEY;
const loadScript=src=>new Promise((res,rej)=>{if(document.querySelector('script[src="'+src+'"]'))return res();const s=document.createElement('script');s.src=src;s.onload=res;s.onerror=rej;document.head.appendChild(s)});
async function registerPush(){await loadScript('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');const reg=await navigator.serviceWorker.register('/firebase-messaging-sw.js'),m=firebase.messaging(),token=await m.getToken({vapidKey:FCM_VAPID_KEY,serviceWorkerRegistration:reg});await callAuth('agentRegisterPush',{token});m.onMessage(p=>toast((p.notification&&p.notification.body)||'New message'))}
async function enablePush(){if(!pushOk())return toast('Phone notifications are not available here. On iPhone, add this site to your Home Screen first.');try{const p=await Notification.requestPermission();if(p!=='granted')return toast('Notifications were not allowed');await registerPush();toast('Phone notifications are on');drawPush()}catch(e){toast('Could not turn on notifications: '+((e&&e.message)||''))}}
function drawPush(){const b=$('agPush');if(!b)return;if(!pushOk()){b.innerHTML='';return}if(Notification.permission==='granted'){b.innerHTML='';if(!pushDone){pushDone=true;registerPush().catch(()=>{pushDone=false})}return}b.innerHTML='<button type="button" class="ag-pushbtn" onclick="enablePush()">🔔 Turn on phone notifications for messages and deliveries</button>'}
const agName=()=>{const u=user||{};return ((typeof agProf!=='undefined'&&agProf&&agProf.fullName)||u.displayName||(u.email||'').split('@')[0]||'there').split(' ')[0]};
function tickAgent(){const n=new Date(),h=n.getHours(),g=h<12?['Good Morning','☀️']:h<17?['Good Afternoon','🌤️']:['Good Evening','🌙'];if(Date.now()-GWT>60000)loadGateway();$('agGreet').textContent=g[0]+', '+agName();$('agIcon').textContent=g[1];$('agDate').textContent=n.toLocaleDateString(undefined,{weekday:'long',year:'numeric',month:'long',day:'numeric'});$('agTime').textContent=n.toLocaleTimeString(undefined,{hour:'numeric',minute:'2-digit'})}
let agProf=null,GW=null,GWT=0,agNavOn='agentdash',agOpen={Home:true};
const AGI={'menu':'<line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/>','layout-grid':'<rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/>','wallet':'<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>','package':'<path d="m7.5 4.27 9 5.15"/><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5"/><path d="M12 22V12"/>','clipboard-list':'<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/>','shopping-cart':'<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>','phone':'<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>','circle-alert':'<circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/>','star':'<polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>','file-text':'<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>','store':'<path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20"/>','circle-check':'<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>','clock':'<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>','hourglass':'<path d="M5 22h14"/><path d="M5 2h14"/><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"/><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"/>','ban':'<circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/>','circle-x':'<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>','refresh-cw':'<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>','loader':'<path d="M21 12a9 9 0 1 1-6.219-8.56"/>','bell':'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>','headphones':'<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>','moon':'<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>','sun':'<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>','badge-check':'<path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"/><path d="m9 12 2 2 4-4"/>','log-out':'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/>','chevron-down':'<path d="m6 9 6 6 6-6"/>','chevron-left':'<path d="m15 18-6-6 6-6"/>','message-square':'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>','message-circle':'<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>','plus':'<path d="M5 12h14"/><path d="M12 5v14"/>','tv':'<rect width="20" height="15" x="2" y="7" rx="2"/><polyline points="17 2 12 7 7 2"/>','trending-up':'<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/>','banknote':'<rect width="20" height="12" x="2" y="6" rx="2"/><circle cx="12" cy="12" r="2"/><path d="M6 12h.01M18 12h.01"/>','map-pin':'<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>'};
const agi=n=>`<svg class="agi" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${AGI[n]||''}</svg>`;
const fillIcons=r=>(r||document).querySelectorAll('[data-i]').forEach(e=>{e.innerHTML=agi(e.dataset.i)});
const AGPAGES={agentdash:['Dashboard','layout-grid'],agorders:['Order History','file-text'],agentmsg:['Messages','message-square'],wallet:['Wallet','wallet'],home:['Store','store'],buy:['Buy','package'],track:['Track Order','map-pin'],my:['My Orders','clipboard-list'],transactions:['Transactions','refresh-cw'],account:['My Account','badge-check'],boost:['Social Boost','trending-up'],service:['Service','package'],checkout:['Checkout','shopping-cart'],done:['Order','circle-check'],terms:['Terms','file-text'],privacy:['Privacy','file-text'],refund:['Refund policy','file-text'],agent:['Agent','star']};
const AGNAV=[['agentdash','layout-grid','Home'],['wallet','wallet','Wallet'],['home','package','Data'],['agorders','clipboard-list','Orders']];
function agNavOf(v){return v==='agentdash'||v==='agentmsg'?'agentdash':v==='wallet'||v==='transactions'?'wallet':v==='home'||v==='buy'||v==='service'||v==='boost'||v==='checkout'?'home':v==='agorders'||v==='my'||v==='done'||v==='track'?'agorders':''}
function agChrome(v){if(!isAgent||custMode)return;themeIcon();const p=AGPAGES[v]||['Sabrix','layout-grid'];$('agtTitle').textContent=p[0];$('agtIco').innerHTML=agi(p[1]);agNavOn=agNavOf(v);drawNav();agClose();window.scrollTo(0,0);renderDrawer()}
function drawNav(){$('agPill').innerHTML=AGNAV.map(n=>`<button type="button" class="${agNavOn===n[0]?'on':''}" onclick="${n[0]==='home'?'goStore()':`show('${n[0]}')`}">${agi(n[1])}<span>${n[2]}</span></button>`).join('')}
function agOpenMenu(){if(innerWidth>=1024)return document.body.classList.toggle('ags-hide');$('agSide').classList.add('open');$('agScrim').classList.add('on')}
function agClose(){$('agSide').classList.remove('open');$('agScrim').classList.remove('on')}
function agCode(){const c=agProf&&agProf.code;if(!c)return toast('Your code is not ready yet');try{navigator.clipboard.writeText(c)}catch(e){}toast('Your agent code '+c+' is copied')}
const AGG=[['Home',[['layout-grid','Dashboard',"show('agentdash')"],['star','My agent code',"agCode()"]]],['Buy',[['package','Buy Data',"goStore()"],['file-text','Vouchers',"openSvc('waec')"],['phone','Virtual Numbers',"openSvc('vnumbers')"],['tv','Netflix',"openSvc('netflix')"],['trending-up','Social Boost',"openSvc('boost')"]]],['Orders & Money',[['file-text','Order History',"show('agorders')"],['wallet','Wallet & Top Up',"show('wallet')"],['banknote','Withdraw',"show('wallet')"],['refresh-cw','Transactions',"show('transactions')"],['map-pin','Track Order',"show('track')"]]],['Account & Help',[['message-square','Messages <b class="ag-msgbadge hide"></b>',"show('agentmsg')"],['badge-check','My Account',"show('account')"],['circle-alert','Support & Complaints',"show('support')"],['file-text','Terms & Privacy',"show('terms')"]]]];
function renderDrawer(){const s=$('agSide');if(!s||!isAgent||!user)return;const nm=(agProf&&agProf.fullName)||user.displayName||(user.email||'').split('@')[0]||'Agent';
 s.innerHTML=`<div class="ags-h"><div class="logo"><img src="${esc(S.logo||'img/logo-96.png')}" alt="" width="34" height="34"><span>${esc(S.name||'Sabrix')}</span></div><button type="button" onclick="agClose()" aria-label="Close menu">${agi('chevron-left')}</button></div>
 <div class="ags-user"><div class="ags-id"><span class="ags-av">${agi('badge-check')}</span><div><b>${esc(nm.split(' ')[0])}</b><span class="ags-pill">Agent</span>${agProf&&agProf.username?`<small>@${esc(agProf.username)} · ${esc(agProf.code||'')}</small>`:''}</div></div><div class="ags-bal"><div><small>BALANCE</small><strong>GH₵${(+walletBalance||0).toFixed(2)}</strong></div><button type="button" onclick="show('wallet')">+ Top Up</button></div></div>`+
 AGG.map(g=>`<div class="ags-g ${agOpen[g[0]]?'open':''}"><button type="button" class="ags-gh" onclick="agOpen['${g[0]}']=!agOpen['${g[0]}'];renderDrawer()"><span>${g[0]}</span><i>${agi('chevron-down')}</i></button><div class="ags-gb">${g[1].filter(i=>!hiddenAct(i[2])).map(i=>`<button type="button" class="ags-i" onclick="${i[2]}">${agi(i[0])}<span>${i[1]}</span></button>`).join('')}</div></div>`).join('')+
 `<div class="ags-f"><a class="ags-i wa" href="https://whatsapp.com/channel/0029VbE3LNy47XeE0wOw5N3B" target="_blank" rel="noopener">${agi('message-circle')}<span>Join Community</span></a><button type="button" class="ags-i" onclick="toCustomer()">${agi('store')}<span>Switch to customer mode</span></button><button type="button" class="ags-i" onclick="agLogout()">${agi('log-out')}<span>Logout</span></button></div>`;agBadge()}
$('agBurger').onclick=agOpenMenu;$('agTheme').onclick=()=>{setT(document.documentElement.dataset.theme==='dark'?'light':'dark');themeIcon()};
function themeIcon(){$('agTheme').innerHTML=agi(document.documentElement.dataset.theme==='dark'?'sun':'moon')}
fillIcons();themeIcon();
async function loadGateway(){if(Date.now()-GWT<60000)return drawGateway();GWT=Date.now();try{GW=await callPublic('gatewayStats',{});GWERR=false}catch(e){GWERR=true}drawGateway()}
function drawGateway(){agContent();const cats=(S.categories||[]).filter(c=>c.enabled!==false),gs=(GW&&GW.networks)||{};
 const rows=cats.map(c=>{const g=gs[c.id]||{},wait=g.oldest>30,late=wait||g.last>30,none=g.last==null&&!wait,col=none?'#6b7280':late?'#dc2626':'#16a34a',
  txt=wait?'An order has been waiting '+dur(g.oldest*60):g.last!=null?'Last delivery took '+dur(g.last*60):'No delivery recorded yet';
  return`<div class="gn" style="--c:${col}"><div class="gn-t">${c.img?`<img src="${esc(c.img)}" alt="">`:''}<b>${esc(c.name)}</b><small>${txt}</small></div><div class="gn-bar"></div><em>${none?'Waiting for data':late?'Experiencing delay':'Excellent'}</em></div>`}).join('');
 $('agGate').innerHTML='<div class="gh"><h3>Delivery Status</h3><button type="button" onclick="refreshGate()">↻ Refresh</button></div>'+(GWERR?'<p>Could not load delivery status. Tap Refresh.</p>':rows||'<p>No networks yet</p>')}
function refreshGate(){GWT=0;loadGateway().then(()=>toast(GWERR?'Could not refresh':'Delivery status updated'))}
function agSlide(d){const e=$('agSlides');if(!e||!e.clientWidth)return;const w=e.clientWidth+14,n=e.children.length,k=(Math.round(e.scrollLeft/w)+d+n)%n;e.scrollTo({left:k*w,behavior:'smooth'})}
setInterval(()=>agSlide(1),6000);
function agDots(){const e=$('agSlides');if(!e)return;let d=$('agDots');if(!d){d=document.createElement('div');d.id='agDots';d.className='dots';e.parentNode.after(d);d.style.marginTop='-8px';e.addEventListener('scroll',agDots,{passive:true})}const k=Math.round(e.scrollLeft/((e.clientWidth||1)+14));d.innerHTML=[...e.children].map((_,n)=>`<i class="${n===k?'on':''}"></i>`).join('')}
setTimeout(agDots,0);
function agNote(n){let b=$('agNote');if(!b){b=document.createElement('button');b.id='agNote';b.type='button';document.body.appendChild(b);b.onclick=()=>{b.remove();show('agentmsg')}}b.textContent='💬 You have '+n+' new message'+(n>1?'s':'')+' from Sabrix. Tap to read.';setTimeout(()=>b.remove(),9000)}
function renderAgent(){if(!user)return;tickAgent();if(!agProf&&user){agProf={};callAuth('agentStatus',{}).then(r=>{agProf=r.agent||{};renderAgent()}).catch(()=>{agProf=null})}if(agProf&&agProf.username)$('agSub2').textContent='@'+agProf.username+(agProf.code?'  ·  '+agProf.code:'');
 const c=user.metadata&&user.metadata.creationTime;if(c){const dd=Math.floor((Date.now()-new Date(c))/864e5);$('agSince').textContent=dd<=0?'today':dd===1?'1 day ago':dd+' days ago'}
 $('agBal').textContent='GH₵'+(+walletBalance||0).toFixed(2);
 const ms=x=>x&&x.toDate?x.toDate().getTime():(x?+new Date(x):0),all=AO.map(d=>d.data()),t0=new Date();t0.setHours(0,0,0,0);
 const today=all.filter(o=>ms(o.created)>=t0.getTime()),by=(l,s)=>l.filter(o=>o.status===s),sum=l=>l.reduce((a,o)=>a+(+o.price||0),0),m=n=>'GH₵'+n.toFixed(2);
 const done=by(today,'delivered'),proc=by(today,'processing'),pend=by(today,'pending'),fail=by(today,'failed'),spent=sum(today.filter(o=>o.status!=='failed'&&o.status!=='pending'));
 $('agToday').innerHTML=`<small style="color:#FF4F00">Today's Orders</small><div class="ag-big">${agi('shopping-cart')} ${today.length}</div><div class="ag-row g-ok"><span>${agi('circle-check')} ${done.length} completed</span><b>${m(sum(done))}</b></div><div class="ag-row g-pr"><span>${agi('loader')} ${proc.length} processing</span><b>${m(sum(proc))}</b></div><div class="ag-row g-pe"><span>${agi('clock')} ${pend.length} pending</span><b>${m(sum(pend))}</b></div><div class="ag-row g-fa"><span>${agi('circle-x')} ${fail.length} failed</span><b>${m(sum(fail))}</b></div><div class="ag-row g-sp"><span>${agi('wallet')} Spent today</span><b>${m(spent)}</b></div>`;
 const cnt=s=>all.filter(o=>o.status===s).length,T=(cls,ic,n,l)=>`<div class="ag-t"><i class="agt-i ${cls}">${agi(ic)}</i><b>${n}</b><small>${l}</small></div>`;
 $('agTiles').innerHTML=`<div class="ag-tilegrid"><div class="ag-t wide"><i class="agt-i c-blue">${agi('shopping-cart')}</i><div><b class="lbl">Total Orders</b><br><small>${all.length>=200?'Latest 200':'All time'}</small></div><strong>${all.length}</strong></div>`+T('c-green','circle-check',cnt('delivered'),'Completed')+T('c-amber','clock',cnt('pending'),'Pending')+T('c-blue','clock',cnt('processing'),'Processing')+T('c-red','circle-x',cnt('failed'),'Failed')+T('c-purple','refresh-cw',all.filter(o=>o.refunded===true).length,'Refunded')+'</div>';
 const L=[['c-amber','package','Buy Data','goStore()'],['c-teal','file-text','Vouchers',"openSvc('waec')"],['c-orange','phone','Numbers',"openSvc('vnumbers')"],['c-red','tv','Netflix',"openSvc('netflix')"],['c-purple','trending-up','Social Boost',"openSvc('boost')"],['c-blue','shopping-cart','Orders',"show('agorders')"],['c-green','wallet','Top Up',"show('wallet')"],['c-indigo','banknote','Withdraw',"show('wallet')"],['c-teal','message-square','Messages <b class=\"ag-msgbadge hide\"></b>',"show('agentmsg')"],['c-orange','map-pin','Track',"show('track')"],['c-red','circle-alert','Support',"show('support')"],['c-purple','star','My Code','agCode()']];
 $('agLinks').innerHTML=L.filter(x=>!hiddenAct(x[3])).map(x=>`<button type="button" class="ag-ql" onclick="${x[3]}"><i class="agt-i ${x[0]}">${agi(x[1])}</i><span>${x[2]}</span></button>`).join('');agBadge();drawPush();renderDrawer();loadGateway();
 $('agRecent').innerHTML=AO.slice(0,6).map(d=>{const o=d.data();return`<div class="ag-or"><div><b>${esc((o.netName||'')+' '+(o.label||''))}</b><small>${esc(o.phone||'')} · ${esc(fmtDate(o.created))}${tookTxt(o)?' · Delivered in '+tookTxt(o):''}</small></div><div style="text-align:right"><b>GH₵${(+o.price||0).toFixed(2)}</b><br><span class="ag-st ${esc(o.status)}">${esc(o.status==='delivered'?'Delivered':o.status)}</span></div></div>`}).join('')||'<p class="s">Your orders will show here.</p>'}
/* ---------- agent order history ---------- */
let ohRange='all';
const ohMs=x=>x&&x.toDate?x.toDate().getTime():(x?+new Date(x):0);
function renderOrdersPage(){if(!$('ohList'))return;const cats=S.categories||[],sel=$('ohN');if(sel&&sel.options.length<=1)cats.forEach(c=>sel.add(new Option(c.name,c.id)));
 const q=($('ohQ').value||'').trim(),st=$('ohS').value,nt=$('ohN').value,d0=new Date();d0.setHours(0,0,0,0);const t0=d0.getTime(),D=864e5;
 const rng={all:()=>true,today:t=>t>=t0,yest:t=>t>=t0-D&&t<t0,week:t=>t>=t0-6*D,month:t=>t>=t0-29*D}[ohRange];
 $('ohChips').innerHTML=[['all','All'],['today','Today'],['yest','Yest.'],['week','Week'],['month','Month']].map(x=>`<button type="button" class="${ohRange===x[0]?'on':''}" onclick="ohRange='${x[0]}';renderOrdersPage()">${x[1]}</button>`).join('');
 const l=AO.map(d=>({id:d.id,...d.data()})).filter(o=>rng(ohMs(o.created))&&(!q||(o.phone||'').includes(q))&&(!st||o.status===st)&&(!nt||o.network===nt));
 const by=s=>l.filter(o=>o.status===s).length,sum=l.filter(o=>o.status!=='failed').reduce((a,o)=>a+(+o.price||0),0),gb=l.filter(o=>o.status==='delivered').reduce((a,o)=>a+(+o.gb||0),0);
 $('ohSum').innerHTML=`<div><b>${l.length}</b><small>Total Orders</small></div><div class="gold"><b>₵${sum.toFixed(2)}</b><small>Total Amount</small></div><div><b>${gb} GB</b><small>Total Data</small></div>`;
 const T=(cls,ic,n,lb)=>`<div class="ag-t"><i class="agt-i ${cls}">${agi(ic)}</i><b>${n}</b><small>${lb}</small></div>`;
 $('ohTiles').innerHTML=T('c-amber','clock',by('pending'),'Pending')+T('c-blue','loader',by('processing'),'Processing')+T('c-green','circle-check',by('delivered'),'Completed')+T('c-red','circle-x',by('failed'),'Failed')+T('c-purple','refresh-cw',l.filter(o=>o.refunded===true).length,'Refunded');
 const net=id=>cats.find(c=>c.id===id)||{},tm=x=>x?new Date(x).toLocaleString():'';
 $('ohList').innerHTML=l.map(o=>{const c=net(o.network),cr=ohMs(o.created),dl=o.deliveredAt?+new Date(o.deliveredAt):0,took=dl&&cr?Math.max(1,Math.round((dl-cr)/1000)):0;
  return`<div class="oh-c"><div class="oh-ct">${c.img?`<img src="${esc(c.img)}" alt="">`:''}<div><b>${esc(o.netName||c.name||'')} ${o.kind==='service'?'':'Data Bundle'}</b><small>${esc(o.phone||'')}</small></div><span class="oh-pill ${esc(o.status)}">${o.status==='delivered'?'Completed':esc(o.status)}</span></div>
  <div class="oh-r"><span>Order Date:</span><b>${esc(fmtDate(o.created))}</b></div>${dl?`<div class="oh-r"><span>Delivered:</span><b>${esc(tm(o.deliveredAt))}</b></div><div class="oh-r"><span>Took:</span><b>${dur(took)}</b></div>`:''}<div class="oh-r"><span>${o.kind==='service'?'Item:':'Data Bundle:'}</span><b>${esc(o.label||'')}</b></div><div class="oh-r"><span>Amount:</span><b>GH₵${(+o.price||0).toFixed(2)}</b></div>
  <div class="oh-ref"><em>ID</em>${esc(o.id)}</div><div class="oh-f"><span>${o.status==='delivered'?'completed':esc(o.status)}</span><button type="button" onclick="complain('${esc(o.id)}')">${agi('message-square')} Complain</button></div></div>`}).join('')||'<div class="card" style="margin-top:14px"><p class="s">No orders match these filters.</p></div>'}
function complain(id){show('agentmsg');setTimeout(()=>{const i=$('agMsgIn');if(i){i.value='Complaint about order '+id+': ';i.focus()}},500)}
/* quick buy (hero) */
function renderQB(){const cats=(S.categories||[]).filter(c=>c.enabled!==false);if(!cats.length)return;if(!qbNet||!cats.find(c=>c.id===qbNet))qbNet=cats[0].id;
 $('qbNets').innerHTML=cats.map(c=>`<button type="button" class="qb-net ${c.id===qbNet?'on':''}" data-id="${esc(c.id)}" onclick="qbPick(this.dataset.id)">${c.img?`<img src="${esc(c.img)}" alt="" width="30" height="30" loading="lazy" decoding="async">`:''}<span>${esc(c.name)}</span></button>`).join('');
 const c=cats.find(x=>x.id===qbNet),items=((c&&c.items)||[]).slice(0,6);if(!qbItem||!items.find(i=>i.label===qbItem))qbItem=items[0]&&items[0].label;
 $('qbSizes').innerHTML=items.map(i=>`<button type="button" class="qb-sz ${i.label===qbItem?'on':''}" data-l="${esc(i.label)}" onclick="qbSize(this.dataset.l)">${esc(i.label)}</button>`).join('');
 const it=items.find(i=>i.label===qbItem);$('qbPrice').textContent=it&&typeof pricesReady!=='undefined'&&pricesReady?'GH₵'+pf(it).toFixed(2):'…'}
function qbPick(id){qbNet=id;qbItem=null;renderQB()}
function qbSize(l){qbItem=l;renderQB()}
$('qbGo').onclick=()=>{if(!qbNet||!qbItem)return;pick(qbNet);if(!cat||!cat.items)return;const i=cat.items.findIndex(x=>x.label===qbItem),el=document.querySelectorAll('#sizes .sz')[i];if(el)sel(el,i)};
let psP=null;
function loadPaystack(){if(window.PaystackPop)return Promise.resolve();return psP||(psP=new Promise((res,rej)=>{const s=document.createElement('script');s.src='https://js.paystack.co/v1/inline.js';s.onload=res;s.onerror=()=>{psP=null;rej(new Error('Could not load the payment window. Check your connection.'))};document.head.appendChild(s)}))}
window.addEventListener('load',()=>setTimeout(()=>loadPaystack().catch(()=>{}),3500));
let vnTimer=null;
function showNumber(dd,id){$('nBox').classList.toggle('hide',!dd.vnPhone);if(!dd.vnPhone){clearInterval(vnTimer);return}$('nPhone').textContent=dd.vnPhone;$('nCode').textContent=dd.vnCode||'waiting…';clearInterval(vnTimer);if(dd.status==='processing'&&!dd.vnCode)vnTimer=setInterval(()=>callPublic('vnCheck',{orderId:id}).catch(()=>{}),5000)}
function setDoneStatus(st){const d={...(DONE[st]||DONE.pending),...((cat&&cat.svc&&SVC_DONE[st])||{}),...((cat&&cat.smm&&SMM_DONE[st])||{})};
 $('doneTitle').textContent=d.t;$('doneSub').textContent=d.s;
 $('donePill').textContent=d.pill;$('donePill').className='pill '+d.cls;
 $('doneBadge').textContent=d.badge;$('doneBadge').className='done-badge '+d.bc}
function showDoneAlert(msg){$('doneAlert').textContent=msg;$('doneAlert').classList.remove('hide')}
// Confirmation page: shown right after you tap buy, with your tracking ID and live delivery status
function showConfirmation(id,method){gaEvent('order_placed',{transaction_id:id,payment_method:method,product:cat&&cat.name});
 if(doneUnsub){doneUnsub();doneUnsub=null}
 doneFailed=false;
 try{localStorage.ids=JSON.stringify([id,...rec().filter(x=>x!==id)].slice(0,10));localStorage.allIds=JSON.stringify([id,...allIds().filter(x=>x!==id)].slice(0,100))}catch(e){}
 $('tid').value=id;$('doneId').textContent=id;
 $('doneAlert').classList.add('hide');
 $('doneItem').textContent=((cat&&cat.name)||'')+' '+((item&&item.label)||'');
 $('donePhone').textContent=$('ben').value.trim();
 $('doneAmount').textContent=item?'GH₵'+total().toFixed(2):'';
 $('doneMethod').textContent=method==='wallet'?'Sabrix Wallet':'Paystack (Mobile Money)';
 $('doneTx').classList.toggle('hide',!user);
 setDoneStatus('pending');show('done');
 doneUnsub=db.collection('orders').doc(id).onSnapshot(d=>{if(!d.exists)return;const st=d.data().status;if(doneFailed&&st==='pending')return;if(st==='failed')doneFailed=false;setDoneStatus(st);const dd=d.data();showNumber(dd,id);showSmm(dd,id);$('vBox').classList.toggle('hide',!dd.voucherPin);if(dd.voucherPin){$('vPin').textContent=dd.voucherPin;$('vSerial').textContent=dd.voucherSerial||''}},()=>{});
}
$('copyId').onclick=()=>{const id=$('doneId').textContent,hint=()=>toast('Press and hold the ID to copy it');
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(id).then(()=>toast('Tracking ID copied')).catch(hint);else hint()};
$('doneTrack').onclick=()=>{$('tid').value=$('doneId').textContent;show('track');track()};
$('doneAgain').onclick=()=>show('home');
$('doneTx').onclick=()=>show('transactions');
/* track() is defined further below */
const pc=s=>s=='delivered'?'ok':s=='failed'?'fa':'pe';
/* card() is defined further below */

/* ---------- Sign in / Create account / Google ---------- */
let authMode='signin';
function setAuthMode(m){
 authMode=m;const up=m==='signup';
 $('tabSignin').classList.toggle('active',!up);$('tabSignup').classList.toggle('active',up);
 $('tabSignin').setAttribute('aria-selected',String(!up));$('tabSignup').setAttribute('aria-selected',String(up));
 $('nameField').classList.toggle('hide',!up);$('pwHint').classList.toggle('hide',!up);$('forgotBtn').classList.toggle('hide',up);
 $('authTitle').textContent=up?'Create your account':'Welcome back';
 $('authSub').textContent=up?"Join Sabrix in seconds. It's free.":'Sign in to continue to your account.';
 $('authSubmit').textContent=up?'Create account':'Sign in';
 $('googleLabel').textContent=up?'Sign up with Google':'Continue with Google';
 $('ap').setAttribute('autocomplete',up?'new-password':'current-password');
}
$('tabSignin').onclick=()=>setAuthMode('signin');
$('tabSignup').onclick=()=>setAuthMode('signup');
function authError(e){
 const m={
  'auth/email-already-in-use':'This email already has an account. Please sign in instead.',
  'auth/invalid-email':'That email address does not look right.',
  'auth/weak-password':'Password is too weak. Use at least 6 characters.',
  'auth/user-not-found':'No account found with that email.',
  'auth/wrong-password':'Incorrect email or password.',
  'auth/invalid-credential':'Incorrect email or password.',
  'auth/invalid-login-credentials':'Incorrect email or password.',
  'auth/too-many-requests':'Too many attempts. Please wait a moment and try again.',
  'auth/network-request-failed':'Network problem. Check your internet and try again.',
  'auth/operation-not-allowed':'This sign-in method is not turned on yet. Enable it in Firebase Console > Authentication > Sign-in method.',
  'auth/unauthorized-domain':'This website address is not authorised for sign-in. Add it in Firebase Console > Authentication > Settings > Authorized domains.',
  'auth/popup-blocked':'Your browser blocked the Google window. Allow pop-ups and try again.',
  'auth/account-exists-with-different-credential':'An account already exists with this email using a different sign-in method.'
 };
 return m[e&&e.code]||(e&&e.message)||'Something went wrong. Please try again.';
}
// Make sure every signed-in person has a wallet profile (never blocks sign-in if it fails)
async function ensureUserDoc(u){
 try{
  const ref=db.collection('users').doc(u.uid),s=await ref.get();
  if(!s.exists)await ref.set({email:u.email||'',balance:0,created:firebase.firestore.FieldValue.serverTimestamp(),lastActive:firebase.firestore.FieldValue.serverTimestamp()});
 }catch(e){}
}
async function submitAuth(){
 const email=$('ae').value.trim(),pass=$('ap').value,name=$('an').value.trim(),up=authMode==='signup';
 if(up&&!name)return toast('Please enter your full name');
 if(!email)return toast('Please enter your email address');
 if(!pass)return toast('Please enter your password');
 if(up&&pass.length<6)return toast('Password must be at least 6 characters');
 const btn=$('authSubmit'),label=btn.textContent;btn.disabled=true;btn.textContent='Please wait…';
 try{
  if(up){
   const c=await auth.createUserWithEmailAndPassword(email,pass);
   await c.user.updateProfile({displayName:name}).catch(()=>{});
   await ensureUserDoc(c.user);
   toast('Account created. Welcome to Sabrix!');
  }else{
   await auth.signInWithEmailAndPassword(email,pass);
  }
  user=auth.currentUser||user;show('home');
  setTimeout(()=>{if(!auth.currentUser)toast('Sign-in worked but your browser did not keep you signed in. Turn off private browsing or strict tracking protection for this site, then try again.')},2500);
 }catch(e){console.error('Auth error',e&&e.code,e&&e.message);toast(authError(e)+(e&&e.code?' ('+e.code+')':''))}
 finally{btn.disabled=false;btn.textContent=label}
}
$('loginForm').addEventListener('submit',e=>{e.preventDefault();submitAuth()});
$('googleBtn').onclick=async()=>{
 const p=new firebase.auth.GoogleAuthProvider();p.setCustomParameters({prompt:'select_account'});
 const btn=$('googleBtn');btn.disabled=true;
 try{
  const c=await auth.signInWithPopup(p);
  await ensureUserDoc(c.user);
 }catch(e){
  if(e&&(e.code==='auth/popup-closed-by-user'||e.code==='auth/cancelled-popup-request'))return;
  if(e&&(e.code==='auth/popup-blocked'||e.code==='auth/operation-not-supported-in-this-environment')){
   try{await auth.signInWithRedirect(p);return}catch(e2){e=e2}
  }
  toast(authError(e));
 }finally{btn.disabled=false}
};
auth.getRedirectResult().then(r=>{if(r&&r.user)return ensureUserDoc(r.user)}).catch(e=>{if(e&&e.code)toast(authError(e))});
$('forgotBtn').onclick=async()=>{
 const email=$('ae').value.trim();
 if(!email)return toast('Type your email above first, then tap Forgot password');
 try{await auth.sendPasswordResetEmail(email);toast('Password reset link sent. Check your email.')}catch(e){toast(authError(e))}
};
$('out').onclick=()=>auth.signOut().then(()=>show('home'));

let walletBalance=0;
auth.onAuthStateChanged(u=>{user=u;setTimeout(recoverPending,800);checkAdmin();unsubs.forEach(f=>f());unsubs=[];$('accountMenu').querySelector('span:last-child').textContent='My Account';$('guest').classList.toggle('hide',!!u);$('walBtn').classList.toggle('hide',!u);
 if(!u){wdRows=[];rerenderActivity=null;walletBalance=0;if(isAgent){isAgent=false;AO=[];agentTried=false;agProf=null;setCust(false);agClose();show('home')}$('homeGreeting').textContent='Hello there! 👋';$('homeBal').textContent='Sign in to view';$('profileBal').textContent='GH₵ 0.00';$('homeRecent').innerHTML='<p class="s">Sign in to see your latest transactions.</p>';if(!$('v-auth').classList.contains('hide'))show('auth');return;}
 // Keep customers on the public homepage after sign-in; account tools are separate pages.
 if(!$('v-auth').classList.contains('hide'))show('home');
 $('accountEmail').textContent=u.email||'Your Sabrix account';
 db.collection('users').doc(u.uid).update({lastActive:firebase.firestore.FieldValue.serverTimestamp()}).catch(()=>{});
 unsubs.push(db.collection('users').doc(u.uid).onSnapshot(d=>{const balance=+(((d.data()||{}).balance)||0);walletBalance=balance;$('bal').textContent='GH₵'+balance.toFixed(2);$('homeBal').textContent='GH₵ '+balance.toFixed(2);$('profileBal').textContent='GH₵ '+balance.toFixed(2);$('walletChoiceHint').textContent='Available balance: GH₵'+balance.toFixed(2);$('homeGreeting').textContent='Hello'+(u.displayName?' , '+u.displayName.split(' ')[0]:' there')+'! 👋';$('homeSub').textContent='Good to see you. Stay connected for less.';const na=!!(d.data()||{}).agent;if(na&&!isAgent&&!$('v-agent').classList.contains('hide'))setTimeout(()=>show('agentdash'),0);const un=+((d.data()||{}).agentUnread)||0;if(na&&!custMode&&un>agUnread&&$('v-agentmsg').classList.contains('hide'))agNote(un);agUnread=un;const nb=document.querySelector('.ag-notebadge'),nn=+((d.data()||{}).noteUnread)||0;if(nb){nb.textContent=nn;nb.classList.toggle('hide',!nn)}agBadge();const wasAgent=isAgent;isAgent=na;applyAgentUI();if(na&&!wasAgent&&!$('v-home').classList.contains('hide'))setTimeout(()=>show('home'),0);if(!na&&!agentTried&&localStorage.agentRef){agentTried=true;activateAgent(localStorage.agentRef)}if(na)renderAgent()}));
 let orderDocs=[],topupDocs=[];
 const renderActivity=()=>{
  const purchases=orderDocs.filter(d=>d.data().status!=='pending').map(d=>{const o=d.data();const when=o.created&&o.created.toDate?o.created.toDate().toLocaleString():'';return {time:o.created&&o.created.toMillis?o.created.toMillis():0,order:true,html:`<div class="row"><span><b>${esc(o.netName||o.network)} ${esc(o.label)}</b><br><small class="s">Data purchase · ${esc(o.phone)} ${when?' · '+esc(when):''}${tookTxt(o)?' · Delivered in '+tookTxt(o):''}</small></span><span style="text-align:right"><b>GH₵${(+o.price).toFixed(2)}</b><br><span class="pill ${pc(o.status)}">${esc(o.status)}</span></span></div>`}});
  const topups=topupDocs.map(d=>{const o=d.data();const when=o.created&&o.created.toDate?o.created.toDate().toLocaleString():'';return {time:o.created&&o.created.toMillis?o.created.toMillis():0,order:false,html:`<div class="row"><span><b>Wallet top-up</b><br><small class="s">Added to your Sabrix wallet${when?' · '+esc(when):''}</small></span><span style="text-align:right"><b>+GH₵${(+o.amount).toFixed(2)}</b><br><span class="pill ok">Successful</span></span></div>`}});
  const wds=wdRows.map(x=>({time:x.created?Date.parse(x.created):0,html:wdRow(x)}));
  const all=[...purchases,...topups,...wds].sort((a,b)=>b.time-a.time);
  $('tx').innerHTML=all.length?all.map(x=>x.html).join(''):'<p class="s">No transactions yet. Your wallet top-ups and data purchases will appear here.</p>'; $('homeRecent').innerHTML=all.length?all.slice(0,3).map(x=>x.html).join('')+'<p class="home-view-all"><button class="text-action" onclick="show(\'transactions\')">View all transactions →</button></p>':'<p class="s">No transactions yet. Your recent purchases and wallet top-ups will appear here.</p>'; 
  $('ordersList').innerHTML=purchases.length?purchases.map(x=>x.html).join(''):'<p class="s">You have not placed any data orders yet.</p>';
 };
 rerenderActivity=renderActivity;
 unsubs.push(db.collection('orders').where('uid','==',u.uid).orderBy('created','desc').limit(200).onSnapshot(s=>{orderDocs=s.docs;AO=s.docs;renderActivity();if(isAgent)renderAgent()}));
 unsubs.push(db.collection('topups').where('uid','==',u.uid).onSnapshot(s=>{topupDocs=s.docs;renderActivity()}));
});
const SX={url:'https://sabrix-api.tidev66.workers.dev'};
async function callPublic(name,body){
 const r=await sfetch(SX.url+'/'+name,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body||{})});
 const j=await r.json().catch(()=>({}));
 if(!r.ok)throw new Error(j.error||('Request failed ('+r.status+')'));
 return j;
}
async function callAuth(name,body){
 if(!user)throw new Error('Please sign in');
 const token=await user.getIdToken();
 const r=await sfetch(SX.url+'/'+name,{method:'POST',headers:{'content-type':'application/json',authorization:'Bearer '+token},body:JSON.stringify(body||{})});
 const j=await r.json().catch(()=>({}));
 if(!r.ok)throw new Error(j.error||('Request failed ('+r.status+')'));
 return j;
}
/* Payments the browser saw succeed but that are not confirmed yet. They are retried automatically
   (when the page opens, when you sign in, and when the internet comes back). The server also gets a
   Paystack webhook, so payments are completed even if this device is offline. */
function getPending(){try{return JSON.parse(localStorage.pendingPay||'[]')}catch(e){return[]}}
function setPending(a){try{localStorage.pendingPay=JSON.stringify(a)}catch(e){}}
function addPending(k,r){setPending([...getPending().filter(x=>!(x.k===k&&x.r===r)),{k,r,t:Date.now()}])}
function removePending(k,r){setPending(getPending().filter(x=>!(x.k===k&&x.r===r)))}
const expired=(k,r)=>{const p=getPending().find(x=>x.k===k&&x.r===r);return !!p&&Date.now()-p.t>864e5};
async function creditTopup(ref,quiet){
 try{
  const res0=await fn.httpsCallable('verifyTopup')({reference:ref}),res=(res0&&res0.data&&typeof res0.data==='object')?res0.data:res0;
  removePending('t',ref);
  if(!(quiet&&res&&res.already))toast(quiet?'We found your earlier payment and added it to your wallet ✅':'Wallet funded ✅');
  return true;
 }catch(e){
  const msg=(e&&e.message)||'';
  if(/already been used/i.test(msg)){removePending('t',ref);return true}
  if(expired('t',ref))removePending('t',ref);
  if(!quiet)toast('Payment received. Your wallet will be credited automatically as soon as it is confirmed. Reference: '+ref);
  return false;
 }
}
async function recoverOrder(id){
 let st;
 try{const d=await db.collection('orders').doc(id).get();st=d.exists?d.data().status:'missing'}catch(e){return}
 if(st!=='pending'){removePending('o',id);if(st==='delivered'||st==='processing')toast('Your earlier order was completed ✅');return}
 try{await callPublic('verifyAndDeliver',{orderId:id,reference:id});removePending('o',id);toast('Your earlier order was completed ✅')}
 catch(e){if(expired('o',id))removePending('o',id)}
}
let recovering=false;
async function recoverPending(){
 if(recovering)return;recovering=true;
 try{
  try{const old=JSON.parse(localStorage.pendingTop||'[]');if(old.length){old.forEach(r=>addPending('t',r));localStorage.removeItem('pendingTop')}}catch(e){}
  for(const p of getPending()){
   if(p.k==='o')await recoverOrder(p.r);
   else if(p.k==='t'&&user)await creditTopup(p.r,true);
  }
 }finally{recovering=false}
}
window.addEventListener('online',()=>setTimeout(recoverPending,500));
/* Manual deposits: the customer pays the owner's number with a reference, then taps "I have paid" */
let depT=null,depP=null,depSeen='';
const depClock=ms=>{const s=Math.max(0,Math.floor(ms/1000));return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')};
function depBox(){let b=$('depBox');if(!b){b=document.createElement('div');b.id='depBox';document.body.appendChild(b)}return b}
const cp=(t,btn)=>{navigator.clipboard&&navigator.clipboard.writeText(t).then(()=>{toast('Copied')}).catch(()=>{})};
function depDraw(d){clearInterval(depT);const b=depBox();
 if(!d||['cancelled','rejected'].includes(d.status)||d.status==='approved'){if(d&&d.status==='approved'&&depSeen!==d.id){depSeen=d.id;toast('Deposit received ✅')}b.style.display='none';clearInterval(depP);depHist();return}
 b.style.display='flex';
 const left=()=>new Date(d.expiresAt).getTime()-Date.now(),row=(l,v)=>`<div class="pd-r"><span>${l}</span><b>${esc(v)}</b><button type="button" onclick="cp('${esc(v)}')">⧉ Copy</button></div>`;
 const wait=d.status==='claimed';
 b.innerHTML=`<div class="pd"><div class="pd-h"><h2>Payment details</h2><button type="button" onclick="depClose()" aria-label="Close">✕</button></div>
 ${wait?`<div class="pd-w"><b>Waiting for confirmation</b><p>Thanks! We are checking your payment. Your wallet is credited as soon as it is confirmed and you will get a notification.</p></div>`:`<div class="pd-w"><b>IMPORTANT — USE YOUR REFERENCE</b><p>Type the reference below in the <b>reference / narration</b> box when you send the money, so we can find your payment.</p></div>`}
 <div class="pd-ref"><small>YOUR REFERENCE</small><strong>${esc(d.ref)}</strong><button type="button" onclick="cp('${esc(d.ref)}')">⧉ Copy reference</button></div>
 <div class="pd-box">${row('Account name',d.payName||'')}${row('MoMo number',d.payNumber||'')}${row('Amount','GH₵'+(+d.amount).toFixed(2))}</div>
 ${wait?'':`<p class="pd-t">Time left <b id="depTime">${depClock(left())}</b></p><button type="button" class="pd-go" onclick="depPaid('${d.id}')">I have paid</button><button type="button" class="pd-c" onclick="depCancel('${d.id}')">Cancel</button>`}</div>`;
 if(!wait)depT=setInterval(()=>{const t=$('depTime');if(!t)return clearInterval(depT);const l=left();if(l<=0){clearInterval(depT);b.innerHTML='<div class="pd"><div class="pd-h"><h2>Time is up</h2><button type="button" onclick="depClose()">✕</button></div><p class="s">This payment request expired. If you already paid, contact support with your reference <b>'+esc(d.ref)+'</b>. Otherwise start again.</p></div>'}else t.textContent=depClock(l)},1000);
 clearInterval(depP);depP=setInterval(depPoll,8000)}
function depClose(){clearInterval(depT);clearInterval(depP);$('depBox').style.display='none'}
async function depHist(){try{if(!$('depHist')&&$('topBtn'))$('topBtn').closest('.card').insertAdjacentHTML('afterend','<div class="card compact-card" id="depHist"></div>');const r=await callAuth('depositStatus',{}),box=$('depHist'),l=(r.deposits||[]).filter(d=>d.status!=='cancelled');if(box)box.innerHTML=l.length?'<h3>Recent top-ups</h3>'+l.map(d=>`<div class="row"><span>${esc(d.ref)}<br><small>${esc(nDate(d.created))}</small></span><b>${'GH₵'+(+d.amount).toFixed(2)}<br><small>${d.status==='approved'?'completed':d.status==='claimed'?'checking':esc(d.status)}</small></b></div>`).join(''):''}catch(e){}}
async function depPoll(){if(!user)return;try{const r=await callAuth('depositStatus',{}),d=(r.deposits||[])[0];if(d&&(d.status==='claimed'||d.status==='approved'||d.status==='pending'&&new Date(d.expiresAt)>Date.now()))depDraw(d);else{$('depBox')&&($('depBox').style.display='none');clearInterval(depP)}depHist()}catch(e){}}
async function depPaid(id){try{const r=await callAuth('depositPaid',{id});depDraw(r.deposit);toast('Thanks! We will confirm your payment shortly')}catch(e){toast(e.message)}}
async function depCancel(id){try{await callAuth('depositCancel',{id});depDraw(null);toast('Cancelled')}catch(e){toast(e.message)}}
$('topBtn').onclick=async()=>{const amt=+$('top').value;if(!user||amt<1)return toast('Enter an amount');
 let p=$('topPhone');if(!$('depHist'))$('topBtn').closest('.card').insertAdjacentHTML('afterend','<div class="card compact-card" id="depHist"></div>');
 if(!p){$('top').insertAdjacentHTML('afterend','<label for="topPhone" style="margin-top:10px">Your phone number (we text you a receipt)</label><input id="topPhone" inputmode="numeric" maxlength="10" placeholder="0xxxxxxxxx">');p=$('topPhone');p.value=localStorage.topPhone||''}
 const btn=$('topBtn');btn.disabled=true;
 try{localStorage.topPhone=p.value.trim();const r=await callAuth('depositStart',{amount:amt,phone:p.value.trim()});depDraw(r.deposit)}catch(e){toast(e.message)}finally{btn.disabled=false}};

/* ---------- Track an order: by phone number or tracking ID ---------- */
const fmtDate=c=>{try{const d=c&&c.toDate?c.toDate():(c?new Date(c):null);return d&&!isNaN(d)?d.toLocaleString():''}catch(e){return''}};
const card=o=>`<div style="margin-top:14px"><div class="row"><span>Tracking ID</span><b style="word-break:break-all;text-align:right">${esc(o.id)}</b></div><div class="row"><span>Item</span><b>${esc(o.netName)} ${esc(o.label)}</b></div><div class="row"><span>Number</span><b>${esc(o.phone)}</b></div>${fmtDate(o.created)?`<div class="row"><span>Date</span><b>${esc(fmtDate(o.created))}</b></div>`:''}<div class="row"><span>Status</span><span class="pill ${pc(o.status)}">${esc(o.status)}</span></div></div>`;
const helpLine=()=>`<p class="s" style="margin-top:14px">Delayed? <a href="${$('wa').href}">Chat admin on WhatsApp</a></p>`;
async function track(){
 const q=$('tid').value.trim();if(!q)return;
 const box=$('tres');
 if(/^0\d{9}$/.test(q)){
  box.innerHTML='<p class="s" style="margin-top:14px">Searching recent orders…</p>';
  try{
   const r=await callPublic('trackByPhone',{phone:q}),list=(r&&r.orders)||[];
   box.innerHTML=list.length?'<p class="s" style="margin-top:14px">Recent orders for '+esc(q)+'</p>'+list.map(card).join('<hr class="track-sep">')+helpLine():'<p class="s" style="margin-top:14px">No recent orders found for this number.</p>';
  }catch(e){box.innerHTML='<p class="s" style="margin-top:14px">We could not search right now. Please check your internet and try again.</p>'}
  return;
 }
 let d=null;
 try{d=await db.collection('orders').doc(q).get()}catch(e){}
 box.innerHTML=d&&d.exists?card(d.data())+helpLine():'<p class="s" style="margin-top:14px">No order found. Check your tracking ID, or search with the phone number you used.</p>';
}
$('tbtn').onclick=track;
$('tid').addEventListener('keydown',e=>{if(e.key==='Enter')track()});

/* ---------- Withdraw to Mobile Money ---------- */
const wdNames={MTN:'MTN',TELECEL:'Telecel',AT:'AirtelTigo'};
const wdLabel={processing:['Processing','pe'],paid:['Sent','ok'],review:['Pending','pe'],failed:['Failed · refunded','fa']};
const wdRow=x=>{const l=wdLabel[x.status]||wdLabel.processing,when=fmtDate(x.created);return `<div class="row"><span><b>Withdrawal to Mobile Money</b><br><small class="s">${esc(wdNames[x.network]||x.network)} ${esc(x.phone)}${when?' · '+esc(when):''}</small></span><span style="text-align:right"><b>-GH₵${(+x.amount).toFixed(2)}</b><br><span class="pill ${l[1]}">${l[0]}</span></span></div>`};
const newId=()=>(window.crypto&&crypto.randomUUID)?crypto.randomUUID():[...Array(32)].map(()=>Math.floor(Math.random()*16).toString(16)).join('');
function showWd(){
 const setup=!wdAccount||wdSetupMode;
 $('wdSetup').classList.toggle('hide',!setup);$('wdMain').classList.toggle('hide',setup);
 $('wdSetupTitle').textContent=wdAccount?'Change your withdrawal number':'Add your withdrawal number';
 $('wdCancel').classList.toggle('hide',!wdAccount);
 if(wdAccount){$('wdSavedNum').textContent=(wdNames[wdAccount.network]||wdAccount.network)+' · '+wdAccount.phone;$('wdSavedName').textContent=wdAccount.name||''}
 $('wdSetupHelp').textContent='For your safety we send a 6-digit code to the email you used to create your account ('+(wdEmailHint||'your email')+').'+(wdCanVerify?'':' Verification is not switched on yet, so please contact support.');
}
function resetCodes(){$('wdCodes').classList.add('hide');$('wdSetupForm').classList.remove('hide');$('wdEmailCode').value='';$('wdNotice').textContent=''}
async function loadWithdrawals(){
 if(!user)return;
 if(!$('wdName').value&&user.displayName)$('wdName').value=user.displayName;
 try{
  const r=await callAuth('myWithdrawals',{});
  wdInfo={min:+r.min||5,fee:+r.fee||0};wdRows=r.withdrawals||[];
  wdAccount=r.account||null;wdCanVerify=r.canVerify!==false;wdEmailHint=r.email||'';
  $('wdHint').textContent='Minimum GH₵'+wdInfo.min.toFixed(2)+' per withdrawal.'+(wdInfo.fee?' A GH₵'+wdInfo.fee.toFixed(2)+' fee applies.':'')+' Money is sent to your verified Mobile Money number, usually within a few minutes.';
  $('wdList').innerHTML=wdRows.length?'<p class="s" style="margin-top:16px"><b>Recent withdrawals</b></p>'+wdRows.slice(0,5).map(wdRow).join(''):'';
  showWd();
  if(rerenderActivity)rerenderActivity();
  if(wdRows.some(x=>x.status==='processing')&&wdPoll<10){wdPoll++;setTimeout(loadWithdrawals,20000)}
 }catch(e){}
}
/* Adding or changing the withdrawal number: a code goes to the account email AND by SMS; both must be entered */
async function sendCodes(){
 const phone=$('wdPhone').value.trim(),name=$('wdName').value.trim(),net=$('wdNet').value,notice=$('wdNotice');
 notice.textContent='';
 if(!okPhone(phone))return toast('Enter a valid 10-digit Mobile Money number');
 if(name.length<2)return toast('Enter the name on your Mobile Money account');
 const b=$('wdSend'),rb=$('wdResend'),label=b.textContent;b.disabled=true;rb.disabled=true;b.textContent='Sending…';
 try{
  const r=await callAuth('startPayoutVerification',{network:net,phone,name});
  wdResendAt=Date.now()+60000;
  $('wdSetupForm').classList.add('hide');$('wdCodes').classList.remove('hide');
  $('wdSentInfo').textContent='We sent a 6-digit code to '+(r.email||'your email')+'. It expires in 10 minutes. Check your spam folder if you do not see it.';
  toast('Code sent to your email');
 }catch(e){notice.textContent=(e&&e.message)||'Could not send the codes. Please try again.';toast(notice.textContent)}
 finally{b.disabled=false;rb.disabled=false;b.textContent=label}
}
$('wdSend').onclick=sendCodes;
$('wdResend').onclick=()=>{if(Date.now()<wdResendAt)return toast('Please wait a minute before asking for a new code');sendCodes()};
$('wdChange').onclick=()=>{wdSetupMode=true;resetCodes();showWd()};
$('wdCancel').onclick=()=>{wdSetupMode=false;resetCodes();showWd()};
$('wdConfirm').onclick=async()=>{
 const e=$('wdEmailCode').value.trim();
 if(!/^\d{6}$/.test(e))return toast('Enter the 6-digit code from your email');
 const b=$('wdConfirm'),label=b.textContent;b.disabled=true;b.textContent='Verifying…';
 try{
  const r=await callAuth('confirmPayoutNumber',{emailCode:e});
  wdAccount=r.account;wdSetupMode=false;resetCodes();$('wdPhone').value='';
  toast('Withdrawal number saved ✅');showWd();$('wdNotice').textContent='Your withdrawal number is saved. You can now withdraw to it.';loadWithdrawals();
 }catch(err){const n=$('wdNotice');n.textContent=(err&&err.message)||'Verification failed. Please try again.';toast(n.textContent)}
 finally{b.disabled=false;b.textContent=label}
};
/* Withdrawing: always to the verified number saved on the account */
$('wdBtn').onclick=async()=>{
 if(wdBusy||!user)return;
 if(!wdAccount)return toast('Add and verify your withdrawal number first');
 const amount=Math.round(+$('wdAmt').value*100)/100,notice=$('wdNotice');
 notice.textContent='';
 if(!(amount>=wdInfo.min))return toast('The minimum withdrawal is GH₵'+wdInfo.min.toFixed(2));
 if(amount>walletBalance)return toast('You only have GH₵'+walletBalance.toFixed(2)+' in your wallet');
 if(amount<=wdInfo.fee)return toast('That amount is too small after the withdrawal fee');
 const get=(amount-wdInfo.fee).toFixed(2);
 if(!confirm('Withdraw GH₵'+amount.toFixed(2)+' to '+(wdNames[wdAccount.network]||'')+' '+wdAccount.phone+' ('+(wdAccount.name||'')+')?'+(wdInfo.fee?'\nA fee of GH₵'+wdInfo.fee.toFixed(2)+' applies, so you will receive GH₵'+get+'.':'')))return;
 wdBusy=true;$('wdBtn').disabled=true;$('wdBtn').textContent='Processing…';
 if(wdId&&wdIdAmt!==amount)wdId=null;
 if(!wdId){wdId='wd-'+newId();wdIdAmt=amount}
 try{
  const r=await callAuth('requestWithdrawal',{requestId:wdId,amount});
  wdId=null;
  notice.textContent=r.message||'';
  if(r.ok!==false)$('wdAmt').value='';
  toast(r.ok===false?'Withdrawal not completed':'Withdrawal requested ✅');
  wdPoll=0;loadWithdrawals();
 }catch(e){
  const msg=(e&&e.message)||'';
  // A network drop keeps the same request id, so tapping again can never withdraw twice
  if(!/failed to fetch|network|load failed/i.test(msg))wdId=null;
  notice.textContent=msg||'Could not send the withdrawal. Please try again.';
  toast(notice.textContent);
 }finally{wdBusy=false;$('wdBtn').disabled=false;$('wdBtn').textContent='Withdraw'}
};
/* Opening a tracking link from an SMS (…/?track=ORDER_ID) goes straight to that order */
(function(){try{const t=new URLSearchParams(location.search).get('track');if(t){$('tid').value=t.trim().slice(0,60);show('track');track()}}catch(e){}})();

/* Admin link: shown only to signed-in admins, and takes them to the admin dashboard */
let isAdmin=false,adminHref='/admin/';
function showAdminLinks(){['adminMenu','adminTile'].forEach(id=>$(id).classList.toggle('hide',!isAdmin))}
async function checkAdmin(){
 const me=user;isAdmin=false;showAdminLinks();
 if(!me)return;
 try{const r=await callAuth('adminInfo',{});if(user===me){isAdmin=!!r.admin;adminHref=r.url||'/admin/'}}catch(e){isAdmin=false}
 showAdminLinks();
}
function openAdmin(){closeMenu();location.href=adminHref||'/admin/'}
/* Opening a policy link (…/?page=terms, privacy or refund) shows that page */
(function(){try{const pg=new URLSearchParams(location.search).get('page');if(['terms','privacy','refund'].includes(pg))show(pg)}catch(e){}})();

const HOLI={christmas:['❄️','❄️','Merry Christmas from Sabrix Data GH! 🎄 Thank you for being part of our family.'],newyear:['🎆','🎉','Happy New Year from Sabrix Data GH! 🎆 Wishing you a great year ahead.'],easter:['🐣','🌷','Happy Easter from Sabrix Data GH! 🐣 Blessings to you and your family.'],eid:['🌙','⭐','Eid Mubarak from Sabrix Data GH! 🌙 Wishing you peace and joy.'],independence:['🇬🇭','⭐','Happy Independence Day from Sabrix Data GH! 🇬🇭 Ghana, we celebrate you.']};
function siteNotices(){const m=S.maintenance||{},ho=S.holiday||{};let mb=document.getElementById('maintBar');
 if(!m.on||!m.msg){if(mb)mb.remove();mb=null}else{if(!mb){mb=document.createElement('div');mb.id='maintBar';document.body.prepend(mb)}mb.textContent='\u26A0\uFE0F '+m.msg}
 let hb=document.getElementById('holiBar'),fx=document.getElementById('holiFx');const H=HOLI[ho.type||'christmas'];
 if(!ho.on||!H){if(hb)hb.remove();if(fx)fx.remove()}else{
  if(!hb&&sessionStorage.holiOff!=='1'){hb=document.createElement('div');hb.id='holiBar';mb?mb.after(hb):document.body.prepend(hb)}
  if(hb){hb.className=ho.type||'christmas';hb.innerHTML=esc(ho.msg||H[2])+'<button type="button" aria-label="Close" onclick="sessionStorage.holiOff=\'1\';document.getElementById(\'holiBar\').remove();sizeBars()">✕</button>'}
  if(!fx){fx=document.createElement('div');fx.id='holiFx';fx.innerHTML=Array.from({length:12},(_,k)=>`<i style="left:${Math.round(Math.random()*96)}%;font-size:${14+Math.round(Math.random()*16)}px;animation-duration:${8+Math.round(Math.random()*9)}s;animation-delay:-${Math.round(Math.random()*12)}s">${k%3?H[1]:H[0]}</i>`).join('');document.body.appendChild(fx)}}
 const xm=!!(ho.on&&(ho.type||'christmas')==='christmas');document.body.classList.toggle('xmas',xm);let xl=document.getElementById('xmasLights');if(xm&&!xl){xl=document.createElement('div');xl.id='xmasLights';document.body.appendChild(xl)}else if(!xm&&xl)xl.remove();
 sizeBars();
 const key=(m.msg||'')+(m.type||'');let nm=document.getElementById('noticeModal');
 if(m.on&&m.popup&&m.msg&&sessionStorage.noticeSeen!==key){if(!nm){nm=document.createElement('div');nm.id='noticeModal';nm.innerHTML='<div><h2>\u26A0\uFE0F Important notice</h2><p id="noticeTxt"></p><button type="button" id="noticeOk">OK</button></div>';document.body.appendChild(nm);document.getElementById('noticeOk').onclick=()=>{sessionStorage.noticeSeen=key;nm.remove()}}document.getElementById('noticeTxt').textContent=m.msg}else if(nm&&!(m.on&&m.popup))nm.remove()}
function sizeBars(){const mb=document.getElementById('maintBar'),hb=document.getElementById('holiBar'),mh=mb?mb.offsetHeight:0;document.documentElement.style.setProperty('--mh',mh+'px');document.documentElement.style.setProperty('--bars',(mh+(hb?hb.offsetHeight:0))+'px')}
const _applyS=applyS;applyS=function(){_applyS.apply(this,arguments);siteNotices()};siteNotices();

/* ---------- Support menu and Support & Complaints ---------- */
function supMenu(){let m=$('supMenu');if(m){m.remove();return}m=document.createElement('div');m.id='supMenu';const em=S.supportEmail||S.email||'';
 m.innerHTML=`<div class="sm-h"><b>Customer Support</b><small>Get help from our team</small></div><button type="button" onclick="$('supMenu').remove();show('support')">${agi('headphones')} Support Center</button>${em?`<a href="mailto:${esc(em)}">${agi('message-square')} Email Support</a>`:''}<a href="${esc($('wa').href)}" target="_blank" rel="noopener">${agi('message-circle')} WhatsApp Chat</a>`;document.body.appendChild(m)}
let SUPC=[],SUPCUR=null,supT=null;
const supStat=s=>s==='closed'?'closed':'open';
async function supLoad(){const w=$('supLinks');if(w&&!w.dataset.d){w.dataset.d=1;const em=S.supportEmail||S.email||'',ch='https://whatsapp.com/channel/0029VbE3LNy47XeE0wOw5N3B',L=[['WhatsApp Support','Chat with our support team directly on WhatsApp, the fastest way to reach us.',$('wa').href],em&&['Email Support',em,'mailto:'+em],['WhatsApp Community','Connect with other users & resellers',S.communityLink||ch],S.groupLink&&['Official Group','Ask questions & get help from the group',S.groupLink],['Updates Channel','Announcements, offers & new services',S.channelLink||ch]].filter(Boolean);w.innerHTML=L.map(x=>`<a class="sup-l" href="${esc(x[2])}" target="_blank" rel="noopener"><b>${esc(x[0])}</b><small>${esc(x[1])}</small></a>`).join('')}
 try{const r=await callAuth('complaintList',{});SUPC=r.complaints||[];supList();if(SUPCUR)supOpen(SUPCUR,1)}catch(e){}
 clearInterval(supT);supT=setInterval(()=>{if($('v-support').classList.contains('hide'))return clearInterval(supT);if(SUPCUR)supOpen(SUPCUR,1)},8000)}
function supList(){$('supN').textContent=SUPC.filter(c=>c.status!=='closed').length+' open';$('supList').innerHTML=SUPC.map(c=>`<button type="button" class="sup-c ${c.id===SUPCUR?'on':''}" onclick="supOpen('${c.id}')"><b>${esc(c.subject)}</b>${c.unread?'<i class="dot"></i>':''}<span><em class="st ${supStat(c.status)}">${supStat(c.status)}</em> ${esc(c.category)} <span>${esc(nDate(c.created))}</span></span></button>`).join('')||'<p class="s">No complaints yet. Tap New Complaint to start one.</p>'}
async function supOpen(id,quiet){SUPCUR=id;try{const r=await callAuth('complaintGet',{id}),c=r.complaint;supList();$('supThread').innerHTML=`<div class="sup-th"><div><b>${esc(c.subject)}</b><small>${esc(c.category)} · opened ${esc(nDate(c.created))} <span class="away">● We reply within 24 hours</span></small></div><em class="st ${supStat(c.status)}">${supStat(c.status)}</em></div><div class="sup-msgs" id="supMsgs">${c.msgs.map(m=>`<div class="sm ${m.from==='admin'?'a':'u'}"><p>${esc(m.text)}</p><small>${m.from==='admin'?'Sabrix support · ':''}${esc(nDate(m.at))}</small></div>`).join('')}</div><div class="sup-in"><input id="supIn" placeholder="Type a message..." onkeydown="if(event.key==='Enter')supSend()"><button type="button" onclick="supSend()">Send</button></div>`;const m=$('supMsgs');if(m&&!quiet)m.scrollTop=m.scrollHeight}catch(e){if(!quiet)toast(e.message)}}
async function supSend(){const t=$('supIn').value.trim();if(!t||!SUPCUR)return;$('supIn').value='';try{await callAuth('complaintSend',{id:SUPCUR,text:t});supOpen(SUPCUR)}catch(e){toast(e.message)}}
function supNew(){$('supForm').classList.toggle('hide')}
async function supCreate(){const s=$('supSub').value.trim(),t=$('supTxt').value.trim();if(!s||!t)return toast('Add a subject and describe the problem');try{const r=await callAuth('complaintCreate',{subject:s,category:$('supCat').value,text:t});$('supSub').value='';$('supTxt').value='';$('supForm').classList.add('hide');toast('Complaint sent');SUPCUR=r.id;supLoad()}catch(e){toast(e.message)}}

document.addEventListener('click',e=>{const m=$('supMenu');if(m&&!m.contains(e.target)&&!e.target.closest('[onclick*="supMenu"]'))m.remove()});

/* ---------- Welcome pop-up: benefits for customers, deposit help for agents (editable in the admin) ---------- */
const T0=Date.now();
const WEL_DEF={secs:10,cust:{on:true,title:'🌟 BECOME A SABRIX AGENT',text:'Why become an agent?\n\n1. Cheaper prices: agents buy data at special agent prices.\n2. Earn more: sell to your own customers and keep the profit.\n3. Your own wallet: top up once and buy anytime, withdraw your money when you want.\n4. Agent dashboard: see your sales, delivery speed and updates in one place.\n5. Priority support: your complaints are answered first.\n\nTap "Become an agent" to get started.'},agent:{on:true,title:'🚨 HOW TO TOP UP YOUR WALLET',text:'Please read:\n\n1. Tap Top Up, enter the amount and generate your payment.\n2. Send exactly that amount to the MoMo number shown.\n3. Type your reference (it starts with SDP) in the reference box when you send the money.\n4. Tap "I have paid".\n5. We confirm your payment, your wallet is credited and you get a notification and an SMS.\n\nWithdrawals: tap Withdraw, enter the amount and your MoMo number. We review it and send your money.'}};
function welcomeCheck(){const user_=typeof user!=='undefined'?user:null,kind=(user_&&isAgent&&!custMode)?'agent':'customer';
 if(document.getElementById('welcome'))return;if(Date.now()-T0<(user_?5000:3000))return;
 if(document.getElementById('noticeModal'))return;if(sessionStorage['wel_'+kind])return;
 const W=S.welcome||{},cfg=Object.assign({},WEL_DEF[kind==='agent'?'agent':'cust'],W[kind==='agent'?'agent':'cust']||{});if(cfg.on===false){sessionStorage['wel_'+kind]='1';return}
 const secs=Math.max(0,+(W.secs??WEL_DEF.secs));let left=secs;const el=document.createElement('div');el.id='welcome';
 el.innerHTML=`<div class="sheet"><div class="grip"></div><div class="wh"><div class="wic">📢</div><span class="wtag">Official Platform Notice</span><h2>${esc(cfg.title)}</h2></div><div class="wb">${esc(cfg.text)}</div><div class="wf">${kind==='customer'?'<button type="button" class="alt" id="welAgent">Become an agent</button>':''}<button type="button" id="welOk" disabled>Got it, thanks! (${left})</button></div></div>`;
 document.body.appendChild(el);const ok=document.getElementById('welOk'),close=()=>{sessionStorage['wel_'+kind]='1';el.remove()};
 const t=setInterval(()=>{left--;if(left<=0){clearInterval(t);ok.disabled=false;ok.textContent='Got it, thanks!'}else ok.textContent='Got it, thanks! ('+left+')'},1000);if(secs<=0){ok.disabled=false;ok.textContent='Got it, thanks!'}
 ok.onclick=()=>{clearInterval(t);close()};const ag=document.getElementById('welAgent');if(ag)ag.onclick=()=>{clearInterval(t);close();show('agent')}}
setInterval(welcomeCheck,2500);

/* ---------- Christmas card decoration (customer banner + agent greeting) ---------- */
const XTREE='<svg class="xd-tree" viewBox="0 0 120 150" aria-hidden="true"><polygon points="60,4 66,20 84,20 70,31 76,48 60,38 44,48 50,31 36,20 54,20" fill="#FFC400"/><polygon points="60,26 92,68 28,68" fill="#1f7a3a"/><polygon points="60,50 100,98 20,98" fill="#17692f"/><polygon points="60,78 108,130 12,130" fill="#115a27"/><rect x="53" y="130" width="14" height="14" fill="#7a4a21"/><ellipse cx="60" cy="146" rx="40" ry="4.5" fill="#d62828"/><path d="M36 60Q60 70 84 58M28 92Q60 106 92 90M22 122Q60 138 98 120" stroke="#FFC400" stroke-width="2" fill="none" stroke-dasharray="3 4"/><circle cx="48" cy="60" r="4" fill="#FF4F00"/><circle cx="72" cy="76" r="4" fill="#FFC400"/><circle cx="40" cy="98" r="4.5" fill="#ff3b30"/><circle cx="78" cy="108" r="4" fill="#fff"/><circle cx="60" cy="92" r="3.5" fill="#38bdf8"/><circle cx="30" cy="124" r="4" fill="#FFC400"/><circle cx="90" cy="124" r="4.5" fill="#ff3b30"/></svg>';
function xmasChip(){const n=new Date(),d=Math.round((new Date(n.getFullYear(),11,25)-new Date(n.getFullYear(),n.getMonth(),n.getDate()))/864e5);return d>1?'Christmas in '+d+' days':d===1?'Christmas is tomorrow!':d===0?"It's Christmas Day! 🎄":''}
function xmasDecor(){const xm=document.body.classList.contains('xmas');
 if(!xm){document.querySelectorAll('.xd,.xd-ice,.xd-tree').forEach(e=>e.remove());return}
 const ho=S.holiday||{},msg=ho.msg||'From all of us at '+(S.name||'Sabrix Data GH')+', we wish you a joyful Christmas and a prosperous New Year.',chip=xmasChip();
 const head=`<div class="xd xd-head"><span class="xm-title">Merry Christmas!</span><p class="xm-msg">${esc(msg)}</p>${chip?`<span class="xm-chip">${esc(chip)}</span>`:''}</div>`;
 [['.hero2 .h2-copy','afterbegin'],['#agHello','afterbegin']].forEach(([sel,pos])=>{const el=document.querySelector(sel);if(!el||el.querySelector(':scope > .xd'))return;el.insertAdjacentHTML(pos,head);const host=el.matches('.h2-copy')?el.parentElement:el;if(!host.querySelector(':scope > .xd-ice')){host.insertAdjacentHTML('beforeend','<div class="xd-ice"></div>'+XTREE)}})}
setInterval(xmasDecor,1500);

/* hide a service everywhere once the admin has hidden it (menus, quick links, dashboard slide) */
function hiddenAct(a){const m=/openSvc\('([a-z0-9_-]+)'\)/.exec(a||'');if(!m)return false;const id=m[1];if(id==='boost')return !!(S.smm&&S.smm.hidden);const s=(S.services||[]).find(x=>x.id===id);return !!s&&s.enabled===false}
setInterval(()=>{const hid=!!(S.smm&&S.smm.hidden);document.querySelectorAll('.sl.s3').forEach(e=>{e.style.display=hid?'none':''})},1500);