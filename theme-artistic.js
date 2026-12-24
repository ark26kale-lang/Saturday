/* ============================================================
   SATURDAY — Artistic Colorful Themes v3.0
   6 Themes · Multi-Color Artistic Backgrounds · Distinct Layouts
   ============================================================ */
(function(){
"use strict";
if(window.__SAT_ARTISTIC_V3__) return;
window.__SAT_ARTISTIC_V3__ = true;

const THEMES = [
  {
    id:"aurora", name:"AURORA", tag:"Bento Glass",
    swatch:"conic-gradient(from 210deg,#00d2ff,#7c3aed,#ec4899,#10b981,#00d2ff)",
    mini:`<div style="display:flex;gap:3px;height:100%;padding:4px;box-sizing:border-box"><div style="flex:1;border-radius:6px;background:rgba(255,255,255,.18)"></div><div style="flex:1;display:flex;flex-direction:column;gap:3px"><div style="flex:1;border-radius:5px;background:rgba(0,210,255,.55)"></div><div style="flex:1;border-radius:5px;background:rgba(236,72,153,.55)"></div></div></div>`
  },
  {
    id:"sunset", name:"SUNSET", tag:"Editorial",
    swatch:"linear-gradient(135deg,#ff512f,#dd2476,#ffb347)",
    mini:`<div style="display:flex;flex-direction:column;gap:4px;height:100%;padding:5px;box-sizing:border-box"><div style="height:12px;width:65%;background:rgba(255,255,255,.85);border-radius:2px"></div><div style="flex:1;display:flex;gap:3px"><div style="flex:1;background:rgba(255,179,71,.7);border-radius:4px"></div><div style="flex:1;background:rgba(221,36,118,.6);border-radius:4px"></div></div></div>`
  },
  {
    id:"ocean", name:"OCEAN", tag:"Soft Cards",
    swatch:"linear-gradient(135deg,#00c9ff,#0072ff,#00d2b8,#ffb75e)",
    mini:`<div style="display:flex;flex-direction:column;gap:4px;height:100%;padding:4px;box-sizing:border-box"><div style="height:16px;border-radius:12px;background:rgba(0,201,255,.65)"></div><div style="flex:1;display:grid;grid-template-columns:1fr 1fr;gap:3px"><div style="border-radius:8px;background:rgba(255,255,255,.22)"></div><div style="border-radius:8px;background:rgba(0,210,184,.5)"></div></div></div>`
  },
  {
    id:"nebula", name:"NEBULA", tag:"Floating",
    swatch:"radial-gradient(circle at 20% 20%,#f472b6,#8b5cf6 50%,#1e1b4b)",
    mini:`<div style="position:relative;height:100%;padding:4px;box-sizing:border-box"><div style="position:absolute;top:6px;left:6px;width:26px;height:26px;border-radius:50%;background:radial-gradient(circle,#fff,#d8b4fe,#7c3aed)"></div><div style="position:absolute;bottom:6px;right:6px;width:34px;height:16px;border-radius:10px;background:rgba(244,114,182,.65)"></div></div>`
  },
  {
    id:"emerald", name:"EMERALD", tag:"Royal Gold",
    swatch:"linear-gradient(135deg,#059669,#064e3b,#d4af37,#10b981)",
    mini:`<div style="height:100%;padding:5px;box-sizing:border-box;border:1.5px solid #d4af37;border-radius:4px;display:flex;align-items:center;justify-content:center"><div style="width:60%;height:12px;border:1px solid #d4af37;background:rgba(16,185,129,.4);border-radius:2px"></div></div>`
  },
  {
    id:"neon", name:"NEON", tag:"Cyber HUD",
    swatch:"linear-gradient(135deg,#00f5ff,#ff00e5,#39ff14,#090014)",
    mini:`<div style="height:100%;padding:4px;box-sizing:border-box;background:repeating-linear-gradient(0deg,rgba(0,245,255,.15) 0 1px,transparent 1px 5px);display:flex;flex-direction:column;gap:3px"><div style="height:7px;width:50%;background:#00f5ff;clip-path:polygon(0 0,100% 0,88% 100%,0 100%)"></div><div style="flex:1;border:1px solid #ff00e5;background:rgba(255,0,229,.15);clip-path:polygon(0 0,100% 0,100% 85%,92% 100%,0 100%)"></div></div>`
  }
];

function buildCSS(){
  return `
/* ========== GLOBAL ARTISTIC BG LAYER ========== */
#artBg{position:fixed;inset:0;z-index:0;pointer-events:none;overflow:hidden;transition:opacity .3s}
#artBg .blob{position:absolute;border-radius:50%;filter:blur(70px);opacity:.65;animation:floatBlob 14s ease-in-out infinite}
#artBg .b1{width:65vw;height:65vw;top:-22vw;left:-18vw}
#artBg .b2{width:58vw;height:58vw;bottom:-20vw;right:-16vw;animation-delay:-5s}
#artBg .b3{width:48vw;height:48vw;top:38%;left:32%;animation-delay:-9s}
@keyframes floatBlob{50%{transform:translate3d(24px,-18px,0) scale(1.08)}}
body{position:relative;isolation:isolate}
header,#dash,#tools,#prof,#chat,nav{position:relative;z-index:2}

/* ========== THEME 1: AURORA — Bento Glass ========== */
html[data-theme="aurora"]{--accent:#38bdf8;--accent2:#c084fc;--accent3:#f472b6;--txt:#f8fafc;--mut:#94a3b8;--glass:rgba(15,23,42,.55);--bd:rgba(255,255,255,.16);--r:20px}
html[data-theme="aurora"] body{background:#050814;color:var(--txt);font-family:"Inter","Mukta",sans-serif}
html[data-theme="aurora"] #artBg .b1{background:#00d2ff} html[data-theme="aurora"] #artBg .b2{background:#ec4899} html[data-theme="aurora"] #artBg .b3{background:#7c3aed}
html[data-theme="aurora"] header{background:rgba(6,10,25,.55);backdrop-filter:blur(20px);border-bottom:1px solid var(--bd)}
html[data-theme="aurora"] .orb{background:linear-gradient(135deg,#00d2ff,#7c3aed,#ec4899);border-radius:14px}
html[data-theme="aurora"] h1{background:linear-gradient(90deg,#7dd3fc,#c084fc,#f472b6);-webkit-background-clip:text;background-clip:text;color:transparent}
html[data-theme="aurora"] .dash-hero{background:linear-gradient(135deg,rgba(0,210,255,.16),rgba(124,58,237,.16),rgba(236,72,153,.14));backdrop-filter:blur(18px);border:1px solid var(--bd);border-radius:22px;padding:20px;margin-bottom:14px}
html[data-theme="aurora"] .dash-grid{display:grid;grid-template-columns:1.35fr 1fr;gap:10px}
html[data-theme="aurora"] .dash-grid .card:first-child{grid-row:span 2;justify-content:center;background:linear-gradient(160deg,rgba(56,189,248,.22),rgba(15,23,42,.65))}
html[data-theme="aurora"] .card{background:var(--glass);backdrop-filter:blur(18px);border:1px solid var(--bd);border-radius:18px;padding:14px;color:#fff}
html[data-theme="aurora"] .card em{background:linear-gradient(90deg,#00d2ff,#7c3aed);color:#fff;border-radius:12px}
html[data-theme="aurora"] .a,html[data-theme="aurora"] .pc{background:var(--glass);backdrop-filter:blur(16px);border:1px solid var(--bd);border-radius:16px}
html[data-theme="aurora"] .u{background:linear-gradient(135deg,#0ea5e9,#7c3aed);color:#fff}
html[data-theme="aurora"] nav{background:rgba(6,10,25,.65);backdrop-filter:blur(20px);border-top:1px solid var(--bd)}
html[data-theme="aurora"] nav button.on{color:#7dd3fc}
html[data-theme="aurora"] textarea,html[data-theme="aurora"] .sheet input{background:rgba(10,15,35,.7);border:1px solid var(--bd);color:#fff;border-radius:14px}
html[data-theme="aurora"] .mic,html[data-theme="aurora"] .go{background:linear-gradient(135deg,#00d2ff,#7c3aed);color:#fff}

/* ========== THEME 2: SUNSET — Editorial Magazine ========== */
html[data-theme="sunset"]{--accent:#ff7a45;--accent2:#ffb347;--accent3:#dd2476;--txt:#fff7ed;--mut:#f5c7b8;--glass:rgba(45,12,28,.62);--bd:rgba(255,179,71,.32);--r:6px}
html[data-theme="sunset"] body{background:#160714;color:var(--txt);font-family:"Mukta","Inter",serif}
html[data-theme="sunset"] #artBg .b1{background:#ff512f;opacity:.55} html[data-theme="sunset"] #artBg .b2{background:#dd2476;opacity:.55} html[data-theme="sunset"] #artBg .b3{background:#ffb347;opacity:.45}
html[data-theme="sunset"] header{background:rgba(25,8,20,.75);border-bottom:2px solid #ff7a45;flex-direction:column;align-items:flex-start;gap:6px}
html[data-theme="sunset"] .orb{display:none}
html[data-theme="sunset"] h1{font-size:26px;letter-spacing:.04em;color:#ffb347}
html[data-theme="sunset"] .dash-hero{background:linear-gradient(135deg,rgba(255,81,47,.24),rgba(221,36,118,.24));border:1px solid var(--bd);border-left:5px solid #ffb347;border-radius:6px;padding:20px;margin-bottom:16px}
html[data-theme="sunset"] .dash-grid{display:flex;flex-direction:column;gap:12px}
html[data-theme="sunset"] .card{background:var(--glass);border:1px solid var(--bd);border-radius:6px;text-align:left;flex-direction:row;align-items:center;padding:16px;gap:14px}
html[data-theme="sunset"] .card em{margin:0 0 0 auto;width:auto;border-radius:4px;background:#ff7a45;color:#1a0505}
html[data-theme="sunset"] .a,html[data-theme="sunset"] .pc{background:var(--glass);border:1px solid var(--bd);border-left:4px solid #ffb347;border-radius:6px}
html[data-theme="sunset"] .u{background:linear-gradient(135deg,#ff512f,#dd2476)}
html[data-theme="sunset"] nav{background:rgba(25,8,20,.88);border-top:2px solid #ff7a45}
html[data-theme="sunset"] nav button.on{color:#ffb347}
html[data-theme="sunset"] textarea,html[data-theme="sunset"] .sheet input{background:rgba(30,10,22,.8);border:1px solid var(--bd);border-radius:6px}
html[data-theme="sunset"] .mic,html[data-theme="sunset"] .go{background:linear-gradient(135deg,#ff7a45,#dd2476)}
html[data-theme="sunset"] .sheet{background:#1e0a18;border-top:3px solid #ffb347}

/* ========== THEME 3: OCEAN — Soft Organic Aqua ========== */
html[data-theme="ocean"]{--accent:#00c9ff;--accent2:#00e0b8;--accent3:#ffb75e;--txt:#ecfeff;--mut:#8bd3e6;--glass:rgba(4,29,44,.58);--bd:rgba(0,201,255,.28);--r:26px}
html[data-theme="ocean"] body{background:#031722;color:var(--txt);font-family:"Inter","Mukta",sans-serif}
html[data-theme="ocean"] #artBg .b1{background:#00c9ff;opacity:.5} html[data-theme="ocean"] #artBg .b2{background:#0072ff;opacity:.55} html[data-theme="ocean"] #artBg .b3{background:#00d2b8;opacity:.45}
html[data-theme="ocean"] header{background:rgba(3,23,34,.7);backdrop-filter:blur(18px);border-bottom:1px solid var(--bd)}
html[data-theme="ocean"] .orb{border-radius:50% 42% 55% 45%;background:linear-gradient(135deg,#00c9ff,#00d2b8,#ffb75e)}
html[data-theme="ocean"] h1{color:#7dd3fc}
html[data-theme="ocean"] .dash-hero{background:linear-gradient(135deg,rgba(0,201,255,.2),rgba(0,210,184,.2),rgba(255,183,94,.14));border:1px solid var(--bd);border-radius:28px;padding:22px;margin-bottom:14px}
html[data-theme="ocean"] .dash-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
html[data-theme="ocean"] .card{background:var(--glass);backdrop-filter:blur(14px);border:1px solid var(--bd);border-radius:26px;padding:16px;text-align:left;align-items:flex-start}
html[data-theme="ocean"] .card em{width:auto;border-radius:20px;padding:6px 14px;background:linear-gradient(90deg,#00c9ff,#00d2b8);color:#02151e}
html[data-theme="ocean"] .a,html[data-theme="ocean"] .pc{background:var(--glass);border:1px solid var(--bd);border-radius:22px}
html[data-theme="ocean"] .u{background:linear-gradient(135deg,#00c9ff,#0072ff);color:#fff}
html[data-theme="ocean"] nav{background:rgba(3,23,34,.85);border-top:1px solid var(--bd)}
html[data-theme="ocean"] nav button.on{color:#00e0b8}
html[data-theme="ocean"] textarea,html[data-theme="ocean"] .sheet input{background:rgba(4,30,46,.8);border:1px solid var(--bd);border-radius:20px}
html[data-theme="ocean"] .mic,html[data-theme="ocean"] .go{background:linear-gradient(135deg,#00c9ff,#00d2b8);color:#02151e}
html[data-theme="ocean"] .sheet{background:#041e2d;border-top:2px solid #00c9ff}

/* ========== THEME 4: NEBULA — Cosmic Floating ========== */
html[data-theme="nebula"]{--accent:#c084fc;--accent2:#f472b6;--accent3:#fbbf24;--txt:#faf5ff;--mut:#c4b5fd;--glass:rgba(24,12,48,.62);--bd:rgba(192,132,252,.34);--r:24px}
html[data-theme="nebula"] body{background:#090417;color:var(--txt);font-family:"Inter","Mukta",sans-serif}
html[data-theme="nebula"] #artBg .b1{background:#8b5cf6;opacity:.6} html[data-theme="nebula"] #artBg .b2{background:#ec4899;opacity:.5} html[data-theme="nebula"] #artBg .b3{background:#fbbf24;opacity:.3}
html[data-theme="nebula"] header{background:rgba(12,6,28,.6);backdrop-filter:blur(20px);border-bottom:1px solid var(--bd)}
html[data-theme="nebula"] .orb{background:radial-gradient(circle at 35% 30%,#fff,#f472b6 30%,#8b5cf6 68%,#1e1b4b);border-radius:50%}
html[data-theme="nebula"] h1{background:linear-gradient(90deg,#f472b6,#c084fc,#fbbf24);-webkit-background-clip:text;background-clip:text;color:transparent}
html[data-theme="nebula"] .dash-hero{background:linear-gradient(135deg,rgba(139,92,246,.24),rgba(236,72,153,.2));border:1px solid var(--bd);border-radius:26px;padding:22px;text-align:center;margin-bottom:16px}
html[data-theme="nebula"] .dash-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
html[data-theme="nebula"] .dash-grid .card:nth-child(even){transform:translateY(10px)}
html[data-theme="nebula"] .card{background:var(--glass);backdrop-filter:blur(18px);border:1px solid var(--bd);border-radius:22px;padding:15px;box-shadow:0 10px 30px rgba(139,92,246,.2)}
html[data-theme="nebula"] .card em{background:linear-gradient(90deg,#8b5cf6,#ec4899);color:#fff;border-radius:14px}
html[data-theme="nebula"] .a,html[data-theme="nebula"] .pc{background:var(--glass);border:1px solid var(--bd);border-radius:20px}
html[data-theme="nebula"] .u{background:linear-gradient(135deg,#8b5cf6,#ec4899)}
html[data-theme="nebula"] nav{background:rgba(12,6,28,.7);backdrop-filter:blur(20px);border-top:1px solid var(--bd)}
html[data-theme="nebula"] nav button.on{color:#f472b6}
html[data-theme="nebula"] textarea,html[data-theme="nebula"] .sheet input{background:rgba(20,10,42,.8);border:1px solid var(--bd);border-radius:18px}
html[data-theme="nebula"] .mic,html[data-theme="nebula"] .go{background:linear-gradient(135deg,#8b5cf6,#ec4899)}
html[data-theme="nebula"] .sheet{background:#130826;border-top:2px solid #c084fc}

/* ========== THEME 5: EMERALD — Royal Gold Luxury ========== */
html[data-theme="emerald"]{--accent:#10b981;--accent2:#d4af37;--accent3:#34d399;--txt:#f0fdf4;--mut:#a7d7c5;--glass:rgba(5,32,24,.68);--bd:rgba(212,175,55,.45);--r:10px}
html[data-theme="emerald"] body{background:#03110c;color:var(--txt);font-family:"Cinzel","Mukta",serif}
html[data-theme="emerald"] #artBg .b1{background:#059669;opacity:.55} html[data-theme="emerald"] #artBg .b2{background:#d4af37;opacity:.3} html[data-theme="emerald"] #artBg .b3{background:#047857;opacity:.5}
html[data-theme="emerald"] header{background:rgba(4,20,15,.82);border-bottom:2px solid #d4af37;justify-content:center}
html[data-theme="emerald"] .orb{background:radial-gradient(circle at 35% 30%,#fff,#34d399 35%,#047857 75%);border-radius:50%}
html[data-theme="emerald"] h1{color:#d4af37;letter-spacing:.14em}
html[data-theme="emerald"] .dash-hero{background:linear-gradient(135deg,rgba(16,185,129,.2),rgba(212,175,55,.14));border:1.5px solid #d4af37;outline:1px solid rgba(212,175,55,.35);outline-offset:-5px;border-radius:8px;padding:22px;text-align:center;margin-bottom:16px}
html[data-theme="emerald"] .dash-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
html[data-theme="emerald"] .card{background:var(--glass);border:1px solid #d4af37;outline:1px solid rgba(212,175,55,.28);outline-offset:-4px;border-radius:8px;text-align:center;align-items:center}
html[data-theme="emerald"] .card em{background:#d4af37;color:#071910;border-radius:4px;font-weight:800}
html[data-theme="emerald"] .a,html[data-theme="emerald"] .pc{background:var(--glass);border:1px solid #d4af37;border-radius:8px}
html[data-theme="emerald"] .a b,html[data-theme="emerald"] .pc .lbl{color:#d4af37}
html[data-theme="emerald"] .u{background:linear-gradient(135deg,#059669,#047857);border:1px solid #d4af37}
html[data-theme="emerald"] nav{background:rgba(4,20,15,.9);border-top:2px solid #d4af37}
html[data-theme="emerald"] nav button.on{color:#d4af37}
html[data-theme="emerald"] textarea,html[data-theme="emerald"] .sheet input{background:rgba(3,20,14,.85);border:1px solid #d4af37;border-radius:6px}
html[data-theme="emerald"] .mic,html[data-theme="emerald"] .go{background:linear-gradient(135deg,#10b981,#d4af37);color:#042018}
html[data-theme="emerald"] .sheet{background:#041812;border-top:3px solid #d4af37}

/* ========== THEME 6: NEON — Cyber HUD ========== */
html[data-theme="neon"]{--accent:#00f5ff;--accent2:#ff00e5;--accent3:#39ff14;--txt:#f0fdff;--mut:#7ad7e0;--glass:rgba(8,10,22,.78);--bd:rgba(0,245,255,.4);--r:0px}
html[data-theme="neon"] body{background:#05060e;color:var(--txt);font-family:ui-monospace,monospace}
html[data-theme="neon"] #artBg .b1{background:#00f5ff;opacity:.32} html[data-theme="neon"] #artBg .b2{background:#ff00e5;opacity:.32} html[data-theme="neon"] #artBg .b3{background:#39ff14;opacity:.2}
html[data-theme="neon"] header{background:rgba(5,6,14,.9);border-bottom:1px solid #00f5ff}
html[data-theme="neon"] .orb{border-radius:4px;transform:rotate(45deg);background:linear-gradient(135deg,#00f5ff,#ff00e5)}
html[data-theme="neon"] h1{font-family:Orbitron,monospace;color:#00f5ff;letter-spacing:.18em;text-transform:uppercase}
html[data-theme="neon"] .dash-hero{background:rgba(0,245,255,.08);border:1px solid #00f5ff;clip-path:polygon(0 0,calc(100% - 16px) 0,100% 16px,100% 100%,16px 100%,0 calc(100% - 16px));padding:20px;margin-bottom:14px}
html[data-theme="neon"] .dash-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
html[data-theme="neon"] .card{background:var(--glass);border:1px solid #00f5ff;border-radius:0;clip-path:polygon(0 0,calc(100% - 12px) 0,100% 12px,100% 100%,12px 100%,0 calc(100% - 12px));text-align:left;align-items:flex-start}
html[data-theme="neon"] .card:nth-child(2n){border-color:#ff00e5}
html[data-theme="neon"] .card em{background:#00f5ff;color:#000;border-radius:0;clip-path:polygon(0 0,100% 0,92% 100%,0 100%)}
html[data-theme="neon"] .a,html[data-theme="neon"] .pc{background:var(--glass);border:1px solid #00f5ff;border-radius:0}
html[data-theme="neon"] .u{background:rgba(255,0,229,.25);border:1px solid #ff00e5;border-radius:0;color:#fff}
html[data-theme="neon"] nav{background:rgba(5,6,14,.95);border-top:1px solid #00f5ff}
html[data-theme="neon"] nav button.on{color:#00f5ff;text-shadow:0 0 8px #00f5ff}
html[data-theme="neon"] textarea,html[data-theme="neon"] .sheet input{background:#080a16;border:1px solid #00f5ff;border-radius:0;color:#fff}
html[data-theme="neon"] .mic,html[data-theme="neon"] .go{background:#00f5ff;color:#000;border-radius:4px}
html[data-theme="neon"] .sheet{background:#080a16;border-top:2px solid #00f5ff;border-radius:0}

/* ========== THEME PICKER UI ========== */
.sat-theme-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:12px;margin:10px 0}
.sat-theme-card{position:relative;border-radius:16px;border:2px solid rgba(255,255,255,.14);overflow:hidden;cursor:pointer;background:#0b1020;color:#fff;padding:0;text-align:left;font-family:inherit;transition:transform .12s,border-color .15s}
.sat-theme-card:active{transform:scale(.97)}
.sat-theme-card.on{border-color:#fff;box-shadow:0 0 0 3px rgba(255,255,255,.25)}
.sat-theme-card .prev{height:74px;padding:8px;box-sizing:border-box;width:100%}
.sat-theme-card .info{padding:8px 10px;background:rgba(0,0,0,.55)}
.sat-theme-card .info b{display:block;font-size:12px;letter-spacing:.08em}
.sat-theme-card .info span{font-size:10.5px;opacity:.75}
`;
}

const styleEl = document.createElement("style");
styleEl.id = "sat-artistic-theme-css";
styleEl.textContent = buildCSS();
document.head.appendChild(styleEl);

/* ---------- Background blobs ---------- */
function ensureBg(){
  if(document.getElementById("artBg")) return;
  const bg = document.createElement("div");
  bg.id = "artBg";
  bg.innerHTML = `<div class="blob b1"></div><div class="blob b2"></div><div class="blob b3"></div>`;
  document.body.insertBefore(bg, document.body.firstChild);
}

/* ---------- Apply Theme ---------- */
const KEY = "sat_theme_v3";
function applyTheme(id){
  if(!id) id = "aurora";
  if(!THEMES.find(t => t.id === id)) id = "aurora";
  document.documentElement.setAttribute("data-theme", id);
  document.documentElement.setAttribute("data-theme", id);
  document.body.setAttribute("data-theme", id);
  try{ localStorage.setItem(KEY, id); }catch(e){}
  document.querySelectorAll(".sat-theme-card").forEach(b => {
    b.classList.toggle("on", b.dataset.th === id);
  });
}

function openThemeModal(){
  let m = document.getElementById("satThemeModal");
  if(m){ m.remove(); return; }
  m = document.createElement("div");
  m.id = "satThemeModal";
  m.style.cssText = "position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.85);backdrop-filter:blur(10px);display:flex;align-items:flex-end;justify-content:center";
  m.innerHTML = `
    <div style="width:100%;max-width:480px;background:#0d1224;border:1px solid rgba(255,255,255,.18);border-radius:22px 22px 0 0;padding:18px 16px 26px;color:#fff">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
        <div>
          <b style="font-size:16px">🎨 Artistic Themes (6 Layouts)</b>
          <div style="font-size:11px;color:#94a3b8">प्रत्येकाला कलरफुल बॅकग्राउंड + वेगळा लेआउट</div>
        </div>
        <button id="satTmClose" style="background:none;border:0;color:#fff;font-size:22px;cursor:pointer">✕</button>
      </div>
      <div class="sat-theme-grid">
        ${THEMES.map(t => `
          <button type="button" class="sat-theme-card ${localStorage.getItem(KEY)===t.id?'on':''}" data-th="${t.id}">
            <div class="prev" style="background:${t.swatch}">${t.mini}</div>
            <div class="info"><b>${t.name}</b><span>${t.tag}</span></div>
          </button>
        `).join("")}
      </div>
    </div>`;
  document.body.appendChild(m);
  m.querySelector("#satTmClose").onclick = () => m.remove();
  m.addEventListener("click", e => { if(e.target === m) m.remove(); });
}

function injectUI(){
  ensureBg();

  /* Header Theme Button */
  const header = document.querySelector("header");
  if(header && !document.getElementById("satThemeBtn")){
    const btn = document.createElement("button");
    btn.id = "satThemeBtn";
    btn.type = "button";
    btn.title = "Theme";
    btn.style.cssText = "width:36px;height:36px;border-radius:10px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.08);color:#fff;font-size:17px;cursor:pointer;flex:none";
    btn.textContent = "🎨";
    btn.onclick = openThemeModal;
    header.appendChild(btn);
  }

  /* Settings Sheet Grid */
  const sheet = document.querySelector("#set .sheet");
  if(sheet && !document.getElementById("satArtSheetBlock")){
    const block = document.createElement("div");
    block.id = "satArtSheetBlock";
    block.innerHTML = `
      <label style="display:block;font-size:11.5px;font-weight:700;color:var(--mut,#94a3b8);margin:14px 0 6px">🎨 Artistic Theme — 6 Colorful Layouts</label>
      <div class="sat-theme-grid">
        ${THEMES.map(t => `
          <button type="button" class="sat-theme-card ${localStorage.getItem(KEY)===t.id?'on':''}" data-th="${t.id}">
            <div class="prev" style="background:${t.swatch}">${t.mini}</div>
            <div class="info"><b>${t.name}</b><span>${t.tag}</span></div>
          </button>
        `).join("")}
      </div>`;
    const h2 = sheet.querySelector("h2");
    if(h2 && h2.nextSibling) sheet.insertBefore(block, h2.nextSibling);
    else sheet.insertBefore(block, sheet.firstChild);
  }
}

document.addEventListener("click", e => {
  const btn = e.target.closest(".sat-theme-card");
  if(btn && btn.dataset.th){
    applyTheme(btn.dataset.th);
  }
}, { passive: true });

/* Init */
ensureBg();
applyTheme(localStorage.getItem(KEY) || "aurora");

function boot(){
  injectUI();
  new MutationObserver(injectUI).observe(document.body, { childList:true, subtree:true });
}
if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
else boot();

window.SAT_THEME = { set: applyTheme, get: () => localStorage.getItem(KEY) || "aurora", open: openThemeModal };
console.log("[ARTISTIC THEMES v3] 6 colorful layouts ready");
})();
