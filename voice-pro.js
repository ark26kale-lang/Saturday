/* ============================================================
   SATURDAY — Voice Pro v5.0
   Priority: Edge TTS (Neural) → Browser TTS (Tuned)
   ============================================================ */
(function(){
"use strict";
if(window.__SAT_VOICE_PRO_V5__) return;
window.__SAT_VOICE_PRO_V5__ = true;

/* ---------- Edge TTS Endpoints (fallback chain) ---------- */
const EDGE_ENDPOINTS = [
  "https://aivora-ai-smart.vercel.app/api/tts"
];
const EDGE_TIMEOUT = 8000;

/* ---------- Voice Profiles ---------- */
const PROFILE = {
  dipali: {
    edge: "mr-IN-AarohiNeural",
    rate: 0.86, pitch: 1.02,   // slower = more professional
    prefer: ["Microsoft Swara Online","Microsoft Swara","Google हिन्दी","Google Hindi","Samantha"]
  },
  swathi: {
    edge: "mr-IN-AarohiNeural",
    rate: 0.98, pitch: 1.14,
    prefer: ["Google हिन्दी","Google Hindi","Samantha"]
  },
  karan: {
    edge: "mr-IN-ManoharNeural",
    rate: 0.88, pitch: 0.94,
    prefer: ["Microsoft Ravi Online","Microsoft Ravi","Google हिन्दी"]
  },
  chhava: {
    edge: "mr-IN-ManoharNeural",
    rate: 0.80, pitch: 0.72,
    prefer: ["Microsoft Ravi Online","Microsoft Ravi","Google हिन्दी"]
  }
};

/* ---------- Helpers ---------- */
const LS = (k, v) => {
  try{
    if(v === undefined) return JSON.parse(localStorage.getItem(k));
    localStorage.setItem(k, JSON.stringify(v));
  }catch(e){ return null; }
};

function getStyle(){
  try{
    if(window.S && S.voiceStyle) return S.voiceStyle;
    return localStorage.getItem("voice_style") || "dipali";
  }catch(e){ return "dipali"; }
}
function getProfile(){
  return PROFILE[getStyle()] || PROFILE.dipali;
}

function setTalk(on){
  document.querySelectorAll("#orb,.orb,.orb2").forEach(el => el.classList.toggle("talk", on));
}

/* ---------- Audio element (mobile-friendly) ---------- */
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

/* ---------- Unlock on first tap ---------- */
let unlocked = false;
function unlock(){
  if(unlocked) return;
  unlocked = true;
  console.log("[VOICE] unlocking");
  try{
    if(typeof speechSynthesis !== "undefined"){
      const u = new SpeechSynthesisUtterance(" ");
      u.volume = 0; u.lang = "hi-IN";
      speechSynthesis.speak(u);
    }
  }catch(e){}
  try{
    const a = getAudio();
    a.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA";
    a.volume = 0.01;
    const p = a.play();
    if(p && p.then){
      p.then(()=>{ try{ a.pause(); a.volume = 1; }catch(e){} })
       .catch(()=>{ try{ a.volume = 1; }catch(e){} });
    }
  }catch(e){}
}
["pointerdown","touchstart","click","keydown"].forEach(ev => {
  document.addEventListener(ev, unlock, { once: true, capture: true, passive: true });
});

/* ---------- Edge TTS: fetch MP3 → blob URL → play ---------- */
const blobCache = new Map();
const CACHE_MAX = 12;

function cleanForEdge(text){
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

async function tryEdge(text){
  const profile = getProfile();
  const clean = cleanForEdge(text);
  if(!clean) throw new Error("empty text");

  // Truncate very long (edge TTS works best < 500 chars per chunk)
  const chunk = clean.slice(0, 480);

  const cacheKey = chunk + "|" + profile.edge;
  if(blobCache.has(cacheKey)){
    console.log("[VOICE] edge cache hit");
    return blobCache.get(cacheKey);
  }

  for(const endpoint of EDGE_ENDPOINTS){
    try{
      console.log("[VOICE] trying edge:", endpoint);
      const url = `${endpoint}?text=${encodeURIComponent(chunk)}&voice=${encodeURIComponent(profile.edge)}`;
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), EDGE_TIMEOUT);

      const res = await fetch(url, { signal: ctrl.signal, mode: "cors" });
      clearTimeout(timer);

      if(!res.ok) throw new Error("HTTP " + res.status);
      const buf = await res.arrayBuffer();
      if(buf.byteLength < 300) throw new Error("empty audio");

      console.log("[VOICE] edge success, bytes:", buf.byteLength);
      const blob = new Blob([buf], { type: "audio/mpeg" });
      const objUrl = URL.createObjectURL(blob);

      if(blobCache.size >= CACHE_MAX){
        const firstKey = blobCache.keys().next().value;
        URL.revokeObjectURL(blobCache.get(firstKey));
        blobCache.delete(firstKey);
      }
      blobCache.set(cacheKey, objUrl);
      return objUrl;
    }catch(e){
      console.warn("[VOICE] edge failed:", endpoint, e.message);
    }
  }
  throw new Error("all edge endpoints failed");
}

function playUrl(url){
  return new Promise(resolve => {
    try{
      const a = getAudio();
      let done = false;
      const finish = () => {
        if(done) return;
        done = true;
        a.onended = null;
        a.onerror = null;
        resolve();
      };
      a.onended = finish;
      a.onerror = finish;
      a.volume = 1;
      a.src = url;
      try{ a.currentTime = 0; }catch(e){}
      const p = a.play();
      if(p && p.catch) p.catch(()=>finish());
      setTimeout(finish, 45000);
    }catch(e){ resolve(); }
  });
}

/* ---------- Browser TTS fallback (tuned) ---------- */
let voicesCache = [];
function refreshVoices(){
  if(typeof speechSynthesis === "undefined") return;
  try{
    const v = speechSynthesis.getVoices();
    if(v && v.length) voicesCache = v;
  }catch(e){}
}
if(typeof speechSynthesis !== "undefined"){
  refreshVoices();
  speechSynthesis.onvoiceschanged = refreshVoices;
  let tries = 0;
  const iv = setInterval(()=>{ refreshVoices(); if(voicesCache.length || ++tries > 12) clearInterval(iv); }, 250);
}

function pickBrowserVoice(){
  refreshVoices();
  const voices = voicesCache || [];
  const profile = getProfile();

  // 1) Prefer by profile
  for(const name of profile.prefer){
    const v = voices.find(x => (x.name||"").toLowerCase().includes(name.toLowerCase()));
    if(v) return v;
  }
  // 2) Any Marathi
  let v = voices.find(x => (x.lang||"").toLowerCase().startsWith("mr"));
  if(v) return v;
  // 3) Any Hindi
  v = voices.find(x => (x.lang||"").toLowerCase().startsWith("hi"));
  if(v) return v;
  // 4) Indian English
  v = voices.find(x => /-in$/i.test(x.lang||""));
  if(v) return v;
  // 5) Microsoft (more professional than Google)
  v = voices.find(x => /microsoft|swara|ravi/i.test(x.name||""));
  if(v) return v;
  return voices[0] || null;
}

function chunkText(text, maxLen){
  const clean = cleanForEdge(text);
  if(!clean) return [];
  if(clean.length <= maxLen) return [clean];

  const parts = [];
  const sentences = clean.split(/(?<=[.!?।])\s+/);
  let cur = "";
  for(const s of sentences){
    if(!s) continue;
    if((cur + " " + s).trim().length <= maxLen){
      cur = cur ? cur + " " + s : s;
    } else {
      if(cur) parts.push(cur);
      cur = s;
    }
  }
  if(cur) parts.push(cur);
  return parts.length ? parts : [clean];
}

function browserSpeak(text){
  return new Promise(async resolve => {
    if(typeof speechSynthesis === "undefined" || typeof SpeechSynthesisUtterance === "undefined"){
      return resolve();
    }
    const profile = getProfile();
    const chunks = chunkText(text, 180);
    if(!chunks.length) return resolve();

    refreshVoices();
    const voice = pickBrowserVoice();
    console.log("[VOICE] browser fallback, voice:", voice ? voice.name : "none");

    try{ speechSynthesis.cancel(); }catch(e){}
    await new Promise(r => setTimeout(r, 100));

    let idx = 0;
    function next(){
      if(idx >= chunks.length) return resolve();
      const chunk = chunks[idx++];
      const u = new SpeechSynthesisUtterance(chunk);
      if(voice){ u.voice = voice; u.lang = voice.lang || "hi-IN"; }
      else u.lang = "hi-IN";
      u.rate = profile.rate;
      u.pitch = profile.pitch;
      u.volume = 1;

      let done = false;
      const finish = () => { if(done) return; done = true; next(); };
      u.onend = finish;
      u.onerror = finish;
      setTimeout(() => { if(!done){ try{speechSynthesis.cancel();}catch(e){} finish(); } }, Math.max(4000, chunk.length * 120 + 3000));

      try{
        if(speechSynthesis.paused) speechSynthesis.resume();
        speechSynthesis.speak(u);
      }catch(e){ finish(); }
    }
    next();
  });
}

/* ---------- Main Speak ---------- */
let speakingNow = false;

window.SAT_SPEAK = async function(text){
  const clean = String(text || "").trim();
  if(!clean) return;
  if(speakingNow) return;
  speakingNow = true;
  setTalk(true);
  unlock();

  let usedEdge = false;
  try{
    const url = await tryEdge(clean);
    await playUrl(url);
    usedEdge = true;
    console.log("[VOICE] spoke via EDGE TTS ✅");
  }catch(e){
    console.log("[VOICE] edge failed → browser fallback");
  }

  if(!usedEdge){
    try{ await browserSpeak(clean); }catch(e){ console.warn("[VOICE] browser fail", e); }
  }

  setTalk(false);
  speakingNow = false;
};

/* ---------- Override Spk so index.html push() uses us ---------- */
function hookSpk(){
  if(!window.Spk){ setTimeout(hookSpk, 250); return; }
  if(Spk.__voicePro) return;
  Spk.__voicePro = true;
  Spk.push = function(text){
    const clean = String(text || "").trim();
    if(!clean) return;
    this.q.push({ t: clean });
    if(this.q.length === 1) this.run();
  };
  Spk.stop = function(){
    this.q = [];
    window.spkId = (window.spkId || 0) + 1;
    setTalk(false);
    try{ speechSynthesis.cancel(); }catch(e){}
    try{
      const a = getAudio();
      a.pause(); a.removeAttribute("src");
    }catch(e){}
    speakingNow = false;
  };
  Spk.run = async function(){
    if(this._running) return;
    this._running = true;
    while(this.q.length > 0){
      const item = this.q.shift();
      if(item && item.t) await window.SAT_SPEAK(item.t);
    }
    this._running = false;
  };
  console.log("[VOICE] Spk hooked");
}
hookSpk();

/* ---------- Test button ---------- */
function injectTestBtn(){
  if(document.getElementById("satVoiceTest")) return;
  const picker = document.querySelector(".voice-picker");
  if(!picker) return;

  const btn = document.createElement("button");
  btn.id = "satVoiceTest";
  btn.type = "button";
  btn.textContent = "🎙️ प्रोफेशनल व्हॉइस टेस्ट करा";
  btn.style.cssText = "width:100%;padding:12px;border-radius:10px;border:0;background:linear-gradient(135deg,#3b82f6,#1e40af);color:#fff;font-family:inherit;font-size:14px;font-weight:700;cursor:pointer;margin:8px 0;box-shadow:0 4px 14px rgba(59,130,246,.4)";
  btn.onclick = async () => {
    unlock();
    console.log("[VOICE] test button clicked");
    await window.SAT_SPEAK("नमस्कार! मी SATURDAY आहे. हा माझा प्रोफेशनल आवाज आहे. तुमच्या कामात मी तुमचा राईट हँड पार्टनर आहे.");
  };
  picker.parentNode.insertBefore(btn, picker.nextSibling);
}
setInterval(() => { injectTestBtn(); if(document.getElementById("satVoiceTest")) {} }, 800);

/* ---------- Manual test in console ---------- */
window.VOICE_DEBUG = async function(){
  console.log("=== VOICE DEBUG ===");
  console.log("Style:", getStyle());
  console.log("Profile:", getProfile());
  console.log("Edge endpoints:", EDGE_ENDPOINTS);
  const voices = speechSynthesis.getVoices();
  console.log("Browser voices:", voices.length);
  voices.slice(0, 10).forEach(v => console.log("  -", v.name, v.lang));
  console.log("Trying Edge...");
  try{
    const url = await tryEdge("नमस्कार टेस्ट");
    console.log("✅ Edge works! URL:", url);
    await playUrl(url);
    console.log("✅ Played via Edge");
  }catch(e){
    console.log("❌ Edge failed:", e.message);
    console.log("Testing browser...");
    await browserSpeak("नमस्कार टेस्ट");
    console.log("✅ Played via browser");
  }
};

console.log("[VOICE-PRO] v5.0 loaded. Run VOICE_DEBUG() in console for diagnosis.");
})();
