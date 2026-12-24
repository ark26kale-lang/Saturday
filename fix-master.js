/* ============================================================
   SATURDAY — MASTER FIX v9.0
   1) Auto-clears old Service Worker + Cache (once)
   2) Injects 🎨 Theme Button + 8 Themes Modal + Settings Grid
   3) Fixes TTS with relative /api/tts + StreamElements fallback
   ============================================================ */
(function(){
"use strict";
if(window.__SAT_MASTER_FIX_V9__) return;
window.__SAT_MASTER_FIX_V9__ = true;

/* ============ 1. NUKE OLD SERVICE WORKER & CACHE ONCE ============ */
(function nukeOldCache(){
  const KEY = "sat_nuked_v9";
  if(localStorage.getItem(KEY)) return; // फक्त एकदाच करायचं

  console.log("[MASTER] Clearing old SW & caches...");
  try{
    if("serviceWorker" in navigator){
      navigator.serviceWorker.getRegistrations().then(function(regs){
        regs.forEach(function(r){ r.unregister(); });
      });
    }
  }catch(e){}

  try{
    if(window.caches && caches.keys){
      caches.keys().then(function(keys){
        keys.forEach(function(k){ caches.delete(k); });
      });
    }
  }catch(e){}

  localStorage.setItem(KEY, "1");
  // पेज एकदा reload करा जेणेकरून जुनं SW हटेल
  setTimeout(function(){
    if(location.search.indexOf("fixed=1") === -1){
      location.replace(location.pathname + "?fixed=1");
    }
  }, 300);
})();

/* ============ 2. THEMES (8) ============ */
const THEMES = [
  {id:"noir",label:"NOIR",desc:"CORPORATE",c1:"#8fc0ff",c2:"#3b82f6",c3:"#05070f",bg:"#05070f",bg2:"#0a1020",card:"#0e1628",cardHi:"#1a2742",cardLo:"#060a18",accent:"#3b82f6",accent2:"#8fc0ff",accentDark:"#1e40af",glow:"rgba(59,130,246,0.28)",txt:"#eef4ff",mut:"#7a8fc0",gold:"#f6d58a",hi:"rgba(143,192,255,0.28)",dark:"rgba(0,4,12,0.65)",sh1:"rgba(0,4,12,0.75)",sh2:"rgba(0,4,12,0.92)",h1:"linear-gradient(90deg,#8fc0ff,#3b82f6 45%,#eef4ff)"},
  {id:"empire",label:"EMPIRE",desc:"LUXURY",c1:"#f6d58a",c2:"#e8a03a",c3:"#080604",bg:"#080604",bg2:"#16120a",card:"#211a0d",cardHi:"#3d3020",cardLo:"#0f0a04",accent:"#e8c47c",accent2:"#f6d58a",accentDark:"#a67c3a",glow:"rgba(232,196,124,0.26)",txt:"#fff5d6",mut:"#b8a070",gold:"#f6d58a",hi:"rgba(246,213,138,0.34)",dark:"rgba(8,6,4,0.70)",sh1:"rgba(8,6,4,0.78)",sh2:"rgba(8,6,4,0.94)",h1:"linear-gradient(90deg,#f6d58a,#e8a03a 45%,#fff5d6)"},
  {id:"verdant",label:"VERDANT",desc:"WEALTH",c1:"#6ee7b7",c2:"#10b981",c3:"#030f0a",bg:"#030f0a",bg2:"#081a12",card:"#0b2418",cardHi:"#153828",cardLo:"#04140c",accent:"#10b981",accent2:"#6ee7b7",accentDark:"#047857",glow:"rgba(16,185,129,0.26)",txt:"#e6fff5",mut:"#7ab89a",gold:"#f0d878",hi:"rgba(110,231,183,0.30)",dark:"rgba(2,8,5,0.68)",sh1:"rgba(2,8,5,0.76)",sh2:"rgba(2,8,5,0.92)",h1:"linear-gradient(90deg,#6ee7b7,#10b981 45%,#e6fff5)"},
  {id:"solar",label:"SOLAR",desc:"ENERGY",c1:"#ffb08a",c2:"#ff6b35",c3:"#0d0705",bg:"#0d0705",bg2:"#1e100c",card:"#2a1610",cardHi:"#45261c",cardLo:"#150a06",accent:"#ff6b35",accent2:"#ffb08a",accentDark:"#c24415",glow:"rgba(255,107,53,0.28)",txt:"#ffefe6",mut:"#b88a80",gold:"#ffd166",hi:"rgba(255,176,138,0.30)",dark:"rgba(12,6,4,0.68)",sh1:"rgba(12,6,4,0.76)",sh2:"rgba(12,6,4,0.92)",h1:"linear-gradient(90deg,#ffb08a,#ff6b35 45%,#ffefe6)"},
  {id:"crimson",label:"CRIMSON",desc:"POWER",c1:"#fca5a5",c2:"#ef4444",c3:"#0a0303",bg:"#0a0303",bg2:"#1a0606",card:"#26090a",cardHi:"#400e0f",cardLo:"#140404",accent:"#ef4444",accent2:"#fca5a5",accentDark:"#991b1b",glow:"rgba(239,68,68,0.28)",txt:"#fff1f1",mut:"#c08888",gold:"#ffd166",hi:"rgba(252,165,165,0.30)",dark:"rgba(8,2,2,0.70)",sh1:"rgba(8,2,2,0.78)",sh2:"rgba(8,2,2,0.94)",h1:"linear-gradient(90deg,#fca5a5,#ef4444 45%,#fff1f1)"},
  {id:"amethyst",label:"AMETHYST",desc:"CREATIVE",c1:"#d8b4fe",c2:"#a855f7",c3:"#0a0412",bg:"#0a0412",bg2:"#140828",card:"#1c0f38",cardHi:"#2a1752",cardLo:"#0f0720",accent:"#a855f7",accent2:"#d8b4fe",accentDark:"#7c3aed",glow:"rgba(168,85,247,0.28)",txt:"#f5ebff",mut:"#b69ade",gold:"#e0c8ff",hi:"rgba(216,180,254,0.30)",dark:"rgba(6,2,10,0.70)",sh1:"rgba(6,2,10,0.78)",sh2:"rgba(6,2,10,0.94)",h1:"linear-gradient(90deg,#d8b4fe,#a855f7 45%,#f5ebff)"},
  {id:"arctic",label:"ARCTIC",desc:"TECH",c1:"#67e8f9",c2:"#06b6d4",c3:"#04141a",bg:"#04141a",bg2:"#082228",card:"#0b3038",cardHi:"#124552",cardLo:"#051a20",accent:"#06b6d4",accent2:"#67e8f9",accentDark:"#0891b2",glow:"rgba(6,182,212,0.28)",txt:"#ecfeff",mut:"#7ab4c4",gold:"#a5f3fc",hi:"rgba(103,232,249,0.30)",dark:"rgba(2,10,14,0.70)",sh1:"rgba(2,10,14,0.78)",sh2:"rgba(2,10,14,0.94)",h1:"linear-gradient(90deg,#67e8f9,#06b6d4 45%,#ecfeff)"},
  {id:"obsidian",label:"OBSIDIAN",desc:"MINIMAL",c1:"#ffffff",c2:"#888888",c3:"#0a0a0a",bg:"#0a0a0a",bg2:"#141414",card:"#1a1a1a",cardHi:"#2a2a2a",cardLo:"#0a0a0a",accent:"#e4e4e7",accent2:"#ffffff",accentDark:"#a1a1aa",glow:"rgba(228,228,231,0.18)",txt:"#f4f4f5",mut:"#a1a1aa",gold:"#fafafa",hi:"rgba(255,255,255,0.20)",dark:"rgba(0,0,0,0.75)",sh1:"rgba(0,0,0,0.80)",sh2:"rgba(0,0,0,0.95)",h1:"linear-gradient(90deg,#ffffff,#e4e4e7 45%,#a1a1aa)"}
];

function buildThemeCSS(){
  let css = "";
  THEMES.forEach(t => {
    css += `html[data-theme="${t.id}"]{
      --bg:${t.bg};--bg2:${t.bg2};--card:${t.card};--card-hi:${t.cardHi};--card-lo:${t.cardLo};
      --accent:${t.accent};--accent2:${t.accent2};--accent-dark:${t.accentDark};
      --accent-glow:${t.glow};--txt:${t.txt};--mut:${t.mut};
      --blue:${t.accent2};--sky:${t.accent2};--org:${t.accent};--gold:${t.gold};
      --hi-c:${t.hi};--dark-c:${t.dark};--sh-c1:${t.sh1};--sh-c2:${t.sh2};
      --h1-grad:${t.h1};
      --card-grad:linear-gradient(160deg,${t.cardHi},${t.card} 45%,${t.cardLo});
      --btn-grad:linear-gradient(180deg,${t.accent2},${t.accent} 45%,${t.accentDark});
    }\n`;
  });
  css += `
  html[data-theme], body[data-theme]{
    background: var(--bg) !important;
    color: var(--txt) !important;
  }
  .sat-theme-grid{
    display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin:10px 0;
  }
  .sat-th-btn{
    position:relative;height:62px;border-radius:14px;border:2px solid transparent;
    cursor:pointer;padding:0;overflow:hidden;
    box-shadow:inset 0 2px 4px rgba(255,255,255,.25),0 4px 12px rgba(0,0,0,.5);
    transition:transform .1s;
  }
  .sat-th-btn:active{transform:scale(.95)}
  .sat-th-btn.on{border-color:#fff;box-shadow:0 0 0 3px rgba(255,255,255,.35)}
  .sat-th-btn::after{
    content:attr(data-label);position:absolute;bottom:3px;left:0;right:0;
    text-align:center;font-size:8.5px;font-weight:800;color:#fff;
    text-shadow:0 1px 3px #000,0 0 6px #000;letter-spacing:.05em;
  }
  .sat-th-btn::before{
    content:attr(data-desc);position:absolute;top:4px;left:0;right:0;
    text-align:center;font-size:7.5px;font-weight:600;color:rgba(255,255,255,.78);
    text-shadow:0 1px 2px #000;
  }
  `;
  const s = document.createElement("style");
  s.id = "sat-master-theme-css";
  s.textContent = css;
  document.head.appendChild(s);
}

const THEME_KEY = "sat_theme";
function applyTheme(id){
  if(!id) id = "noir";
  document.documentElement.setAttribute("data-theme", id);
  if(document.body) document.body.setAttribute("data-theme", id);
  try{ localStorage.setItem(THEME_KEY, id); }catch(e){}
  document.querySelectorAll(".sat-th-btn").forEach(b => {
    b.classList.toggle("on", b.dataset.th === id);
  });
}

function openThemeModal(){
  let m = document.getElementById("satThemeModal");
  if(m){ m.remove(); return; }
  m = document.createElement("div");
  m.id = "satThemeModal";
  m.style.cssText = "position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.88);display:flex;align-items:center;justify-content:center;padding:18px;backdrop-filter:blur(8px)";
  m.innerHTML = `
    <div style="width:100%;max-width:430px;background:var(--card,#0b1224);border:1px solid var(--accent,#3b82f6);border-radius:20px;padding:18px;color:var(--txt,#fff);box-shadow:0 20px 60px #000">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px">
        <b style="font-size:16px;color:var(--accent2,#8fc0ff)">🎨 थीम निवडा (8 Themes)</b>
        <button id="satTmClose" style="background:none;border:0;color:var(--txt,#fff);font-size:22px;cursor:pointer;padding:0 6px">✕</button>
      </div>
      <div class="sat-theme-grid">
        ${THEMES.map(t => `<button type="button" class="sat-th-btn" data-th="${t.id}" data-label="${t.label}" data-desc="${t.desc}" style="background:radial-gradient(circle at 30% 25%,${t.c1},${t.c2} 55%,${t.c3})"></button>`).join("")}
      </div>
      <div style="font-size:11.5px;color:var(--mut,#9fb2d8);text-align:center;margin-top:8px">टॅप करताच थीम लगेच बदलेल</div>
    </div>`;
  document.body.appendChild(m);
  m.querySelector("#satTmClose").onclick = () => m.remove();
  m.addEventListener("click", e => { if(e.target === m) m.remove(); });
  applyTheme(localStorage.getItem(THEME_KEY) || "noir");
}

function injectThemeUI(){
  // 1) Header मध्ये 🎨 बटण
  const header = document.querySelector("header");
  if(header && !document.getElementById("satThemeBtn")){
    const btn = document.createElement("button");
    btn.id = "satThemeBtn";
    btn.className = "ib";
    btn.type = "button";
    btn.title = "Theme";
    btn.textContent = "🎨";
    btn.onclick = openThemeModal;
    header.appendChild(btn);
  }

  // 2) Settings sheet मध्ये ग्रिड
  const sheet = document.querySelector("#set .sheet");
  if(sheet && !document.getElementById("satThemeSheetBlock")){
    const block = document.createElement("div");
    block.id = "satThemeSheetBlock";
    block.innerHTML = `
      <label style="display:block;font-size:12.5px;color:var(--mut,#9fb2d8);margin:12px 0 6px;font-weight:700">🎨 थीम निवडा — 8 Premium Collections</label>
      <div class="sat-theme-grid">
        ${THEMES.map(t => `<button type="button" class="sat-th-btn" data-th="${t.id}" data-label="${t.label}" data-desc="${t.desc}" style="background:radial-gradient(circle at 30% 25%,${t.c1},${t.c2} 55%,${t.c3})"></button>`).join("")}
      </div>`;
    const h2 = sheet.querySelector("h2");
    if(h2 && h2.nextSibling) sheet.insertBefore(block, h2.nextSibling);
    else sheet.insertBefore(block, sheet.firstChild);
  }

  applyTheme(localStorage.getItem(THEME_KEY) || "noir");
}

document.addEventListener("click", e => {
  const btn = e.target.closest(".sat-th-btn");
  if(btn && btn.dataset.th){
    applyTheme(btn.dataset.th);
  }
}, { passive: true });

/* ============ 3. PROFESSIONAL TTS (RELATIVE URL + SE FALLBACK) ============ */
let audioEl = null;
function getAudio(){
  if(audioEl && document.body.contains(audioEl)) return audioEl;
  audioEl = document.getElementById("satAudio");
  if(!audioEl){
    audioEl = document.createElement("audio");
    audioEl.id = "satAudio";
    audioEl.style.display = "none";
    audioEl.playsInline = true;
    audioEl.setAttribute("playsinline", "");
    document.body.appendChild(audioEl);
  }
  return audioEl;
}

let unlocked = false;
function unlockAudio(){
  if(unlocked) return;
  unlocked = true;
  try{
    const a = getAudio();
    a.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA";
    a.volume = 0.01;
    const p = a.play();
    if(p && p.then) p.then(()=>{ try{a.pause();a.volume=1;}catch(e){} }).catch(()=>{ try{a.volume=1;}catch(e){} });
  }catch(e){}
}
["pointerdown","touchstart","click","keydown"].forEach(ev => {
  document.addEventListener(ev, unlockAudio, { once: true, capture: true, passive: true });
});

const VOICE_PROFILES = {
  dipali:  { edge:"mr-IN-AarohiNeural",  se:"hi-IN-SwaraNeural", rate:0.92, pitch:1.00 },
  swathi:  { edge:"mr-IN-AarohiNeural",  se:"hi-IN-KajalNeural", rate:1.04, pitch:1.12 },
  karan:   { edge:"mr-IN-ManoharNeural", se:"hi-IN-MadhurNeural", rate:0.94, pitch:0.95 },
  chhava:  { edge:"mr-IN-ManoharNeural", se:"hi-IN-MadhurNeural", rate:0.85, pitch:0.78 }
};

function getVoiceProfile(){
  let style = "dipali";
  try{
    if(window.S && S.voiceStyle) style = S.voiceStyle;
    else style = localStorage.getItem("voice_style") || "dipali";
  }catch(e){}
  return VOICE_PROFILES[style] || VOICE_PROFILES.dipali;
}

function cleanForTTS(text){
  return String(text || "")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/^#+\s*/gm, "")
    .replace(/^[-*•]\s+/gm, ", ")
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, " ")
    .replace(/\n+/g, ". ")
    .replace(/\s{2,}/g, " ")
    .trim();
}

function playUrl(url){
  return new Promise(resolve => {
    try{
      const a = getAudio();
      let done = false;
      const finish = () => { if(done) return; done = true; a.onended=null; a.onerror=null; resolve(); };
      a.onended = finish;
      a.onerror = finish;
      a.volume = 1;
      a.src = url;
      try{ a.currentTime = 0; }catch(e){}
      const p = a.play();
      if(p && p.catch) p.catch(finish);
      setTimeout(finish, 60000);
    }catch(e){ resolve(); }
  });
}

async function fetchVercelTTS(text, voice){
  const url = `/api/tts?text=${encodeURIComponent(text)}&voice=${encodeURIComponent(voice)}`;
  const res = await fetch(url);
  if(!res.ok) throw new Error("HTTP " + res.status);
  const buf = await res.arrayBuffer();
  if(buf.byteLength < 500) throw new Error("empty audio");
  const blob = new Blob([buf], { type: "audio/mpeg" });
  return URL.createObjectURL(blob);
}

async function fetchStreamElementsTTS(text, voice){
  const url = `https://api.streamelements.com/kappa/v2/speech?voice=${encodeURIComponent(voice)}&text=${encodeURIComponent(text)}`;
  const res = await fetch(url);
  if(!res.ok) throw new Error("SE HTTP " + res.status);
  const buf = await res.arrayBuffer();
  if(buf.byteLength < 500) throw new Error("empty SE audio");
  const blob = new Blob([buf], { type: "audio/mpeg" });
  return URL.createObjectURL(blob);
}

function browserTTS(text, profile){
  return new Promise(resolve => {
    if(typeof speechSynthesis === "undefined") return resolve();
    try{ speechSynthesis.cancel(); }catch(e){}
    const voices = speechSynthesis.getVoices() || [];
    const v = voices.find(x => (x.lang||"").toLowerCase().startsWith("mr"))
           || voices.find(x => (x.lang||"").toLowerCase().startsWith("hi"))
           || voices[0] || null;
    const u = new SpeechSynthesisUtterance(text.slice(0, 300));
    if(v){ u.voice = v; u.lang = v.lang; } else u.lang = "hi-IN";
    u.rate = profile.rate || 1;
    u.pitch = profile.pitch || 1;
    u.onend = () => resolve();
    u.onerror = () => resolve();
    speechSynthesis.speak(u);
  });
}

let speaking = false;
window.SAT_SPEAK = async function(rawText){
  const text = cleanForTTS(rawText);
  if(!text || speaking) return;
  speaking = true;

  const profile = getVoiceProfile();
  document.querySelectorAll("#orb,.orb,.orb2").forEach(el => el.classList.add("talk"));
  unlockAudio();

  const chunk = text.slice(0, 450);
  let played = false;

  // 1) प्रथम Vercel Edge TTS (relative URL)
  try{
    console.log("[TTS] Trying /api/tts with", profile.edge);
    const url = await fetchVercelTTS(chunk, profile.edge);
    await playUrl(url);
    played = true;
    console.log("[TTS] ✅ Vercel Edge TTS worked");
  }catch(e){
    console.warn("[TTS] Vercel failed:", e.message);
  }

  // 2) दुसरा पर्याय: StreamElements
  if(!played){
    try{
      console.log("[TTS] Trying StreamElements:", profile.se);
      const url = await fetchStreamElementsTTS(chunk, profile.se);
      await playUrl(url);
      played = true;
      console.log("[TTS] ✅ StreamElements worked");
    }catch(e){
      console.warn("[TTS] SE failed:", e.message);
    }
  }

  // 3) शेवटचा पर्याय: Browser
  if(!played){
    console.warn("[TTS] Using browser speechSynthesis");
    await browserTTS(chunk, profile);
  }

  document.querySelectorAll("#orb,.orb,.orb2").forEach(el => el.classList.remove("talk"));
  speaking = false;
};

/* Spk hook — जुन्या index.html शी compatible */
if(window.Spk){
  Spk.push = function(text){
    if(text) window.SAT_SPEAK(text);
  };
  Spk.stop = function(){
    try{ speechSynthesis.cancel(); }catch(e){}
    try{ const a = getAudio(); a.pause(); a.removeAttribute("src"); }catch(e){}
    document.querySelectorAll("#orb,.orb,.orb2").forEach(el => el.classList.remove("talk"));
    speaking = false;
  };
}

/* ============ BOOT ============ */
buildThemeCSS();
applyTheme(localStorage.getItem(THEME_KEY) || "noir");

function boot(){
  injectThemeUI();
  const obs = new MutationObserver(() => {
    injectThemeUI();
  });
  obs.observe(document.body, { childList: true, subtree: true });
}
if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
else boot();

window.SAT_THEME = {
  set: applyTheme,
  get: () => localStorage.getItem(THEME_KEY) || "noir",
  open: openThemeModal
};

console.log("[MASTER FIX v9.0] Themes + TTS relative URL + SE fallback ready");
})();
