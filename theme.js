/* ============================================================
   SATURDAY — Monochromatic 3D Theme Pack
   ============================================================ */
(function(){
"use strict";
if(window.__SATURDAY_THEME__)return;
window.__SATURDAY_THEME__=true;

const css=`
body[data-theme]{ --card-grad:linear-gradient(160deg,var(--card-hi) 0%,var(--card) 45%,var(--card-lo) 100%); --btn-grad:linear-gradient(180deg,var(--accent2) 0%,var(--accent) 45%,var(--accent-dark) 100%); --sh-1:0 1px 2px var(--sh-c1); --sh-2:0 3px 10px var(--sh-c1); --sh-3:0 8px 22px var(--sh-c2); --sh-4:0 14px 40px var(--sh-c2); --inset-hi:inset 0 1px 0 var(--hi-c); --inset-lo:inset 0 -1px 0 var(--dark-c); --inset-duo:inset 0 1px 0 var(--hi-c),inset 0 -1px 0 var(--dark-c); background:radial-gradient(900px 520px at 85% -8%,var(--accent-glow),transparent),radial-gradient(700px 420px at -10% 105%,var(--accent-glow),transparent),var(--bg) !important; color:var(--txt); }
body[data-theme="blue"]{ --bg:#081422; --bg2:#0f2544; --card:#1a3a6b; --card-hi:#2c5590; --card-lo:#0d1f3d; --accent:#4a9eff; --accent2:#a8d5ff; --accent-dark:#2560c4; --accent-glow:rgba(74,158,255,0.22); --hi-c:rgba(168,213,255,0.28); --dark-c:rgba(0,8,20,0.60); --sh-c1:rgba(0,8,20,0.70); --sh-c2:rgba(0,8,20,0.90); --txt:#e6f2ff; --mut:#7a9cc8; --h1-grad:linear-gradient(90deg,#a8d5ff,#4a9eff 45%,#e6f2ff); --blue:#4a9eff; --sky:#a8d5ff; --org:#4a9eff; --gold:#a8d5ff; }
body[data-theme="gold"]{ --bg:#140e05; --bg2:#2a2010; --card:#3d2e15; --card-hi:#5c4420; --card-lo:#1e1508; --accent:#f5c842; --accent2:#ffe8a3; --accent-dark:#b8912a; --accent-glow:rgba(245,200,66,0.22); --hi-c:rgba(255,232,163,0.32); --dark-c:rgba(10,8,4,0.65); --sh-c1:rgba(10,8,4,0.75); --sh-c2:rgba(10,8,4,0.90); --txt:#fff5d6; --mut:#b8a070; --h1-grad:linear-gradient(90deg,#ffe8a3,#f5c842 45%,#fff5d6); --blue:#f5c842; --sky:#ffe8a3; --org:#f5c842; --gold:#ffe8a3; }
body[data-theme="silver"]{ --bg:#101014; --bg2:#1e1e24; --card:#2c2c34; --card-hi:#42424e; --card-lo:#1a1a20; --accent:#d4d4dc; --accent2:#f0f0f5; --accent-dark:#8a8a96; --accent-glow:rgba(212,212,220,0.20); --hi-c:rgba(240,240,245,0.38); --dark-c:rgba(6,6,8,0.65); --sh-c1:rgba(6,6,8,0.75); --sh-c2:rgba(6,6,8,0.90); --txt:#f0f0f5; --mut:#9a9aa8; --h1-grad:linear-gradient(90deg,#f0f0f5,#d4d4dc 45%,#ffffff); --blue:#d4d4dc; --sky:#f0f0f5; --org:#d4d4dc; --gold:#f0f0f5; }
body[data-theme="red"]{ --bg:#140505; --bg2:#2a0d0d; --card:#3d1818; --card-hi:#5c2424; --card-lo:#1e0a0a; --accent:#ff5757; --accent2:#ffb3a3; --accent-dark:#c22828; --accent-glow:rgba(255,87,87,0.22); --hi-c:rgba(255,179,163,0.30); --dark-c:rgba(10,3,3,0.65); --sh-c1:rgba(10,3,3,0.75); --sh-c2:rgba(10,3,3,0.90); --txt:#ffe8e0; --mut:#b88a80; --h1-grad:linear-gradient(90deg,#ffb3a3,#ff5757 45%,#ffe8e0); --blue:#ff5757; --sky:#ffb3a3; --org:#ff5757; --gold:#ffb3a3; }
body[data-theme] header{ background:var(--card-grad) !important; box-shadow:var(--sh-3), var(--inset-duo) !important; }
body[data-theme] header::after{ background:linear-gradient(90deg,transparent,var(--accent),var(--accent2),transparent) !important; }
body[data-theme] h1{ background:var(--h1-grad) !important; -webkit-background-clip:text !important; background-clip:text !important; color:transparent !important; text-shadow:0 1px 0 var(--hi-c), 0 3px 10px var(--accent-glow) !important; filter:drop-shadow(0 2px 4px var(--sh-c1)) !important; }
body[data-theme] .sub{color:var(--mut) !important}
body[data-theme] .orb{ background:radial-gradient(circle at 35% 30%,var(--accent2) 0%,var(--accent) 42%,var(--bg2) 92%) !important; box-shadow:inset 0 3px 8px rgba(255,255,255,0.45),inset 0 -4px 8px rgba(0,0,0,0.55),0 5px 16px var(--sh-c2),0 0 28px var(--accent-glow) !important; }
body[data-theme] .ib, body[data-theme] .chips button, body[data-theme] .row button, body[data-theme] .att{ background:var(--card-grad) !important; border:1px solid var(--hi-c) !important; box-shadow:var(--sh-2), var(--inset-duo) !important; transition:transform .12s ease,box-shadow .12s ease !important; color:var(--txt) !important; }
body[data-theme] .mic, body[data-theme] .go, body[data-theme] .row .pri, body[data-theme] .fs button{ background:var(--btn-grad) !important; color:#fff !important; border:1px solid var(--hi-c) !important; box-shadow:0 4px 14px var(--sh-c2),0 0 22px var(--accent-glow),inset 0 2px 2px rgba(255,255,255,0.35),inset 0 -2px 3px rgba(0,0,0,0.35) !important; transition:transform .12s ease,box-shadow .12s ease !important; }
body[data-theme] .ib:active, body[data-theme] .chips button:active, body[data-theme] .row button:active, body[data-theme] .att:active, body[data-theme] .mic:active, body[data-theme] .go:active, body[data-theme] .fs button:active, body[data-theme] .card:active, body[data-theme] nav button:active{ transform:translateY(2px) scale(0.98); box-shadow:var(--sh-1), var(--inset-hi) !important; }
body[data-theme] .card, body[data-theme] .tl, body[data-theme] .pc, body[data-theme] .a{ background:var(--card-grad) !important; border:1px solid var(--hi-c) !important; box-shadow:var(--sh-3), var(--inset-duo) !important; }
body[data-theme] .card::before, body[data-theme] .card::after{ color:var(--accent2) !important; text-shadow:0 0 8px var(--accent-glow) !important; }
body[data-theme] .card b{color:var(--txt) !important}
body[data-theme] .card em{ background:var(--card-lo) !important; color:var(--accent2) !important; border:1px solid var(--hi-c) !important; box-shadow:inset 0 1px 0 var(--hi-c) !important; }
body[data-theme] .pc b, body[data-theme] .tl b, body[data-theme] .dh h2{color:var(--accent2) !important}
body[data-theme] .tl u{color:var(--accent2) !important}
body[data-theme] .pc p{color:var(--txt) !important}
body[data-theme] .u{ background:var(--btn-grad) !important; box-shadow:var(--sh-2), var(--inset-hi) !important; color:#fff !important; }
body[data-theme] .a{ border-left:3px solid var(--accent) !important; }
body[data-theme] .a b{color:var(--accent2) !important}
body[data-theme] .a .sp, body[data-theme] .sp{ border-color:var(--accent) !important; color:var(--accent2) !important; }
body[data-theme] form{ background:rgba(0,0,0,0.88) !important; border-top:1px solid var(--hi-c) !important; box-shadow:0 -2px 0 var(--hi-c) inset,0 -8px 24px var(--sh-c2) !important; }
body[data-theme] textarea, body[data-theme] .sheet input, body[data-theme] .sheet textarea, body[data-theme] .fs input{ background:var(--bg) !important; border:1px solid var(--dark-c) !important; box-shadow:inset 0 2px 6px var(--sh-c1),inset 0 -1px 0 var(--hi-c) !important; color:var(--txt) !important; }
body[data-theme] textarea:focus, body[data-theme] .sheet input:focus{ border-color:var(--accent) !important; box-shadow:inset 0 2px 6px var(--sh-c1),0 0 0 3px var(--accent-glow) !important; }
body[data-theme] nav{ background:rgba(0,0,0,0.92) !important; border-top:1px solid var(--hi-c) !important; box-shadow:0 -2px 0 var(--hi-c) inset,0 -8px 24px var(--sh-c2) !important; }
body[data-theme] nav button{color:var(--mut) !important}
body[data-theme] nav button.on{ color:var(--accent2) !important; text-shadow:0 0 10px var(--accent-glow) !important; }
body[data-theme] .sheet{ background:var(--card-grad) !important; border-top:2px solid var(--accent) !important; box-shadow:0 -12px 40px var(--sh-c2) !important; }
body[data-theme] .sheet h2{color:var(--accent2) !important}
body[data-theme] .sheet label{color:var(--mut) !important}
body[data-theme] .orb2{ background:radial-gradient(circle at 38% 32%,#fff 0 7%,var(--accent2) 18%,var(--accent) 38%,var(--accent-dark) 62%,var(--bg2) 86%,var(--bg) 100%) !important; box-shadow:0 0 30px var(--accent-glow),0 0 64px var(--accent-glow),inset 0 0 28px rgba(255,255,255,0.35) !important; }
body[data-theme] .orb2::before{border-color:var(--accent2) !important}
body[data-theme] .wave i{ background:linear-gradient(180deg,var(--accent2),var(--accent)) !important; }
body[data-theme] .logo{filter:drop-shadow(0 0 14px var(--accent-glow)) !important}
body[data-theme] .hello b{ background:var(--h1-grad) !important; -webkit-background-clip:text !important; background-clip:text !important; color:transparent !important; }
body[data-theme] .stat{ color:var(--accent2) !important; text-shadow:0 0 10px var(--accent-glow) !important; }
body[data-theme] .ap{color:var(--accent2) !important;background:rgba(0,0,0,0.92) !important}
body[data-theme] .ap button{color:var(--accent) !important}
body[data-theme] #hsum{color:var(--accent2) !important}
body[data-theme] #hlist{color:var(--mut) !important}
body[data-theme] #stars{opacity:0.45;filter:saturate(0.8)}
body[data-theme="silver"] #stars{filter:grayscale(1) brightness(1.15)}
body[data-theme="blue"] #stars{filter:hue-rotate(180deg) saturate(0.9)}
body[data-theme="red"] #stars{filter:hue-rotate(-70deg) saturate(1.1)}
body[data-theme="gold"] #stars{filter:hue-rotate(-15deg) saturate(1.1)}
.theme-picker{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:6px 0 4px}
.th-btn{ position:relative; height:58px; border-radius:16px; border:2px solid transparent; cursor:pointer; padding:0; overflow:hidden; box-shadow:inset 0 2px 4px rgba(255,255,255,0.3),inset 0 -3px 6px rgba(0,0,0,0.45),0 4px 10px rgba(0,0,0,0.55); transition:transform .12s ease,box-shadow .12s ease; }
.th-btn:active{transform:translateY(2px) scale(0.96)}
.th-btn.th-blue{background:radial-gradient(circle at 30% 25%,#a8d5ff,#4a9eff 55%,#0a1628)}
.th-btn.th-gold{background:radial-gradient(circle at 30% 25%,#ffe8a3,#f5c842 55%,#140e05)}
.th-btn.th-silver{background:radial-gradient(circle at 30% 25%,#f0f0f5,#d4d4dc 55%,#101014)}
.th-btn.th-red{background:radial-gradient(circle at 30% 25%,#ffb3a3,#ff5757 55%,#140505)}
.th-btn.on{ border-color:#fff; box-shadow:0 0 0 3px rgba(255,255,255,0.35),inset 0 2px 4px rgba(255,255,255,0.4),inset 0 -3px 6px rgba(0,0,0,0.45),0 6px 16px rgba(0,0,0,0.7); }
.th-btn::after{ content:attr(data-label); position:absolute; bottom:3px;left:0;right:0; text-align:center; font-size:9.5px; font-weight:700; color:#fff; text-shadow:0 1px 2px #000,0 0 6px #000; letter-spacing:0.02em; }
`;

const styleEl=document.createElement("style");styleEl.textContent=css;document.head.appendChild(styleEl);

const KEY="theme3d";
const getTheme=()=>{try{return localStorage.getItem(KEY)||"blue"}catch(e){return "blue"}};
function applyTheme(t){ document.body.dataset.theme=t; try{localStorage.setItem(KEY,t)}catch(e){} document.querySelectorAll(".th-btn").forEach(b=>{ b.classList.toggle("on",b.dataset.th===t); }); }

function injectPicker(){
  const sheet=document.querySelector("#set .sheet");
  if(!sheet){return setTimeout(injectPicker,200);}
  const h2=sheet.querySelector("h2");
  if(!h2){return setTimeout(injectPicker,200);}
  if(sheet.querySelector(".theme-picker"))return;
  const wrap=document.createElement("div");
  wrap.innerHTML='<label>🎨 थीम — Monochromatic 3D</label><div class="theme-picker"><button type="button" class="th-btn th-blue" data-th="blue" data-label="BLUE"></button><button type="button" class="th-btn th-gold" data-th="gold" data-label="GOLD"></button><button type="button" class="th-btn th-silver" data-th="silver" data-label="SILVER"></button><button type="button" class="th-btn th-red" data-th="red" data-label="RED"></button></div>';
  h2.parentNode.insertBefore(wrap,h2.nextSibling);
  applyTheme(getTheme());
}

document.addEventListener("click",e=>{ const b=e.target.closest(".th-btn"); if(b&&b.dataset.th){applyTheme(b.dataset.th);} },{passive:true});

applyTheme(getTheme());
if(document.readyState==="loading"){ document.addEventListener("DOMContentLoaded",injectPicker); }else{ injectPicker(); }
})();
/* ============================================================
   SATURDAY — Premium Themes v3.0
   Noir Pro · Empire · Verdant · Solar
   ============================================================ */
(function(){
"use strict";
if(window.__SATURDAY_THEME_PRO__) return;
window.__SATURDAY_THEME_PRO__ = true;

const THEMES = [
  {
    id: "noir",
    label: "NOIR",
    desc: "Corporate · Trust",
    bg: "#05060f", bg2: "#0a1020",
    card: "#0e1628", cardHi: "#1a2742", cardLo: "#060a18",
    accent: "#3b82f6", accent2: "#8fc0ff", accentDark: "#1e40af",
    accentGlow: "rgba(59,130,246,0.28)",
    txt: "#eef4ff", mut: "#7a8fc0",
    gold: "#f6d58a", sky: "#8fc0ff", org: "#3b82f6",
    hi: "rgba(143,192,255,0.28)", dark: "rgba(0,4,12,0.65)",
    sh1: "rgba(0,4,12,0.75)", sh2: "rgba(0,4,12,0.92)",
    h1: "linear-gradient(90deg,#8fc0ff,#3b82f6 45%,#eef4ff)",
    swatch: "radial-gradient(circle at 30% 25%,#8fc0ff,#3b82f6 55%,#05060f)"
  },
  {
    id: "empire",
    label: "EMPIRE",
    desc: "Luxury · Prestige",
    bg: "#080604", bg2: "#16120a",
    card: "#211a0d", cardHi: "#3d3020", cardLo: "#0f0a04",
    accent: "#e8c47c", accent2: "#f6d58a", accentDark: "#a67c3a",
    accentGlow: "rgba(232,196,124,0.26)",
    txt: "#fff5d6", mut: "#b8a070",
    gold: "#f6d58a", sky: "#e8c47c", org: "#e8a03a",
    hi: "rgba(246,213,138,0.34)", dark: "rgba(8,6,4,0.7)",
    sh1: "rgba(8,6,4,0.78)", sh2: "rgba(8,6,4,0.94)",
    h1: "linear-gradient(90deg,#f6d58a,#e8a03a 45%,#fff5d6)",
    swatch: "radial-gradient(circle at 30% 25%,#f6d58a,#e8a03a 55%,#080604)"
  },
  {
    id: "verdant",
    label: "VERDANT",
    desc: "Growth · Wealth",
    bg: "#030f0a", bg2: "#081a12",
    card: "#0b2418", cardHi: "#153828", cardLo: "#04140c",
    accent: "#10b981", accent2: "#6ee7b7", accentDark: "#047857",
    accentGlow: "rgba(16,185,129,0.26)",
    txt: "#e6fff5", mut: "#7ab89a",
    gold: "#f0d878", sky: "#6ee7b7", org: "#10b981",
    hi: "rgba(110,231,183,0.30)", dark: "rgba(2,8,5,0.68)",
    sh1: "rgba(2,8,5,0.76)", sh2: "rgba(2,8,5,0.92)",
    h1: "linear-gradient(90deg,#6ee7b7,#10b981 45%,#e6fff5)",
    swatch: "radial-gradient(circle at 30% 25%,#6ee7b7,#10b981 55%,#030f0a)"
  },
  {
    id: "solar",
    label: "SOLAR",
    desc: "Energy · Action",
    bg: "#0d0705", bg2: "#1e100c",
    card: "#2a1610", cardHi: "#45261c", cardLo: "#150a06",
    accent: "#ff6b35", accent2: "#ffb08a", accentDark: "#c24415",
    accentGlow: "rgba(255,107,53,0.28)",
    txt: "#ffefe6", mut: "#b88a80",
    gold: "#ffd166", sky: "#ffb08a", org: "#ff6b35",
    hi: "rgba(255,176,138,0.30)", dark: "rgba(12,6,4,0.68)",
    sh1: "rgba(12,6,4,0.76)", sh2: "rgba(12,6,4,0.92)",
    h1: "linear-gradient(90deg,#ffb08a,#ff6b35 45%,#ffefe6)",
    swatch: "radial-gradient(circle at 30% 25%,#ffb08a,#ff6b35 55%,#0d0705)"
  }
];

/* ---------- Build CSS per theme ---------- */
function buildCSS(){
  return THEMES.map(t => `
body[data-theme="${t.id}"]{
  --bg:${t.bg}; --bg2:${t.bg2}; --card:${t.card}; --card-hi:${t.cardHi}; --card-lo:${t.cardLo};
  --accent:${t.accent}; --accent2:${t.accent2}; --accent-dark:${t.accentDark}; --accent-glow:${t.accentGlow};
  --txt:${t.txt}; --mut:${t.mut}; --blue:${t.sky}; --sky:${t.sky}; --org:${t.accent}; --gold:${t.gold};
  --h1-grad:${t.h1};
  --hi-c:${t.hi}; --dark-c:${t.dark}; --sh-c1:${t.sh1}; --sh-c2:${t.sh2};
  --card-grad:linear-gradient(160deg,${t.cardHi} 0%,${t.card} 45%,${t.cardLo} 100%);
  --btn-grad:linear-gradient(180deg,${t.accent2} 0%,${t.accent} 45%,${t.accentDark} 100%);
}
body[data-theme]{
  background:
    radial-gradient(900px 520px at 85% -8%, var(--accent-glow), transparent),
    radial-gradient(700px 420px at -10% 105%, var(--accent-glow), transparent),
    var(--bg) !important;
  color: var(--txt);
}
body[data-theme] header{background:rgba(0,0,0,.72)!important;backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);box-shadow:0 8px 30px #000a!important;border-bottom:0!important}
body[data-theme] header::after{background:linear-gradient(90deg,transparent,var(--accent),var(--accent2),var(--accent),transparent)!important}
body[data-theme] h1{background:var(--h1-grad)!important;-webkit-background-clip:text!important;background-clip:text!important;color:transparent!important;filter:drop-shadow(0 0 10px var(--accent-glow))!important}
body[data-theme] .sub{color:var(--mut)!important}
body[data-theme] .orb,body[data-theme] .orb2{background:radial-gradient(circle at 35% 30%,#fff 0 8%,var(--accent2) 22%,var(--accent) 45%,var(--accent-dark) 70%,var(--bg) 100%)!important;box-shadow:0 0 24px var(--accent-glow),0 0 48px var(--accent-glow),inset 0 0 20px rgba(255,255,255,.35)!important}
body[data-theme] .ib,body[data-theme] .chips button,body[data-theme] .row button,body[data-theme] .att{background:var(--card-grad)!important;border:1px solid var(--hi-c)!important;color:var(--txt)!important;box-shadow:inset 0 1px 0 var(--hi-c),0 4px 14px var(--sh-c1)!important}
body[data-theme] .mic,body[data-theme] .go,body[data-theme] .row .pri,body[data-theme] .fs button{background:var(--btn-grad)!important;color:#fff!important;border:0!important;box-shadow:0 6px 20px var(--sh-c2),0 0 24px var(--accent-glow),inset 0 2px 0 rgba(255,255,255,.28)!important}
body[data-theme] .card,body[data-theme] .tl,body[data-theme] .pc,body[data-theme] .a{background:var(--card-grad)!important;border:1px solid var(--hi-c)!important;box-shadow:0 8px 26px var(--sh-c2),inset 0 1px 0 var(--hi-c)!important}
body[data-theme] .a{border-left:3px solid var(--accent)!important}
body[data-theme] .a b{color:var(--accent2)!important}
body[data-theme] .u{background:var(--btn-grad)!important;color:#fff!important;box-shadow:0 6px 18px var(--accent-glow)!important}
body[data-theme] form{background:rgba(0,0,0,.88)!important;border-top:1px solid var(--hi-c)!important;box-shadow:0 -8px 28px var(--sh-c2)!important}
body[data-theme] textarea,body[data-theme] .sheet input,body[data-theme] .sheet textarea,body[data-theme] .fs input{background:var(--bg)!important;border:1px solid var(--dark-c)!important;color:var(--txt)!important;box-shadow:inset 0 2px 6px var(--sh-c1)!important}
body[data-theme] textarea:focus,body[data-theme] .sheet input:focus{border-color:var(--accent)!important;box-shadow:inset 0 2px 6px var(--sh-c1),0 0 0 3px var(--accent-glow)!important;outline:0}
body[data-theme] nav{background:rgba(0,0,0,.92)!important;border-top:1px solid var(--hi-c)!important;box-shadow:0 -8px 28px var(--sh-c2)!important}
body[data-theme] nav button{color:var(--mut)!important}
body[data-theme] nav button.on{color:var(--accent2)!important;text-shadow:0 0 10px var(--accent-glow)!important}
body[data-theme] .sheet{background:var(--card-grad)!important;border-top:2px solid var(--accent)!important;box-shadow:0 -12px 40px var(--sh-c2)!important}
body[data-theme] .sheet h2{color:var(--accent2)!important}
body[data-theme] .sheet label{color:var(--mut)!important}
body[data-theme] .wave i{background:linear-gradient(180deg,var(--accent2),var(--accent))!important}
body[data-theme] .stat{color:var(--accent2)!important;text-shadow:0 0 10px var(--accent-glow)!important}
body[data-theme] .card b,body[data-theme] .pc b,body[data-theme] .tl b{color:var(--accent2)!important}
body[data-theme] .card em{background:var(--accent)!important;color:#fff!important;border:0!important;font-weight:700}
body[data-theme] .hello b{background:var(--h1-grad)!important;-webkit-background-clip:text!important;background-clip:text!important;color:transparent!important}
body[data-theme] #stars{opacity:.5;filter:saturate(.9)}
body[data-theme="empire"] #stars{filter:hue-rotate(-15deg) saturate(1.2)}
body[data-theme="verdant"] #stars{filter:hue-rotate(90deg) saturate(1.1)}
body[data-theme="solar"] #stars{filter:hue-rotate(-40deg) saturate(1.3)}
`).join("\n");
}

/* ---------- Theme picker CSS ---------- */
const PICKER_CSS = `
.theme-picker{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:8px 0}
.th-btn{position:relative;height:62px;border-radius:14px;border:2px solid transparent;cursor:pointer;padding:0;overflow:hidden;box-shadow:inset 0 2px 4px rgba(255,255,255,.28),inset 0 -3px 6px rgba(0,0,0,.5),0 4px 12px rgba(0,0,0,.55);transition:transform .12s,box-shadow .15s}
.th-btn:active{transform:translateY(2px) scale(.96)}
.th-btn.on{border-color:#fff;box-shadow:0 0 0 3px rgba(255,255,255,.3),inset 0 2px 4px rgba(255,255,255,.4),0 6px 18px rgba(0,0,0,.7)}
.th-btn::after{content:attr(data-label);position:absolute;bottom:3px;left:0;right:0;text-align:center;font-size:9px;font-weight:800;color:#fff;text-shadow:0 1px 2px #000,0 0 6px #000;letter-spacing:.08em}
.th-btn::before{content:attr(data-desc);position:absolute;top:4px;left:0;right:0;text-align:center;font-size:8px;font-weight:600;color:rgba(255,255,255,.75);text-shadow:0 1px 2px #000;letter-spacing:.04em}
`;

/* ---------- Inject ---------- */
const styleEl = document.createElement("style");
styleEl.textContent = buildCSS() + PICKER_CSS;
document.head.appendChild(styleEl);

/* ---------- Theme API ---------- */
const STORAGE_KEY = "sat_theme";
function applyTheme(id){
  document.body.dataset.theme = id;
  try{ localStorage.setItem(STORAGE_KEY, id); }catch(e){}
  document.querySelectorAll(".th-btn").forEach(b => b.classList.toggle("on", b.dataset.th === id));
}
window.SAT_THEME = {
  get(){ try{ return localStorage.getItem(STORAGE_KEY) || "noir"; } catch(e){ return "noir"; } },
  set: applyTheme,
  list: THEMES.map(t => ({ id: t.id, label: t.label, desc: t.desc })),
  cycle(){
    const cur = this.get();
    const idx = THEMES.findIndex(t => t.id === cur);
    const next = THEMES[(idx + 1) % THEMES.length];
    applyTheme(next.id);
    return next;
  }
};

/* ---------- Picker injection into settings sheet ---------- */
function injectPicker(){
  const sheet = document.querySelector("#set .sheet");
  if(!sheet) { return setTimeout(injectPicker, 300); }
  if(sheet.querySelector(".theme-picker")) return;

  const h2 = sheet.querySelector("h2");
  const target = h2 && h2.nextSibling ? h2 : sheet.firstChild;

  const wrap = document.createElement("div");
  wrap.innerHTML = `
    <label style="display:block;font-size:12px;color:var(--mut);margin:12px 0 6px;font-weight:600">🎨 थीम — Professional Collection</label>
    <div class="theme-picker">
      ${THEMES.map(t => `<button type="button" class="th-btn" data-th="${t.id}" data-label="${t.label}" data-desc="${t.desc}" style="background:${t.swatch}"></button>`).join("")}
    </div>
  `;
  if(h2 && h2.parentNode === sheet){
    h2.parentNode.insertBefore(wrap, h2.nextSibling);
  } else {
    sheet.insertBefore(wrap, sheet.firstChild);
  }
  applyTheme(window.SAT_THEME.get());
}

document.addEventListener("click", e => {
  const btn = e.target.closest(".th-btn");
  if(btn && btn.dataset.th){ applyTheme(btn.dataset.th); }
}, { passive: true });

/* ---------- Init ---------- */
applyTheme(window.SAT_THEME.get());
if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", injectPicker);
else injectPicker();

})();
