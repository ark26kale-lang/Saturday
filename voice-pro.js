/* ============================================================
   SATURDAY — Voice Pro v8.0 (Relative API + 4 Neural Voices)
   ============================================================ */
(function(){
"use strict";
if(window.__SAT_VOICE_V8__) return;
window.__SAT_VOICE_V8__ = true;

/* Relative URL — कोणत्याही Vercel domain वर चालतो */
const TTS_ENDPOINT = "/api/tts";
const TTS_TIMEOUT = 6500;

/* 2 Female + 2 Male Neural Profiles */
const VOICE_MAP = {
  dipali: {
    label: "Dipali (Premium Female)",
    edge: "mr-IN-AarohiNeural",
    rate: 0.90,
    pitch: 1.02,
    prefer: ["Google हिन्दी"]
  },
  swathi: {
    label: "Swathi (Young Female)",
    edge: "mr-IN-AarohiNeural",
    rate: 1.10,
    pitch: 1.22,
    prefer: ["Google हिन्दी"]
  },
  karan: {
    label: "Karan (Deep Male)",
    edge: "mr-IN-ManoharNeural",
    rate: 0.94,
    pitch: 0.95,
    prefer: ["Google हिन्दी"]
  },
  chhava: {
    label: "Chhava (Bold Male)",
    edge: "mr-IN-ManoharNeural",
    rate: 0.82,
    pitch: 0.72,
    prefer: ["Google हिन्दी"]
  }
};

function getStyle(){
  try{
    if(window.S && S.voiceStyle) return S.voiceStyle;
    return localStorage.getItem("voice_style") || "dipali";
  }catch(e){ return "dipali"; }
}
function getProfile(){ return VOICE_MAP[getStyle()] || VOICE_MAP.dipali; }

function setTalk(on){
  document.querySelectorAll("#orb,.orb,.orb2").forEach(el => el.classList.toggle("talk", on));
}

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
function unlock(){
  if(unlocked) return;
  unlocked = true;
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

const audioCache = new Map();
const CACHE_MAX = 15;

async function fetchEdgeAudio(text){
  const profile = getProfile();
  const clean = cleanText(text);
  if(!clean) throw new Error("empty");

  const chunk = clean.slice(0, 450);
  const key = chunk + "|" + profile.edge + "|" + profile.rate;
  if(audioCache.has(key)) return audioCache.get(key);

  const url = `${TTS_ENDPOINT}?text=${encodeURIComponent(chunk)}&voice=${encodeURIComponent(profile.edge)}`;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TTS_TIMEOUT);

  try{
    console.log("[VOICE] Requesting:", url.slice(0, 80));
    const res = await fetch(url, { signal: ctrl.signal });
    clearTimeout(timer);

    if(!res.ok) throw new Error("HTTP " + res.status);
    const ct = res.headers.get("content-type") || "";
    const buf = await res.arrayBuffer();
    if(buf.byteLength < 800) throw new Error("small audio: " + buf.byteLength);

    const blob = new Blob([buf], { type: ct.includes("audio") ? ct : "audio/mpeg" });
    const objUrl = URL.createObjectURL(blob);

    if(audioCache.size >= CACHE_MAX){
      const first = audioCache.keys().next().value;
      URL.revokeObjectURL(audioCache.get(first));
      audioCache.delete(first);
    }
    audioCache.set(key, objUrl);
    console.log("[VOICE] ✅ Edge audio received:", buf.byteLength, "bytes");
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

      // Pitch + rate difference for 4 voices
      try{
        a.preservesPitch = false;
        a.mozPreservesPitch = false;
        a.webkitPreservesPitch = false;
        a.playbackRate = profile.rate || 1;
      }catch(e){}

      a.src = url;
      try{ a.currentTime = 0; }catch(e){}
      const p = a.play();
      if(p && p.catch) p.catch(finish);
      setTimeout(finish, 60000);
    }catch(e){ resolve(); }
  });
}

/* Browser fallback — फक्त API फेल झाल्यास */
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
}

function browserFallback(text){
  return new Promise(resolve => {
    if(typeof speechSynthesis === "undefined") return resolve();
    const profile = getProfile();
    const clean = cleanText(text).slice(0, 280);
    try{ speechSynthesis.cancel(); }catch(e){}
    const voices = voicesCache.length ? voicesCache : (speechSynthesis.getVoices() || []);
    const v = voices.find(x => (x.lang||"").toLowerCase().startsWith("mr"))
           || voices.find(x => (x.lang||"").toLowerCase().startsWith("hi"))
           || voices[0] || null;

    const u = new SpeechSynthesisUtterance(clean);
    if(v){ u.voice = v; u.lang = v.lang; } else u.lang = "hi-IN";
    u.rate = profile.rate;
    u.pitch = profile.pitch;
    u.volume = 1;
    u.onend = () => resolve();
    u.onerror = () => resolve();
    setTimeout(() => resolve(), 12000);
    try{ speechSynthesis.speak(u); }catch(e){ resolve(); }
  });
}

let speakingNow = false;

window.SAT_SPEAK = async function(text){
  const clean = cleanText(text);
  if(!clean) return;
  if(speakingNow){
    // जर आधी बोलत असेल तर थांबवून नवीन बोलू
    window.Spk && window.Spk.stop && window.Spk.stop();
  }
  speakingNow = true;
  setTalk(true);
  unlock();

  let ok = false;
  try{
    const url = await fetchEdgeAudio(clean);
    await playUrl(url);
    ok = true;
    console.log("[VOICE] ✅ Played Neural Voice:", getProfile().edge);
  }catch(e){
    console.warn("[VOICE] Neural failed → browser fallback");
  }

  if(!ok){
    await browserFallback(clean);
  }

  setTalk(false);
  speakingNow = false;
};

/* Spk hook */
if(window.Spk){
  Spk.push = function(text){
    if(text) window.SAT_SPEAK(text);
  };
  Spk.stop = function(){
    speakingNow = false;
    try{ speechSynthesis.cancel(); }catch(e){}
    try{
      const a = getAudio();
      a.pause();
      a.removeAttribute("src");
    }catch(e){}
    setTalk(false);
  };
}

/* सेटिंग्जमध्ये 4 व्हॉइस टेस्ट बटणे */
function injectVoiceTests(){
  const picker = document.querySelector(".voice-picker");
  if(!picker || document.getElementById("satVoiceTestRow")) return;

  const row = document.createElement("div");
  row.id = "satVoiceTestRow";
  row.style.cssText = "display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:6px 0 10px";
  const tests = [
    ["dipali","👩 Dipali Test"],
    ["swathi","👧 Swathi Test"],
    ["karan","👨 Karan Test"],
    ["chhava","🧔 Chhava Test"]
  ];
  tests.forEach(([style, label]) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = label;
    b.style.cssText = "padding:9px;border-radius:10px;border:1px solid var(--hi-c,#3b82f6);background:var(--card,#0b1224);color:var(--txt,#fff);font-family:inherit;font-size:12px;font-weight:700;cursor:pointer";
    b.onclick = () => {
      S.voiceStyle = style;
      localStorage.setItem("voice_style", style);
      document.querySelectorAll(".v-btn").forEach(x => x.classList.toggle("on", x.dataset.style === style));
      window.SAT_SPEAK("नमस्कार! मी SATURDAY बोलत आहे. हा माझा " + VOICE_MAP[style].label + " आवाज आहे.");
    };
    row.appendChild(b);
  });
  picker.parentNode.insertBefore(row, picker.nextSibling);
}
setInterval(injectVoiceTests, 800);

window.SAT_VOICE_DEBUG = async function(){
  console.log("Endpoint:", TTS_ENDPOINT);
  console.log("Profile:", getProfile());
  try{
    const u = await fetchEdgeAudio("नमस्कार टेस्ट");
    console.log("✅ TTS OK");
    await playUrl(u);
  }catch(e){
    console.error("❌ TTS failed:", e.message);
  }
};

console.log("[VOICE-PRO v8] Relative API + 4 Neural voices ready");
})();
