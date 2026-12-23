/* ============================================================
   SATURDAY — Voice Pro v5.0
   Priority: Edge TTS (neural) → Browser TTS (best available)
   ============================================================ */
(function(){
"use strict";
if(window.__SAT_VOICE_PRO_V5__) return;
window.__SAT_VOICE_PRO_V5__ = true;

/* ---------- ⚠️ IMPORTANT: तुमचा Vercel URL इथे टाका ---------- */
const VERCEL_TTS = "https://aivora-ai-smart.vercel.app/api/tts";
const EDGE_TIMEOUT = 6000;

const PROFILE = {
  dipali:  { edge:"mr-IN-AarohiNeural",  rate:0.88, pitch:1.02,
    prefer:["Microsoft Swara Online","Microsoft Swara","Google हिन्दी","Google Hindi"] },
  swathi:  { edge:"mr-IN-AarohiNeural",  rate:1.00, pitch:1.14,
    prefer:["Google हिन्दी","Google Hindi"] },
  karan:   { edge:"mr-IN-ManoharNeural", rate:0.90, pitch:0.94,
    prefer:["Microsoft Ravi Online","Microsoft Ravi","Google हिन्दी"] },
  chhava:  { edge:"mr-IN-ManoharNeural", rate:0.82, pitch:0.72,
    prefer:["Microsoft Ravi Online","Microsoft Ravi","Google हिन्दी"] }
};

function getStyle(){
  try{
    if(window.S && S.voiceStyle) return S.voiceStyle;
    return localStorage.getItem("voice_style") || "dipali";
  }catch(e){ return "dipali"; }
}
function getProfile(){ return PROFILE[getStyle()] || PROFILE.dipali; }

function setTalk(on){
  document.querySelectorAll("#orb,.orb,.orb2").forEach(el => el.classList.toggle("talk", on));
}

/* ---------- Audio element ---------- */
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

/* ---------- Unlock on first gesture ---------- */
let unlocked = false;
function unlock(){
  if(unlocked) return;
  unlocked = true;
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

/* ---------- Text cleanup ---------- */
function cleanText(text){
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

/* ---------- Edge TTS ---------- */
const blobCache = new Map();
const CACHE_MAX = 15;

async function tryEdge(text){
  const profile = getProfile();
  const clean = cleanText(text);
  if(!clean) throw new Error("empty");

  const chunk = clean.slice(0, 480);
  const cacheKey = chunk + "|" + profile.edge;
  if(blobCache.has(cacheKey)){
    console.log("[VOICE] Edge cache hit");
    return blobCache.get(cacheKey);
  }

  const url = `${VERCEL_TTS}?text=${encodeURIComponent(chunk)}&voice=${encodeURIComponent(profile.edge)}`;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), EDGE_TIMEOUT);

  try{
    console.log("[VOICE] Edge fetch...");
    const res = await fetch(url, { signal: ctrl.signal, mode: "cors" });
    clearTimeout(timer);
    if(!res.ok) throw new Error("HTTP " + res.status);
    const buf = await res.arrayBuffer();
    if(buf.byteLength < 500) throw new Error("tiny audio: " + buf.byteLength);

    console.log("[VOICE] ✅ Edge success, bytes:", buf.byteLength);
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
    clearTimeout(timer);
    console.warn("[VOICE] ❌ Edge failed:", e.message);
    throw e;
  }
}

function playUrl(url){
  return new Promise(resolve => {
    try{
      const a = getAudio();
      let done = false;
      const finish = () => {
        if(done) return;
        done = true;
        a.onended = null; a.onerror = null;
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

/* ---------- Browser fallback ---------- */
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
  let t = 0;
  const iv = setInterval(()=>{ refreshVoices(); if(voicesCache.length || ++t > 12) clearInterval(iv); }, 250);
}

function pickBrowserVoice(){
  refreshVoices();
  const voices = voicesCache || [];
  const profile = getProfile();

  for(const name of profile.prefer){
    const v = voices.find(x => (x.name||"").toLowerCase().includes(name.toLowerCase()));
    if(v) return v;
  }
  let v = voices.find(x => (x.lang||"").toLowerCase().startsWith("mr"));
  if(v) return v;
  v = voices.find(x => (x.lang||"").toLowerCase().startsWith("hi"));
  if(v) return v;
  v = voices.find(x => /-in$/i.test(x.lang||""));
  if(v) return v;
  v = voices.find(x => /microsoft|swara|ravi/i.test(x.name||""));
  if(v) return v;
  return voices[0] || null;
}

function chunkText(text, maxLen){
  const clean = cleanText(text);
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
    if(typeof speechSynthesis === "undefined") return resolve();
    const profile = getProfile();
    const chunks = chunkText(text, 180);
    if(!chunks.length) return resolve();
    refreshVoices();
    const voice = pickBrowserVoice();
    console.log("[VOICE] Browser fallback, voice:", voice ? voice.name : "none");
    try{ speechSynthesis.cancel(); }catch(e){}
    await new Promise(r => setTimeout(r, 80));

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
      u.onend = finish; u.onerror = finish;
      setTimeout(() => { if(!done){ try{speechSynthesis.cancel();}catch(e){} finish(); } }, Math.max(4000, chunk.length*120 + 3000));

      try{
        if(speechSynthesis.paused) speechSynthesis.resume();
        speechSynthesis.speak(u);
      }catch(e){ finish(); }
    }
    next();
  });
}

/* ---------- Main speak ---------- */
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
  }catch(e){ /* fallback */ }

  if(!usedEdge){
    try{ await browserSpeak(clean); }catch(e){}
  }
  setTalk(false);
  speakingNow = false;
};

/* ---------- Hook Spk ---------- */
function hookSpk(){
  if(!window.Spk){ setTimeout(hookSpk, 250); return; }
  if(Spk.__voicePro) return;
  Spk.__voicePro = true;
  Spk.push = function(text){
    const clean = String(text || "").trim();
    if(!clean) return;
    this.q.push({ t: clean });
    if(this.q.length === 1 && !this._running) this.run();
  };
  Spk.stop = function(){
    this.q = [];
    window.spkId = (window.spkId || 0) + 1;
    setTalk(false);
    try{ speechSynthesis.cancel(); }catch(e){}
    try{ const a = getAudio(); a.pause(); a.removeAttribute("src"); }catch(e){}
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
  btn.textContent = "🎙️ प्रोफेशनल व्हॉइस टेस्ट (Edge Neural)";
  btn.style.cssText = "width:100%;padding:12px;border-radius:10px;border:0;background:linear-gradient(135deg,#3b82f6,#1e40af);color:#fff;font-family:inherit;font-size:14px;font-weight:700;cursor:pointer;margin:8px 0;box-shadow:0 4px 14px rgba(59,130,246,.4)";
  btn.onclick = async () => {
    unlock();
    console.log("[VOICE] Testing Edge TTS...");
    await window.SAT_SPEAK("नमस्कार! मी SATURDAY आहे. हा माझा प्रोफेशनल न्यूरल आवाज आहे. तुमचा राईट हँड पार्टनर.");
  };
  picker.parentNode.insertBefore(btn, picker.nextSibling);
}
setInterval(injectTestBtn, 800);

window.VOICE_DEBUG = async function(){
  console.log("=== VOICE DEBUG ===");
  console.log("Style:", getStyle());
  console.log("Profile:", getProfile());
  console.log("Vercel TTS URL:", VERCEL_TTS);
  console.log("Testing Edge...");
  try{
    const url = await tryEdge("नमस्कार टेस्ट");
    console.log("✅ Edge works!");
    await playUrl(url);
  }catch(e){
    console.log("❌ Edge failed:", e.message);
    console.log("Trying browser...");
    await browserSpeak("नमस्कार टेस्ट");
  }
};

console.log("[VOICE-PRO] v5.0 loaded");
})();
