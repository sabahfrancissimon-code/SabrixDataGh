// SHARED CONFIG: used by the site and /admin. Fill these in.
const FIREBASE_CONFIG={apiKey:"AIzaSyAf4I3ifoBZUHExwRm-RAku_xxlHxdI99U",authDomain:"sabrix-data-hub.firebaseapp.com",projectId:"sabrix-data-hub",storageBucket:"sabrix-data-hub.firebasestorage.app",messagingSenderId:"420453169301",appId:"1:420453169301:web:18bb05f26fdb109290839c"};
const PAYSTACK_PUBLIC_KEY="pk_live_d758246dfdf22f7aa3627d70fbfd473168e9e8bb"; // public key only
// Starting content. After first admin login everything is edited from /admin.
const DEFAULTS={
 "name": "Sabrix Data Gh",
 "logo": "",
 "heroTitle": "Affordable Data Bundles",
 "heroSub": "MTN, AirtelTigo & Telecel. Fast and reliable.",
 "about": "Ghana's trusted place for cheap, instant MTN, AirtelTigo and Telecel data bundles.",
 "email": "info.sabrixtech@gmail.com",
 "phone": "0207761836",
 "whatsapp": "233207761836",
 "fee": 2,
 "est": "2026",
 "siteUrl": "",
 "smsSender": "",
 "smsBuyer": true,
 "smsBeneficiary": false,
 "footerNote": "Built with ❤️ in Ghana",
 "services": [{"id": "waec", "name": "WAEC Results Checker", "tagline": "BECE & WASSCE", "icon": "🎓", "img": "img/waec.webp", "colors": ["#3b2fa0", "#f2b705"], "available": false, "note": "", "items": [{"label": "BECE Results Checker", "price": 0, "off": false, "kfMatch": "BECE"}, {"label": "WASSCE Results Checker", "price": 0, "off": false, "kfMatch": "WASSCE"}]}, {"id": "netflix", "name": "Netflix", "tagline": "Premium streaming plans", "icon": "🎬", "img": "img/netflix.webp", "colors": ["#e50914", "#8f0610"], "available": false, "note": "", "items": [{"label": "Netflix Profile – 1 Month", "price": 0}, {"label": "Netflix Full Account – 1 Month", "price": 0}]}, {"id": "vnumbers", "name": "Virtual Numbers", "tagline": "SMS verification numbers", "icon": "📱", "img": "img/vnumbers.webp", "colors": ["#0ea5e9", "#0b5fa5"], "available": false, "note": "", "items": [{"label": "WhatsApp verification number", "price": 0, "fsProduct": "whatsapp", "fsCountry": "england"}, {"label": "Telegram verification number", "price": 0, "fsProduct": "telegram", "fsCountry": "england"}, {"label": "Other app verification number", "price": 0, "fsProduct": "other", "fsCountry": "england"}]}],
 "agentFee": 50,
 "agentAlertPhone": "",
 "agentPayNumber": "0207761836",
 "agentPayName": "Sabrix Data Gh",
 "smm": {"enabled": false, "markup": 40, "usdRate": 0, "items": []},
 "socials": [
  {
   "n": "Facebook",
   "u": "https://facebook.com/yourpage"
  },
  {
   "n": "Instagram",
   "u": "https://instagram.com/yourpage"
  },
  {
   "n": "TikTok",
   "u": "https://tiktok.com/@yourpage"
  },
  {
   "n": "X",
   "u": "https://x.com/yourpage"
  },
  {
   "n": "Telegram",
   "u": "https://t.me/yourchannel"
  }
 ],
 "categories": [
  {
   "id": "mtn",
   "name": "MTN",
   "code": "MTN",
   "img": "img/mtn.jpg",
   "enabled": true,
   "items": [
    {
     "label": "1GB",
     "gb": 1,
     "price": 5.30
    },
    {
     "label": "2GB",
     "gb": 2,
     "price": 9.60
    },
    {
     "label": "3GB",
     "gb": 3,
     "price": 13.90
    },
    {
     "label": "4GB",
     "gb": 4,
     "price": 18.50
    },
    {
     "label": "5GB",
     "gb": 5,
     "price": 22.70
    },
    {
     "label": "6GB",
     "gb": 6,
     "price": 27.90
    },
    {
     "label": "8GB",
     "gb": 8,
     "price": 35.60
    },
    {
     "label": "10GB",
     "gb": 10,
     "price": 44.50
    },
    {
     "label": "15GB",
     "gb": 15,
     "price": 65.60
    },
    {
     "label": "20GB",
     "gb": 20,
     "price": 86.10
    },
    {
     "label": "25GB",
     "gb": 25,
     "price": 110.20
    },
    {
     "label": "30GB",
     "gb": 30,
     "price": 127.80
    },
    {
     "label": "40GB",
     "gb": 40,
     "price": 178.30
    },
    {
     "label": "50GB",
     "gb": 50,
     "price": 220.00
    },
    {
     "label": "100GB",
     "gb": 100,
     "price": 390
    }
   ]
  },
  {
   "id": "at",
   "name": "AirtelTigo",
   "code": "AT-iShare",
   "img": "img/airteltigo.png",
   "enabled": true,
   "items": [
    {
     "label": "1GB",
     "gb": 1,
     "price": 4.95
    },
    {
     "label": "2GB",
     "gb": 2,
     "price": 8.90
    },
    {
     "label": "3GB",
     "gb": 3,
     "price": 12.80
    },
    {
     "label": "5GB",
     "gb": 5,
     "price": 21.20
    },
    {
     "label": "10GB",
     "gb": 10,
     "price": 40.20
    },
    {
     "label": "15GB",
     "gb": 15,
     "price": 59.80
    },
    {
     "label": "20GB",
     "gb": 20,
     "price": 79.50
    },
    {
     "label": "30GB",
     "gb": 30,
     "price": 108
    },
    {
     "label": "50GB",
     "gb": 50,
     "price": 175
    }
   ]
  },
  {
   "id": "telecel",
   "name": "Telecel",
   "code": "Telecel",
   "img": "img/telecel.png",
   "enabled": true,
   "items": [
    {
     "label": "5GB",
     "gb": 5,
     "price": 22
    },
    {
     "label": "10GB",
     "gb": 10,
     "price": 41
    },
    {
     "label": "15GB",
     "gb": 15,
     "price": 60
    },
    {
     "label": "20GB",
     "gb": 20,
     "price": 80
    },
    {
     "label": "30GB",
     "gb": 30,
     "price": 118
    },
    {
     "label": "50GB",
     "gb": 50,
     "price": 198.00
    },
    {
     "label": "100GB",
     "gb": 100,
     "price": 370
    }
   ]
  }
 ]
};


// Phone notifications for agents: paste the Web Push key pair from Firebase (Project settings, Cloud Messaging, Web Push certificates). Leave empty to turn them off.
const FCM_VAPID_KEY="BLWhxKT3dSfAfPcWy4O10c_tXA1_WjHC4L45x13iB8cyFUzxfa8rFP7U34TekxD6WJ71w7ku1t5zp8BIJJCHiGE";

// Google Analytics 4: paste your Measurement ID here (looks like G-ABC123XYZ). Leave empty to turn tracking off.
const GA_MEASUREMENT_ID="G-XE0KCL70TH";

// ---- Cloudflare Worker backend (free) ----
const WORKER_URL="https://sabrix-api.tidev66.workers.dev"; // paste your Worker URL, no slash at end
const callApi=name=>async data=>{const u=firebase.auth().currentUser,t=u?await u.getIdToken():"";
  const r=await sfetch(WORKER_URL+"/"+name,{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+t},body:JSON.stringify(data||{})});
  const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.error||"Request failed");return {data:j}};
/* Merge saved services with defaults (adds new ones, fills missing images, migrates old BECE/WASSCE cards into one WAEC card) */
function mergeServices(saved){
 saved=Array.isArray(saved)?saved:[];const D=DEFAULTS.services||[],old={};
 saved.forEach(x=>{if(x.id==='bece'||x.id==='wassce')old[x.id]=x});
 const out=saved.filter(x=>x.id!=='bece'&&x.id!=='wassce').map(s=>{const d=D.find(x=>x.id===s.id);return d&&s.img===undefined?{...s,img:d.img}:s}).map(s=>{const d=D.find(x=>x.id===s.id);if(d)(s.items||[]).forEach(it=>{const di=(d.items||[]).find(y=>y.label===it.label);if(di)['kfMatch','fsProduct','fsCountry'].forEach(k=>{if(di[k]&&it[k]===undefined)it[k]=di[k]})});return s});
 D.forEach(d=>{if(!out.some(x=>x.id===d.id)){const n=JSON.parse(JSON.stringify(d));if(d.id==='waec'){if(old.bece)n.items[0].price=+((old.bece.items||[])[0]||{}).price||0;if(old.wassce)n.items[1].price=+((old.wassce.items||[])[0]||{}).price||0}out.push(n)}});
 const ix=id=>{const k=D.findIndex(x=>x.id===id);return k<0?99:k};
 return out.sort((a,b)=>ix(a.id)-ix(b.id));
}

/* Social media boost platforms (shared by the site and admin) */
const SMM_PLATFORMS=[
 {id:'instagram',n:'Instagram',k:['instagram','insta '],c:['#f58529','#dd2a7b'],e:'IG'},
 {id:'facebook',n:'Facebook',k:['facebook','fb '],c:['#1877f2','#0b4fb3'],e:'f'},
 {id:'tiktok',n:'TikTok',k:['tiktok','tik tok'],c:['#25f4ee','#fe2c55'],e:'TT'},
 {id:'youtube',n:'YouTube',k:['youtube'],c:['#ff0000','#a30000'],e:'▶'},
 {id:'twitter',n:'Twitter / X',k:['twitter','tweet','x.com'],c:['#111827','#374151'],e:'X'},
 {id:'spotify',n:'Spotify',k:['spotify'],c:['#1db954','#0b7a35'],e:'♫'},
 {id:'snapchat',n:'Snapchat',k:['snapchat'],c:['#fffc00','#e6c200'],e:'👻'},
 {id:'linkedin',n:'LinkedIn',k:['linkedin'],c:['#0a66c2','#064a8f'],e:'in'},
 {id:'telegram',n:'Telegram',k:['telegram'],c:['#2aabee','#1a7db3'],e:'✈'},
 {id:'discord',n:'Discord',k:['discord'],c:['#5865f2','#3b45b5'],e:'DC'},
 {id:'twitch',n:'Twitch',k:['twitch'],c:['#9146ff','#5d2bb3'],e:'TV'},
 {id:'soundcloud',n:'SoundCloud',k:['soundcloud'],c:['#ff5500','#b33c00'],e:'☁'}];
function smmPlatform(t){t=String(t||'').toLowerCase()+' ';const p=SMM_PLATFORMS.find(p=>p.k.some(k=>t.includes(k)));return p?p.id:'other'}

const SMM_LOGO_SVG={"all": "<svg viewBox=\"0 0 48 48\" width=\"100%\" height=\"100%\" aria-hidden=\"true\"><rect width=\"48\" height=\"48\" rx=\"12\" fill=\"#334155\"/><g fill=\"#fff\"><rect x=\"10\" y=\"10\" width=\"11\" height=\"11\" rx=\"3\"/><rect x=\"27\" y=\"10\" width=\"11\" height=\"11\" rx=\"3\"/><rect x=\"10\" y=\"27\" width=\"11\" height=\"11\" rx=\"3\"/><rect x=\"27\" y=\"27\" width=\"11\" height=\"11\" rx=\"3\"/></g></svg>", "facebook": "<svg viewBox=\"0 0 48 48\" width=\"100%\" height=\"100%\" aria-hidden=\"true\"><circle cx=\"24\" cy=\"24\" r=\"24\" fill=\"#1877f2\"/><path fill=\"#fff\" d=\"M27 40V27h4l.7-5H27v-3c0-1.4.4-2.4 2.4-2.4H32v-4.4c-.4-.1-1.9-.2-3.6-.2-3.6 0-6 2.2-6 6.2V22h-4v5h4v13z\"/></svg>", "instagram": "<svg viewBox=\"0 0 48 48\" width=\"100%\" height=\"100%\" aria-hidden=\"true\"><defs><linearGradient id=\"ig\" x1=\"0\" y1=\"1\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#fdc468\"/><stop offset=\".35\" stop-color=\"#f5513b\"/><stop offset=\".65\" stop-color=\"#d6249f\"/><stop offset=\"1\" stop-color=\"#5b51d8\"/></linearGradient></defs><rect width=\"48\" height=\"48\" rx=\"13\" fill=\"url(#ig)\"/><rect x=\"12\" y=\"12\" width=\"24\" height=\"24\" rx=\"7\" fill=\"none\" stroke=\"#fff\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"3\"/><circle cx=\"24\" cy=\"24\" r=\"5.6\" fill=\"none\" stroke=\"#fff\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"3\"/><circle cx=\"31.4\" cy=\"16.6\" r=\"1.8\" fill=\"#fff\"/></svg>", "youtube": "<svg viewBox=\"0 0 48 48\" width=\"100%\" height=\"100%\" aria-hidden=\"true\"><rect width=\"48\" height=\"48\" rx=\"12\" fill=\"#fff\"/><rect x=\"4\" y=\"11\" width=\"40\" height=\"26\" rx=\"8\" fill=\"#f00\"/><path fill=\"#fff\" d=\"M20 17.5v13l11-6.5z\"/></svg>", "twitter": "<svg viewBox=\"0 0 48 48\" width=\"100%\" height=\"100%\" aria-hidden=\"true\"><rect width=\"48\" height=\"48\" rx=\"12\" fill=\"#000\"/><path fill=\"#fff\" transform=\"translate(8 8) scale(1.33)\" d=\"M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z\"/></svg>", "tiktok": "<svg viewBox=\"0 0 48 48\" width=\"100%\" height=\"100%\" aria-hidden=\"true\"><rect width=\"48\" height=\"48\" rx=\"12\" fill=\"#000\"/><path fill=\"#25f4ee\" transform=\"translate(11 10) scale(1.1)\" d=\"M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z\"/><path fill=\"#fff\" transform=\"translate(10 9) scale(1.1)\" d=\"M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z\"/></svg>", "spotify": "<svg viewBox=\"0 0 48 48\" width=\"100%\" height=\"100%\" aria-hidden=\"true\"><circle cx=\"24\" cy=\"24\" r=\"24\" fill=\"#1ed760\"/><g fill=\"none\" stroke=\"#000\" stroke-linecap=\"round\"><path d=\"M12.5 19c7.5-2.2 16.5-1.4 23.5 2.6\" stroke-width=\"3.4\"/><path d=\"M14 25.8c6.4-1.7 13.6-1 19 2.1\" stroke-width=\"3\"/><path d=\"M15.4 32.2c5.2-1.2 10.6-.7 15 1.8\" stroke-width=\"2.6\"/></g></svg>", "snapchat": "<svg viewBox=\"0 0 48 48\" width=\"100%\" height=\"100%\" aria-hidden=\"true\"><rect width=\"48\" height=\"48\" rx=\"12\" fill=\"#fffc00\"/><path fill=\"#fff\" stroke=\"#000\" stroke-width=\"1.8\" stroke-linejoin=\"round\" d=\"M24 11c-4.2 0-7 3-7 7.2 0 1.6.2 2.8.2 3.8-1.2.5-2.8.8-3.8 1.3.5 1.3 1.8 1.7 3.2 1.9-.7 2.3-2.5 3.8-4.6 4.2.4 1.1 2.3 1.4 3.9 1.6.4.8.5 1.7 1.3 1.7 1 0 2.4-.9 4.8-.9s3.8.9 4.8.9c.8 0 .9-.9 1.3-1.7 1.6-.2 3.5-.5 3.9-1.6-2.1-.4-3.9-1.9-4.6-4.2 1.4-.2 2.7-.6 3.2-1.9-1-.5-2.6-.8-3.8-1.3 0-1 .2-2.2.2-3.8 0-4.2-2.8-7.2-7-7.2z\"/></svg>", "linkedin": "<svg viewBox=\"0 0 48 48\" width=\"100%\" height=\"100%\" aria-hidden=\"true\"><rect width=\"48\" height=\"48\" rx=\"12\" fill=\"#0a66c2\"/><rect x=\"11\" y=\"19\" width=\"5.4\" height=\"17\" fill=\"#fff\"/><circle cx=\"13.7\" cy=\"13.4\" r=\"3.2\" fill=\"#fff\"/><path fill=\"#fff\" d=\"M20.5 19h5.1v2.3c.9-1.6 2.8-2.7 5.4-2.7 5 0 6 3.2 6 7.5V36h-5.4v-8.4c0-2 0-4.5-2.7-4.5s-3.1 2.1-3.1 4.4V36h-5.3z\"/></svg>", "telegram": "<svg viewBox=\"0 0 48 48\" width=\"100%\" height=\"100%\" aria-hidden=\"true\"><circle cx=\"24\" cy=\"24\" r=\"24\" fill=\"#2aabee\"/><path fill=\"#fff\" d=\"M10.6 23.4 35.8 13.7c1.2-.4 2.3.3 1.9 2.1l-4.3 20.1c-.3 1.4-1.1 1.7-2.3 1.1l-6.4-4.7-3.1 3c-.3.3-.6.6-1.3.6l.5-6.6 12-10.8c.5-.5-.1-.7-.8-.3L14.1 27.5l-6.3-2c-1.4-.4-1.4-1.4.3-2.1z\"/></svg>", "discord": "<svg viewBox=\"0 0 48 48\" width=\"100%\" height=\"100%\" aria-hidden=\"true\"><rect width=\"48\" height=\"48\" rx=\"12\" fill=\"#5865f2\"/><path fill=\"#fff\" d=\"M34 15.3a24 24 0 0 0-5.7-1.7l-.7 1.4a21 21 0 0 0-6.2 0l-.7-1.4A24 24 0 0 0 15 15.3C11.4 20.6 10.5 25.7 11 30.7c2.1 1.6 4.3 2.6 6.4 3.2l1.6-2.6c-.9-.3-1.8-.7-2.6-1.3l.6-.5c4.9 2.3 10.4 2.3 15.2 0l.6.5c-.8.6-1.7 1-2.6 1.3l1.6 2.6c2.2-.6 4.3-1.6 6.4-3.2.6-5.8-1-10.8-3.2-15.4zM20.2 27.7c-1.3 0-2.3-1.2-2.3-2.6s1-2.6 2.3-2.6 2.3 1.2 2.3 2.6-1 2.6-2.3 2.6zm8.6 0c-1.3 0-2.3-1.2-2.3-2.6s1-2.6 2.3-2.6 2.3 1.2 2.3 2.6-1 2.6-2.3 2.6z\"/></svg>", "twitch": "<svg viewBox=\"0 0 48 48\" width=\"100%\" height=\"100%\" aria-hidden=\"true\"><rect width=\"48\" height=\"48\" rx=\"12\" fill=\"#9146ff\"/><path fill=\"#fff\" fill-rule=\"evenodd\" d=\"M13 9l-3 6v22h7.5V41h4l4-4h6.5l7-7V9zm22 19-4.5 4.5h-7.2l-4 4v-4H15V12h20z\"/><path fill=\"#fff\" d=\"M30 17.5h-3V26h3zm-8 0h-3V26h3z\"/></svg>", "soundcloud": "<svg viewBox=\"0 0 48 48\" width=\"100%\" height=\"100%\" aria-hidden=\"true\"><rect width=\"48\" height=\"48\" rx=\"12\" fill=\"#ff5500\"/><g stroke=\"#fff\" stroke-width=\"2.4\" stroke-linecap=\"round\"><path d=\"M10 31v-4M14 33v-8M18 33v-11M22 33v-13\"/></g><path fill=\"#fff\" d=\"M25.5 33V19.8c1.6-1 3.4-1.5 5.2-1.3 3.5.4 5.7 3.1 5.8 6.1 2.8-.5 5.2 1.4 5.2 4 0 2.4-1.8 4.4-4.2 4.4z\"/></svg>", "other": "<svg viewBox=\"0 0 48 48\" width=\"100%\" height=\"100%\" aria-hidden=\"true\"><rect width=\"48\" height=\"48\" rx=\"12\" fill=\"#7c3aed\"/><path fill=\"#fff\" d=\"M24 10l3.2 8.8L36 22l-8.8 3.2L24 34l-3.2-8.8L12 22l8.8-3.2z\"/></svg>"};
// Encrypted requests and responses. keygen.mjs fills in the public key (safe to be public).
const PAYLOAD_PUBLIC_KEY={"key_ops":["encrypt"],"ext":true,"alg":"RSA-OAEP-256","kty":"RSA","n":"y69d5fHJ60xNpZw-r-PDZNvj4MoIMpyS8pmqU9ZiOwVVohPn1l_xlu6DYPSNr3gbX4UuIZ2lpZ6U1vLZ8YXce1oHeShoJm8Bko_nlQ_oL3TqtjJF6HyEkXrELUmYTOKCYNrs273E7LspL3ajVmc4D8mY2NrznwwrVXY-e-eCZNtVZg6VYRpWUzHoEUeWjGvVpIhpI95dxUDKLZ0K7vdo-7IKvV_lnnVj791pDWOLVn0Es3P3bLNRQpbckBvfsBaPhTD_1SiNBhcg-JvOLdFt1yZdXuqnVG8-iWGWm2FGg9rSdoQiHQy2oJylzvP6bh65EzwiLqtpGezVYODPHEva4Q","e":"AQAB"};
async function sfetch(url,o){
 if(!PAYLOAD_PUBLIC_KEY)return fetch(url,o);
 const b64=a=>{let s='';new Uint8Array(a).forEach(x=>s+=String.fromCharCode(x));return btoa(s)},un=s=>Uint8Array.from(atob(s),x=>x.charCodeAt(0)),C=crypto.subtle;
 const pub=await C.importKey('jwk',PAYLOAD_PUBLIC_KEY,{name:'RSA-OAEP',hash:'SHA-256'},false,['encrypt']);
 const key=await C.generateKey({name:'AES-GCM',length:256},true,['encrypt','decrypt']),iv=crypto.getRandomValues(new Uint8Array(12));
 const body=JSON.stringify({k:b64(await C.encrypt({name:'RSA-OAEP'},pub,await C.exportKey('raw',key))),iv:b64(iv),d:b64(await C.encrypt({name:'AES-GCM',iv},key,new TextEncoder().encode(o.body||'{}')))});
 const r=await fetch(url,{...o,headers:{...o.headers,'x-enc':'1'},body}),j=await r.json();
 if(!j.e)return new Response(JSON.stringify(j),{status:r.status});
 return new Response(await C.decrypt({name:'AES-GCM',iv:un(j.iv)},key,un(j.d)),{status:r.status});
}