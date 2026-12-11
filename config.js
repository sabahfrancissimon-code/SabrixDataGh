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
     "price": 4.15
    },
    {
     "label": "2GB",
     "gb": 2,
     "price": 8.3
    },
    {
     "label": "3GB",
     "gb": 3,
     "price": 12.45
    },
    {
     "label": "4GB",
     "gb": 4,
     "price": 16.6
    },
    {
     "label": "5GB",
     "gb": 5,
     "price": 20.75
    },
    {
     "label": "6GB",
     "gb": 6,
     "price": 24.9
    },
    {
     "label": "8GB",
     "gb": 8,
     "price": 33.2
    },
    {
     "label": "10GB",
     "gb": 10,
     "price": 41.5
    },
    {
     "label": "15GB",
     "gb": 15,
     "price": 62
    },
    {
     "label": "20GB",
     "gb": 20,
     "price": 82
    },
    {
     "label": "25GB",
     "gb": 25,
     "price": 102
    },
    {
     "label": "30GB",
     "gb": 30,
     "price": 122
    },
    {
     "label": "40GB",
     "gb": 40,
     "price": 162
    },
    {
     "label": "50GB",
     "gb": 50,
     "price": 202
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
     "price": 4
    },
    {
     "label": "2GB",
     "gb": 2,
     "price": 8
    },
    {
     "label": "3GB",
     "gb": 3,
     "price": 12
    },
    {
     "label": "5GB",
     "gb": 5,
     "price": 19
    },
    {
     "label": "10GB",
     "gb": 10,
     "price": 37
    },
    {
     "label": "15GB",
     "gb": 15,
     "price": 55
    },
    {
     "label": "20GB",
     "gb": 20,
     "price": 73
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
     "price": 190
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

// Google Analytics 4: paste your Measurement ID here (looks like G-ABC123XYZ). Leave empty to turn tracking off.
const GA_MEASUREMENT_ID="G-XE0KCL70TH";

// ---- Cloudflare Worker backend (free) ----
const WORKER_URL="https://sabrix-api.tidev66.workers.dev"; // paste your Worker URL, no slash at end
const callApi=name=>async data=>{const u=firebase.auth().currentUser,t=u?await u.getIdToken():"";
  const r=await fetch(WORKER_URL+"/"+name,{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+t},body:JSON.stringify(data||{})});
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
