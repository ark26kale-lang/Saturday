/* ============================================================
   SATURDAY — Voice Pro v7.0
   PRIMARY: Vercel Edge TTS (mr-IN Neural Voices)
   FALLBACK: Browser SpeechSynthesis
   ============================================================ */
(function(){
"use strict";
if(window.__SAT_VOICE_PRO_V7__) return;
window.__SAT_VOICE_PRO_V7__ = true;

/* ---------- Vercel TTS Server URL ---------- */
const TTS_URL = "https://aivora-ai-smart.vercel.app/api/tts";
const TTS_TIMEOUT = 7000;

/* ---------- 4 Professional Voice Profiles ---------- */
const VOICE_MAP = {
  dipali: {
    edge: "mr-IN-AarohiNeural",
    rate: 0.92,
    pitch: 1.00,
    prefer: ["Microsoft Swara", "Google हिन्दी", "Google Hindi", "Google मराठी"]
  },
  swathi: {
    edge: "mr-IN-AarohiNeural",
    rate: 1.04,
    pitch: 1.12,
    prefer: ["Google हिन्दी", "Google Hindi", "Google मराठी"]
  },
  karan: {
    edge: "mr-IN-ManoharNeural",
    rate: 0.94,
    pitch: 0.95,
    prefer: ["Microsoft Ravi", "Google हिन्दी", "Google Hindi"]
  },
  chhava: {
    edge: "mr-IN-ManoharNeural",
    rate: 0.85,
    pitch: 0.78,
    prefer: ["Microsoft Ravi", "Google हिन्दी", "Google Hindi"]
  }
};

function getStyle(){
  try{
    if(window.S && S.voiceStyle) return S.voiceStyle;
    return localStorage.getItem("voice_style") || "dipali";
  }catch(e){ return "dipali"; }
}

function getProfile(){
  return VOICE_MAP[getStyle()] || VOICE_MAP.dipali;
}

function setTalk(on){
  document.querySelectorAll("#orb,.orb,.orb2").forEach(el => el.classList.toggle("talk", on));
}

/* ---------- Audio Element ---------- */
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

/* ---------- Mobile Audio Unlock ---------- */
let unlocked = false;
function unlock(){
  if(unlocked) return;
  unlocked = true;
  console.log("[VOICE] unlocking audio");
  try{
    if(typeof speechSynthesis !== "undefined"){
      const u = new SpeechSynthesisUtterance(" ");
      u.volume = 0;
      u.lang = "hi-IN";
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
    } else {
      setTimeout(()=>{ try{ a.pause(); a.volume = 1; }catch(e){} }, 50);
    }
  }catch(e){}
}

["pointerdown","touchstart","click","keydown"].forEach(ev => {
  document.addEventListener(ev, unlock, { once: true, capture: true, passive: true });
});

/* ---------- Text Cleanup ---------- */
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

/* ---------- Edge TTS Fetch + Cache ---------- */
const edgeCache = new Map();
const CACHE_MAX = 15;

async function tryEdgeTTS(text){
  const profile = getProfile();
  const clean = cleanText(text);
  if(!clean) throw new Error("empty text");

  const chunk = clean.slice(0, 480);
  const cacheKey = chunk + "|" + profile.edge;

  if(edgeCache.has(cacheKey)){
    console.log("[VOICE] Edge cache hit");
    return edgeCache.get(cacheKey);
  }

  const url = `${TTS_URL}?text=${encodeURIComponent(chunk)}&voice=${encodeURIComponent(profile.edge)}`;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TTS_TIMEOUT);

  try{
    console.log("[VOICE] Edge TTS fetch:", profile.edge);
    const res = await fetch(url, { signal: ctrl.signal, mode: "cors" });
    clearTimeout(timer);

    if(!res.ok) throw new Error("HTTP " + res.status);
    const buf = await res.arrayBuffer();
    if(buf.byteLength < 500) throw new Error("tiny audio: " + buf.byteLength);

    console.log("[VOICE] ✅ Edge TTS success, bytes:", buf.byteLength);
    const blob = new Blob([buf], { type: "audio/mpeg" });
    const objUrl = URL.createObjectURL(blob);

    if(edgeCache.size >= CACHE_MAX){
      const firstKey = edgeCache.keys().next().value;
      URL.revokeObjectURL(edgeCache.get(firstKey));
      edgeCache.delete(firstKey);
    }
    edgeCache.set(cacheKey, objUrl);
    return objUrl;
  }catch(e){
    clearTimeout(timer);
    console.log("[VOICE] ❌ Edge TTS failed:", e.message);
    throw e;
  }
}

function playUrl(url){
  return new Promise(resolve => {
    try{
      const a = getAudio();
      const profile = getProfile();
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
      try{
        a.preservesPitch = true;
        a.mozPreservesPitch = true;
        a.webkitPreservesPitch = true;
        a.playbackRate = profile.rate || 1;
      }catch(e){}

      a.src = url;
      try{ a.currentTime = 0; }catch(e){}

      const p = a.play();
      if(p && p.catch) p.catch(()=>finish());
      setTimeout(finish, 60000);
    }catch(e){ resolve(); }
  });
}

/* ---------- Browser TTS Fallback ---------- */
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
  const iv = setInterval(()=>{
    refreshVoices();
    if(voicesCache.length || ++t > 12) clearInterval(iv);
  }, 250);
}

function pickBrowserVoice(){
  refreshVoices();
  const voices = voicesCache || [];
  const profile = getProfile();

  for(const nm of profile.prefer){
    const v = voices.find(x => (x.name||"").toLowerCase().includes(nm.toLowerCase()));
    if(v) return v;
  }
  let v = voices.find(x => (x.lang||"").toLowerCase().startsWith("mr"));
  if(v) return v;
  v = voices.find(x => (x.lang||"").toLowerCase().startsWith("hi"));
  if(v) return v;
  v = voices.find(x => /-in$/i.test(x.lang||""));
  if(v) return v;
  return voices[0] || null;
}

function browserSpeak(text){
  return new Promise(async resolve => {
    if(typeof speechSynthesis === "undefined" || typeof SpeechSynthesisUtterance === "undefined"){
      return resolve();
    }

    const profile = getProfile();
    const clean = cleanText(text);
    if(!clean) return resolve();

    const chunks = clean.match(/.{1,180}[.!?।]?\s*/g) || [clean];
    const voice = pickBrowserVoice();
    console.log("[VOICE] Browser fallback, voice:", voice ? voice.name : "none");

    try{ speechSynthesis.cancel(); }catch(e){}
    await new Promise(r => setTimeout(r, 80));

    let idx = 0;
    function next(){
      if(idx >= chunks.length) return resolve();
      const chunk = (chunks[idx++] || "").trim();
      if(!chunk) return next();

      const u = new SpeechSynthesisUtterance(chunk);
      if(voice){
        u.voice = voice;
        u.lang = voice.lang || "hi-IN";
      } else {
        u.lang = "hi-IN";
      }
      u.rate = profile.rate || 1;
      u.pitch = profile.pitch || 1;
      u.volume = 1;

      let done = false;
      const finish = () => {
        if(done) return;
        done = true;
        next();
      };

      u.onend = finish;
      u.onerror = finish;
      setTimeout(() => {
        if(!done){
          try{ speechSynthesis.cancel(); }catch(e){}
          finish();
        }
      }, Math.max(4000, chunk.length * 120 + 3000));

      try{
        if(speechSynthesis.paused) speechSynthesis.resume();
        speechSynthesis.speak(u);
      }catch(e){
        finish();
      }
    }
    next();
  });
}

/* ---------- Main Speak API ---------- */
let speakingNow = false;

window.SAT_SPEAK = async function(text){
  const clean = String(text || "").trim();
  if(!clean) return;
  if(speakingNow) return;

  speakingNow = true;
  setTalk(true);
  unlock();

  console.log("[VOICE] speaking:", clean.slice(0, 60) + "...");

  let usedEdge = false;
  try{
    const url = await tryEdgeTTS(clean);
    await playUrl(url);
    usedEdge = true;
    console.log("[VOICE] ✅ Played via Edge TTS");
  }catch(e){
    console.log("[VOICE] Edge failed, falling back to browser");
  }

  if(!usedEdge){
    try{ await browserSpeak(clean); }catch(e){}
  }

  setTalk(false);
  speakingNow = false;
};

/* ---------- Hook into Spk ---------- */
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
    try{
      const a = getAudio();
      a.pause();
      a.removeAttribute("src");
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

/* ---------- Debug Helper ---------- */
window.VOICE_DEBUG = async function(){
  console.log("=== VOICE DEBUG ===");
  console.log("TTS URL:", TTS_URL);
  console.log("Style:", getStyle());
  console.log("Profile:", getProfile());

  try{
    const url = await tryEdgeTTS("नमस्कार, ही एक टेस्ट आहे.");
    console.log("✅ Vercel TTS Works!");
    await playUrl(url);
  }catch(e){
    console.log("❌ Vercel TTS failed:", e.message);
    console.log("Testing browser voice...");
    await browserSpeak("नमस्कार, ही एक टेस्ट आहे.");
  }
};

console.log("[VOICE-PRO v7.0] Vercel Edge TTS ready");
})();
