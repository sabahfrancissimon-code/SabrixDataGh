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
 "services": [
  {
   "id": "bece",
   "name": "BECE Voucher",
   "tagline": "Result checker card",
   "icon": "🎓",
   "colors": [
    "#0fa968",
    "#06784a"
   ],
   "available": false,
   "note": "",
   "items": [
    {
     "label": "BECE Result Checker",
     "price": 0
    }
   ]
  },
  {
   "id": "wassce",
   "name": "WASSCE Voucher",
   "tagline": "Result checker card",
   "icon": "📚",
   "colors": [
    "#6c5ce7",
    "#3d2fb8"
   ],
   "available": false,
   "note": "",
   "items": [
    {
     "label": "WASSCE Result Checker",
     "price": 0
    }
   ]
  },
  {
   "id": "netflix",
   "name": "Netflix",
   "tagline": "Premium streaming plans",
   "icon": "🎬",
   "colors": [
    "#e50914",
    "#8f0610"
   ],
   "available": false,
   "note": "",
   "items": [
    {
     "label": "Netflix Profile – 1 Month",
     "price": 0
    },
    {
     "label": "Netflix Full Account – 1 Month",
     "price": 0
    }
   ]
  },
  {
   "id": "vnumbers",
   "name": "Virtual Numbers",
   "tagline": "SMS verification numbers",
   "icon": "📱",
   "colors": [
    "#0ea5e9",
    "#0b5fa5"
   ],
   "available": false,
   "note": "",
   "items": [
    {
     "label": "WhatsApp verification number",
     "price": 0
    },
    {
     "label": "Telegram verification number",
     "price": 0
    },
    {
     "label": "Other app verification number",
     "price": 0
    }
   ]
  }
 ],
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

// ---- Cloudflare Worker backend (free) ----
const WORKER_URL="https://sabrix-api.tidev66.workers.dev"; // paste your Worker URL, no slash at end
const callApi=name=>async data=>{const u=firebase.auth().currentUser,t=u?await u.getIdToken():"";
  const r=await fetch(WORKER_URL+"/"+name,{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+t},body:JSON.stringify(data||{})});
  const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.error||"Request failed");return {data:j}};