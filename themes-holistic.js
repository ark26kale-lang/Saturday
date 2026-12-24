/* ============================================================
   SATURDAY — Holistic 8 Themes v9.0
   Each theme changes LAYOUT + RADIUS + FONT + ORB + NAV + CARDS
   ============================================================ */
(function(){
"use strict";
if(window.__SAT_HOLISTIC_V9__) return;
window.__SAT_HOLISTIC_V9__ = true;

const THEMES = [
  {
    id: "noir", label: "NOIR", desc: "EXECUTIVE",
    previewBg: "linear-gradient(135deg,#0a1020,#1a2742)",
    previewAccent: "#3b82f6",
    miniLayout: `<div style="width:100%;height:100%;display:flex;flex-direction:column;padding:4px;gap:3px"><div style="height:8px;background:#8fc0ff;border-radius:3px"></div><div style="display:grid;grid-template-columns:1fr 1fr;gap:3px;flex:1"><div style="background:#1a2742;border-radius:4px"></div><div style="background:#1a2742;border-radius:4px"></div><div style="background:#1a2742;border-radius:4px"></div><div style="background:#1a2742;border-radius:4px"></div></div></div>`
  },
  {
    id: "empire", label: "EMPIRE", desc: "ROYAL",
    previewBg: "linear-gradient(135deg,#16120a,#3d3020)",
    previewAccent: "#e8c47c",
    miniLayout: `<div style="width:100%;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:4px;border:2px solid #e8c47c;border-radius:2px;box-sizing:border-box"><div style="width:18px;height:18px;border-radius:50%;background:#f6d58a;margin-bottom:4px"></div><div style="width:70%;height:6px;background:#e8c47c;border-radius:1px"></div></div>`
  },
  {
    id: "verdant", label: "VERDANT", desc: "BENTO",
    previewBg: "linear-gradient(135deg,#081a12,#153828)",
    previewAccent: "#10b981",
    miniLayout: `<div style="width:100%;height:100%;display:grid;grid-template-columns:1.5fr 1fr;grid-template-rows:1fr 1fr;gap:3px;padding:4px;box-sizing:border-box"><div style="background:#153828;border-radius:10px;grid-row:span 2"></div><div style="background:#10b981;border-radius:10px"></div><div style="background:#0b2418;border-radius:10px"></div></div>`
  },
  {
    id: "solar", label: "SOLAR", desc: "ANGULAR",
    previewBg: "linear-gradient(135deg,#1e100c,#45261c)",
    previewAccent: "#ff6b35",
    miniLayout: `<div style="width:100%;height:100%;display:flex;gap:4px;padding:4px;box-sizing:border-box"><div style="flex:1;background:#ff6b35;clip-path:polygon(0 0,100% 0,85% 100%,0 100%)"></div><div style="flex:1;background:#ffb08a;clip-path:polygon(15% 0,100% 0,100% 100%,0 100%)"></div></div>`
  },
  {
    id: "crimson", label: "CRIMSON", desc: "HUD",
    previewBg: "linear-gradient(135deg,#1a0606,#400e0f)",
    previewAccent: "#ef4444",
    miniLayout: `<div style="width:100%;height:100%;padding:4px;box-sizing:border-box;display:flex;flex-direction:column;gap:3px;background:repeating-linear-gradient(0deg,#ef444422 0 1px,transparent 1px 4px)"><div style="height:6px;background:#fca5a5"></div><div style="flex:1;border:1px solid #ef4444;background:#26090a"></div></div>`
  },
  {
    id: "amethyst", label: "AMETHYST", desc: "COSMIC",
    previewBg: "linear-gradient(135deg,#140828,#2a1752)",
    previewAccent: "#a855f7",
    miniLayout: `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;position:relative"><div style="width:26px;height:26px;border-radius:50%;background:radial-gradient(circle,#d8b4fe,#a855f7,transparent)"></div><div style="position:absolute;top:5px;right:6px;width:8px;height:8px;border-radius:50%;background:#d8b4fe"></div><div style="position:absolute;bottom:5px;left:6px;width:12px;height:6px;border-radius:6px;background:#a855f7"></div></div>`
  },
  {
    id: "arctic", label: "ARCTIC", desc: "TERMINAL",
    previewBg: "linear-gradient(135deg,#082228,#124552)",
    previewAccent: "#06b6d4",
    miniLayout: `<div style="width:100%;height:100%;padding:4px;box-sizing:border-box;display:flex;flex-direction:column;gap:3px;background:linear-gradient(#06b6d422 1px,transparent 1px) 0 0/100% 6px"><div style="height:5px;width:60%;background:#67e8f9"></div><div style="height:5px;width:80%;background:#0891b2"></div><div style="height:5px;width:40%;background:#67e8f9"></div></div>`
  },
  {
    id: "obsidian", label: "OBSIDIAN", desc: "BRUTALIST",
    previewBg: "#0a0a0a",
    previewAccent: "#ffffff",
    miniLayout: `<div style="width:100%;height:100%;padding:4px;box-sizing:border-box;display:flex;flex-direction:column;gap:3px;background:#000"><div style="height:8px;background:#fff;border-radius:0"></div><div style="flex:1;border:2px solid #fff;background:#000"></div></div>`
  }
];

/* ---------- Holistic CSS per theme ---------- */
function buildCSS(){
  return `
/* === 1. NOIR — Executive Corporate (Clean Glass) === */
html[data-theme="noir"]{
  --bg:#05070f;--card:#0e1628;--card-hi:#1a2742;--card-lo:#060a18;
  --accent:#3b82f6;--accent2:#8fc0ff;--accent-dark:#1e40af;
  --txt:#eef4ff;--mut:#7a8fc0;--hi-c:rgba(143,192,255,.28);--dark-c:rgba(0,4,12,.65);
  --h1-grad:linear-gradient(90deg,#8fc0ff,#3b82f6 45%,#eef4ff);
  --radius:16px;
}
html[data-theme="noir"] body{font-family:"Mukta",sans-serif;background:radial-gradient(800px 500px at 80% 0%,rgba(59,130,246,.22),transparent),#05070f!important}
html[data-theme="noir"] .card,html[data-theme="noir"] .pc,html[data-theme="noir"] .a{backdrop-filter:blur(12px);border:1px solid rgba(143,192,255,.25)}

/* === 2. EMPIRE — Royal Luxury (Framed Ornate, Cinzel) === */
html[data-theme="empire"]{
  --bg:#080604;--card:#211a0d;--card-hi:#3d3020;--card-lo:#0f0a04;
  --accent:#e8c47c;--accent2:#f6d58a;--accent-dark:#a67c3a;
  --txt:#fff5d6;--mut:#b8a070;--hi-c:rgba(246,213,138,.45);--dark-c:rgba(8,6,4,.8);
  --h1-grad:linear-gradient(90deg,#f6d58a,#e8a03a 45%,#fff5d6);
  --radius:4px;
}
html[data-theme="empire"] body{font-family:"Cinzel","Mukta",serif;background:radial-gradient(circle at 50% 0%,#3d302066,transparent 60%),#080604!important}
html[data-theme="empire"] header{justify-content:center;flex-direction:column;gap:4px;padding:14px 12px 10px!important}
html[data-theme="empire"] header .orb{width:38px;height:38px;order:-1}
html[data-theme="empire"] h1{font-size:26px!important;letter-spacing:.14em!important}
html[data-theme="empire"] .card,html[data-theme="empire"] .pc{
  border:1px solid #e8c47c!important;outline:1px solid #e8c47c66;outline-offset:-4px;
  border-radius:4px!important;text-align:center;
}
html[data-theme="empire"] .card em{border-radius:2px!important;letter-spacing:.08em}
html[data-theme="empire"] nav{border-top:2px solid #e8c47c!important}

/* === 3. VERDANT — Organic Bento Grid (Asymmetric, Soft Blob) === */
html[data-theme="verdant"]{
  --bg:#030f0a;--card:#0b2418;--card-hi:#153828;--card-lo:#04140c;
  --accent:#10b981;--accent2:#6ee7b7;--accent-dark:#047857;
  --txt:#e6fff5;--mut:#7ab89a;--hi-c:rgba(110,231,183,.30);--dark-c:rgba(2,8,5,.68);
  --h1-grad:linear-gradient(90deg,#6ee7b7,#10b981 45%,#e6fff5);
  --radius:26px;
}
html[data-theme="verdant"] body{background:radial-gradient(600px 600px at 100% 0%,#10b98126,transparent),#030f0a!important}
html[data-theme="verdant"] .orb2{border-radius:44% 56% 62% 38% / 45% 42% 58% 55%!important;animation:satBlob 7s ease-in-out infinite!important}
@keyframes satBlob{50%{border-radius:58% 42% 46% 54% / 55% 58% 42% 45%}}
html[data-theme="verdant"] .g2{grid-template-columns:1.3fr 1fr!important;gap:14px!important}
html[data-theme="verdant"] .g2 .card:first-child{grid-row:span 2;justify-content:center}
html[data-theme="verdant"] .card{border-radius:26px!important;text-align:left;align-items:flex-start;padding:16px 14px!important}
html[data-theme="verdant"] .card em{border-radius:20px!important;padding:6px 14px!important;width:auto!important;align-self:flex-start}

/* === 4. SOLAR — Angular Action (Clipped Panels, High Contrast) === */
html[data-theme="solar"]{
  --bg:#0d0705;--card:#2a1610;--card-hi:#45261c;--card-lo:#150a06;
  --accent:#ff6b35;--accent2:#ffb08a;--accent-dark:#c24415;
  --txt:#ffefe6;--mut:#b88a80;--hi-c:rgba(255,176,138,.35);--dark-c:rgba(12,6,4,.7);
  --h1-grad:linear-gradient(90deg,#ffb08a,#ff6b35 45%,#ffefe6);
  --radius:0px;
}
html[data-theme="solar"] body{background:linear-gradient(135deg,#1e100c,#0d0705)!important}
html[data-theme="solar"] .card{
  border-radius:0!important;
  clip-path:polygon(0 0,calc(100% - 18px) 0,100% 18px,100% 100%,18px 100%,0 calc(100% - 18px));
  border-left:3px solid #ff6b35!important;
  text-transform:uppercase;
}
html[data-theme="solar"] .card b{font-size:15px;letter-spacing:.06em}
html[data-theme="solar"] .ib,.mic,.go{border-radius:0!important;clip-path:polygon(0 0,80% 0,100% 20%,100% 100%,20% 100%,0 80%)}
html[data-theme="solar"] nav{background:#0d0705!important;border-top:3px solid #ff6b35!important}

/* === 5. CRIMSON — Tactical HUD (Sharp, Scanlines, Monospace) === */
html[data-theme="crimson"]{
  --bg:#0a0303;--card:#26090a;--card-hi:#400e0f;--card-lo:#140404;
  --accent:#ef4444;--accent2:#fca5a5;--accent-dark:#991b1b;
  --txt:#fff1f1;--mut:#c08888;--hi-c:rgba(252,165,165,.35);--dark-c:rgba(8,2,2,.8);
  --h1-grad:linear-gradient(90deg,#fca5a5,#ef4444 45%,#fff1f1);
  --radius:0px;
}
html[data-theme="crimson"] body{
  background:#0a0303 repeating-linear-gradient(0deg,rgba(239,68,68,.05) 0 1px,transparent 1px 4px)!important;
  font-family:ui-monospace,monospace;
}
html[data-theme="crimson"] h1{font-family:Orbitron,monospace!important;letter-spacing:.18em!important;text-transform:uppercase}
html[data-theme="crimson"] .card,html[data-theme="crimson"] .pc{border-radius:0!important;border:1px solid #ef4444!important;position:relative}
html[data-theme="crimson"] .card::before{content:"[ SEC ]";top:3px;left:6px;font-size:8px;color:#ef4444;opacity:.7}
html[data-theme="crimson"] .card::after{display:none}
html[data-theme="crimson"] .orb2{border-radius:6px!important;transform:rotate(45deg);box-shadow:0 0 30px #ef4444!important}
html[data-theme="crimson"] nav button.on{border-top:2px solid #ef4444;background:#26090a}

/* === 6. AMETHYST — Cosmic Creative (Floating Glass, Staggered) === */
html[data-theme="amethyst"]{
  --bg:#0a0412;--card:#1c0f38;--card-hi:#2a1752;--card-lo:#0f0720;
  --accent:#a855f7;--accent2:#d8b4fe;--accent-dark:#7c3aed;
  --txt:#f5ebff;--mut:#b69ade;--hi-c:rgba(216,180,254,.35);--dark-c:rgba(6,2,10,.75);
  --h1-grad:linear-gradient(90deg,#d8b4fe,#a855f7 45%,#f5ebff);
  --radius:28px;
}
html[data-theme="amethyst"] body{background:radial-gradient(700px 500px at 20% 10%,#a855f733,transparent),radial-gradient(600px 400px at 90% 90%,#ec489933,transparent),#0a0412!important}
html[data-theme="amethyst"] header{background:rgba(20,8,40,.55)!important;border-radius:0 0 24px 24px;margin:0 8px}
html[data-theme="amethyst"] .card{border-radius:28px!important;background:rgba(28,15,56,.65)!important;backdrop-filter:blur(16px);border:1px solid rgba(216,180,254,.35)!important}
html[data-theme="amethyst"] .g2 .card:nth-child(even){transform:translateY(10px)}
html[data-theme="amethyst"] .orb2{border-radius:50% 40% 60% 50% / 50% 60% 40% 50%!important;box-shadow:0 0 50px #a855f799!important}

/* === 7. ARCTIC — Blueprint Terminal (Left-Aligned, Grid, Mono) === */
html[data-theme="arctic"]{
  --bg:#04141a;--card:#0b3038;--card-hi:#124552;--card-lo:#051a20;
  --accent:#06b6d4;--accent2:#67e8f9;--accent-dark:#0891b2;
  --txt:#ecfeff;--mut:#7ab4c4;--hi-c:rgba(103,232,249,.35);--dark-c:rgba(2,10,14,.75);
  --h1-grad:linear-gradient(90deg,#67e8f9,#06b6d4 45%,#ecfeff);
  --radius:6px;
}
html[data-theme="arctic"] body{
  background:#04141a linear-gradient(rgba(6,182,212,.07) 1px,transparent 1px) 0 0/100% 22px,
                     linear-gradient(90deg,rgba(6,182,212,.07) 1px,transparent 1px) 0 0/22px 100%!important;
  font-family:ui-monospace,monospace;
}
html[data-theme="arctic"] header{justify-content:flex-start;border-bottom:1px solid #06b6d4}
html[data-theme="arctic"] h1{font-family:Orbitron,monospace!important;font-size:17px!important;letter-spacing:.14em!important}
html[data-theme="arctic"] .card{border-radius:6px!important;text-align:left;align-items:flex-start;border-left:3px solid #06b6d4!important;background:#0b3038cc!important}
html[data-theme="arctic"] .card em{width:auto!important;border-radius:4px!important;padding:4px 10px!important;align-self:flex-start}

/* === 8. OBSIDIAN — Swiss Brutalist Mono (Thick Borders, Zero Glow) === */
html[data-theme="obsidian"]{
  --bg:#0a0a0a;--card:#111111;--card-hi:#1a1a1a;--card-lo:#050505;
  --accent:#ffffff;--accent2:#f4f4f5;--accent-dark:#a1a1aa;
  --txt:#ffffff;--mut:#a1a1aa;--hi-c:#ffffff;--dark-c:#000000;
  --h1-grad:linear-gradient(90deg,#ffffff,#d4d4d8);
  --radius:0px;
}
html[data-theme="obsidian"] body{background:#0a0a0a!important;color:#fff}
html[data-theme="obsidian"] *{box-shadow:none!important;text-shadow:none!important;filter:none!important;backdrop-filter:none!important}
html[data-theme="obsidian"] h1{font-family:"Cinzel",serif!important;font-weight:900!important;letter-spacing:.02em!important}
html[data-theme="obsidian"] .card,html[data-theme="obsidian"] .pc,html[data-theme="obsidian"] .a{
  border:2px solid #fff!important;border-radius:0!important;background:#000!important;
}
html[data-theme="obsidian"] .card em{background:#fff!important;color:#000!important;border-radius:0!important}
html[data-theme="obsidian"] .ib,.mic,.go{border:2px solid #fff!important;border-radius:0!important;background:#000!important;color:#fff!important}
html[data-theme="obsidian"] .orb,html[data-theme="obsidian"] .orb2{background:#fff!important;border-radius:0!important}
html[data-theme="obsidian"] nav{border-top:2px solid #fff!important;background:#000!important}

/* === SHARED THEME CARD/MODAL STYLES === */
.sat-holistic-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:12px;margin:10px 0}
.sat-holistic-card{
  position:relative;height:104px;border-radius:16px;border:2px solid transparent;
  cursor:pointer;padding:10px;overflow:hidden;text-align:left;
  display:flex;flex-direction:column;justify-content:space-between;
  transition:transform .12s,box-shadow .15s;
}
.sat-holistic-card:active{transform:scale(.96)}
.sat-holistic-card.on{border-color:#fff;box-shadow:0 0 0 3px rgba(255,255,255,.35)}
.sat-holistic-card .preview{
  width:100%;height:48px;border-radius:8px;overflow:hidden;
  display:flex;align-items:center;justify-content:center;
  border:1px solid rgba(255,255,255,.18);
}
.sat-holistic-card .meta{display:flex;justify-content:space-between;align-items:center;margin-top:6px}
.sat-holistic-card .meta b{font-size:12px;color:#fff;letter-spacing:.08em}
.sat-holistic-card .meta span{font-size:9.5px;color:rgba(255,255,255,.72);font-weight:700;text-transform:uppercase}
`;
}

const styleEl = document.createElement("style");
styleEl.id = "sat-holistic-css";
styleEl.textContent = buildCSS();
document.head.appendChild(styleEl);

const KEY = "sat_theme";
function applyTheme(id){
  if(!id) id = "noir";
  document.documentElement.setAttribute("data-theme", id);
  if(document.body) document.body.setAttribute("data-theme", id);
  try{ localStorage.setItem(KEY, id); }catch(e){}
  document.querySelectorAll(".sat-holistic-card").forEach(b => {
    b.classList.toggle("on", b.dataset.th === id);
  });
}

function openThemeModal(){
  let m = document.getElementById("satThemeModal");
  if(m){ m.remove(); return; }

  m = document.createElement("div");
  m.id = "satThemeModal";
  m.style.cssText = "position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.9);display:flex;align-items:flex-end;justify-content:center;backdrop-filter:blur(8px)";
  m.innerHTML = `
    <div style="width:100%;max-width:520px;max-height:86vh;overflow-y:auto;background:#0b1224;border:1px solid #3b82f6;border-radius:22px 22px 0 0;padding:18px 16px 26px;color:#fff">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
        <div>
          <b style="font-size:16px">🎨 Holistic Themes (8 Layouts)</b>
          <div style="font-size:11px;color:#9fb2d8">प्रत्येक थीमचा Layout, Font आणि Design वेगळा आहे</div>
        </div>
        <button id="satTmClose" style="background:none;border:0;color:#fff;font-size:22px;cursor:pointer">✕</button>
      </div>
      <div class="sat-holistic-grid">
        ${THEMES.map(t => `
          <button type="button" class="sat-holistic-card ${localStorage.getItem(KEY)===t.id?'on':''}"
            data-th="${t.id}" style="background:${t.previewBg}">
            <div class="preview" style="border-color:${t.previewAccent}">${t.miniLayout}</div>
            <div class="meta"><b>${t.label}</b><span>${t.desc}</span></div>
          </button>
        `).join("")}
      </div>
    </div>`;
  document.body.appendChild(m);
  m.querySelector("#satTmClose").onclick = () => m.remove();
  m.addEventListener("click", e => { if(e.target === m) m.remove(); });
}

function injectUI(){
  const header = document.querySelector("header");
  if(header && !document.getElementById("satThemeBtn")){
    const btn = document.createElement("button");
    btn.id = "satThemeBtn";
    btn.className = "ib";
    btn.type = "button";
    btn.title = "Holistic Themes";
    btn.textContent = "🎨";
    btn.onclick = openThemeModal;
    header.appendChild(btn);
  }

  /* सेटिंग्जमध्ये जुनं चार्ट काढून फक्त एकच Holistic चार्ट दाखवा */
  const sheet = document.querySelector("#set .sheet");
  if(sheet && !document.getElementById("satHolisticSheetBlock")){
    // जुने डुप्लिकेट थीम ब्लॉक्स काढा
    sheet.querySelectorAll(".theme-picker").forEach(el => {
      const p = el.parentElement;
      if(p && (p.id === "themePicker" || p.querySelector("label")?.textContent?.includes("थीम"))) {
        // फक्त जुन्या picker चा wrapper काढू नका, नंतर नवीन टाकू
      }
    });

    const block = document.createElement("div");
    block.id = "satHolisticSheetBlock";
    block.innerHTML = `
      <label style="display:block;font-size:12.5px;color:#9fb2d8;margin:12px 0 6px;font-weight:700">🎨 Holistic Themes — 8 वेगळे Layouts</label>
      <div class="sat-holistic-grid">
        ${THEMES.map(t => `
          <button type="button" class="sat-holistic-card ${localStorage.getItem(KEY)===t.id?'on':''}"
            data-th="${t.id}" style="background:${t.previewBg}">
            <div class="preview" style="border-color:${t.previewAccent}">${t.miniLayout}</div>
            <div class="meta"><b>${t.label}</b><span>${t.desc}</span></div>
          </button>
        `).join("")}
      </div>`;
    const h2 = sheet.querySelector("h2");
    if(h2 && h2.nextSibling) sheet.insertBefore(block, h2.nextSibling);
    else sheet.insertBefore(block, sheet.firstChild);
  }
}

document.addEventListener("click", e => {
  const btn = e.target.closest(".sat-holistic-card");
  if(btn && btn.dataset.th){
    applyTheme(btn.dataset.th);
  }
}, { passive: true });

applyTheme(localStorage.getItem(KEY) || "noir");

function boot(){
  injectUI();
  new MutationObserver(injectUI).observe(document.body, { childList: true, subtree: true });
}
if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
else boot();

window.SAT_THEME = { set: applyTheme, get: () => localStorage.getItem(KEY) || "noir", open: openThemeModal };
console.log("[HOLISTIC THEMES v9] 8 layouts loaded");
})();
