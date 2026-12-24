/* ============================================================
   SATURDAY — Voice Gemini v2.0
   Chunked Gemini Neural TTS (works in Chat + Test)
   Fallback: Browser (only if Gemini truly fails)
   ============================================================ */
(function(){
"use strict";
if(window.__SAT_VOICE_GEMINI_V2__) return;
window.__SAT_VOICE_GEMINI_V2__ = true;

const TTS_MODEL = "gemini-2.5-flash-preview-tts";
const CHUNK_MAX = 320;
const TIMEOUT = 25000;

const VOICES = {
  dipali: { gemini:"Kore",   label:"Dipali · Premium Female" },
  swathi: { gemini:"Aoede",  label:"Swathi · Bright Female" },
  karan:  { gemini:"Charon", label:"Karan · Deep Male" },
  chhava: { gemini:"Puck",   label:"Chhava · Expressive Male" }
};

function LS(k){ try{ return JSON.parse(localStorage.getItem(k)); }catch(e){ return null; } }
function getStyle(){
  try{
    if(window.S && S.voiceStyle) return S.voiceStyle;
  }catch(e){}
  return localStorage.getItem("voice_style") || "dipali";
}
function getVoice(){ return VOICES[getStyle()] || VOICES.dipali; }
function getKey(){ return LS("key") || ""; }
function getMode(){ return localStorage.getItem("voice_mode") || "gemini"; }

function setTalk(on){
  document.querySelectorAll("#orb,.orb").forEach(el => el.classList.toggle("talk", on));
  const badge = document.getElementById("ttsBadge");
  if(badge){
    badge.style.display = on ? "block" : "none";
    badge.textContent = on ? "🔊 Gemini Neural" : "";
  }
}

/* ---------- Audio ---------- */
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
    if(p && p.then) p.then(()=>{ try{a.pause();a.volume=1;}catch(e){} }).catch(()=>{});
  }catch(e){}
}
["pointerdown","touchstart","click","keydown"].forEach(ev => {
  document.addEventListener(ev, unlock, { once:true, capture:true, passive:true });
});

/* ---------- Clean text ---------- */
function cleanText(text){
  return String(text || "")
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\*([^*]+)\*/g, "$1")
    .replace(/^#+\s*/gm, "")
    .replace(/^[-*•]\s+/gm, ". ")
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, " ")
    .replace(/\n+/g, ". ")
    .replace(/\s{2,}/g, " ")
    .trim();
}

function splitChunks(text){
  const clean = cleanText(text);
  if(!clean) return [];
  if(clean.length <= CHUNK_MAX) return [clean];
  const parts = [];
  const sentences = clean.split(/(?<=[.!?।])\s+/);
  let cur = "";
  for(const s of sentences){
    if(!s) continue;
    if((cur + " " + s).trim().length <= CHUNK_MAX){
      cur = cur ? cur + " " + s : s;
    } else {
      if(cur) parts.push(cur);
      if(s.length > CHUNK_MAX){
        let c = "";
        for(const w of s.split(/\s+/)){
          if((c + " " + w).length > CHUNK_MAX){
            if(c) parts.push(c);
            c = w;
          } else c = c ? c + " " + w : w;
        }
        if(c) parts.push(c);
        cur = "";
      } else cur = s;
    }
  }
  if(cur) parts.push(cur);
  return parts;
}

/* ---------- PCM → WAV ---------- */
function pcmToWav(b64, sampleRate){
  const bin = atob(b64);
  const len = bin.length;
  const bytes = new Uint8Array(len);
  for(let i=0;i<len;i++) bytes[i] = bin.charCodeAt(i);
  const wavLen = 44 + len;
  const buf = new ArrayBuffer(wavLen);
  const view = new DataView(buf);
  const ws = (o,s)=>{ for(let i=0;i<s.length;i++) view.setUint8(o+i, s.charCodeAt(i)); };
  ws(0,'RIFF'); view.setUint32(4, wavLen-8, true); ws(8,'WAVE');
  ws(12,'fmt '); view.setUint32(16,16,true); view.setUint16(20,1,true);
  view.setUint16(22,1,true); view.setUint32(24,sampleRate,true);
  view.setUint32(28,sampleRate*2,true); view.setUint16(32,2,true);
  view.setUint16(34,16,true); ws(36,'data'); view.setUint32(40,len,true);
  const out = new Uint8Array(buf);
  out.set(bytes, 44);
  return new Blob([out], { type:"audio/wav" });
}

/* ---------- Gemini TTS single chunk ---------- */
const cache = new Map();
const CACHE_MAX = 20;

async function geminiChunk(text, voiceName){
  const apiKey = getKey();
  if(!apiKey) throw new Error("API key नाही");

  const ck = text + "|" + voiceName;
  if(cache.has(ck)) return cache.get(ck);

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${TTS_MODEL}:generateContent?key=${encodeURIComponent(apiKey)}`;
  const body = {
    contents: [{ parts: [{ text }] }],
    generationConfig: {
      responseModalities: ["AUDIO"],
      speechConfig: {
        voiceConfig: { prebuiltVoiceConfig: { voiceName } }
      }
    }
  };

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT);

  try{
    const res = await fetch(url, {
      method:"POST",
      headers:{ "Content-Type":"application/json" },
      body: JSON.stringify(body),
      signal: ctrl.signal
    });
    clearTimeout(timer);

    if(!res.ok){
      const t = await res.text();
      throw new Error("HTTP " + res.status + " " + t.slice(0,80));
    }
    const j = await res.json();
    const part = j.candidates?.[0]?.content?.parts?.[0];
    const b64 = part?.inlineData?.data;
    if(!b64) throw new Error("No audio data");

    const mime = part.inlineData.mimeType || "audio/L16;rate=24000";
    const rm = mime.match(/rate=(\d+)/);
    const rate = rm ? parseInt(rm[1]) : 24000;

    const blob = pcmToWav(b64, rate);
    if(cache.size >= CACHE_MAX){
      const first = cache.keys().next().value;
      const old = cache.get(first);
      if(old && old.url) URL.revokeObjectURL(old.url);
      cache.delete(first);
    }
    const objUrl = URL.createObjectURL(blob);
    cache.set(ck, { url: objUrl, blob });
    return { url: objUrl, blob };
  }catch(e){
    clearTimeout(timer);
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
      if(p && p.catch) p.catch(finish);
      setTimeout(finish, 90000);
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
}

function browserSpeak(text){
  return new Promise(resolve => {
    if(typeof speechSynthesis === "undefined") return resolve();
    const clean = cleanText(text).slice(0, 320);
    try{ speechSynthesis.cancel(); }catch(e){}
    const voices = voicesCache.length ? voicesCache : (speechSynthesis.getVoices() || []);
    const v = voices.find(x => (x.lang||"").toLowerCase().startsWith("mr"))
           || voices.find(x => (x.lang||"").toLowerCase().startsWith("hi"))
           || voices[0] || null;
    const u = new SpeechSynthesisUtterance(clean);
    if(v){ u.voice = v; u.lang = v.lang; } else u.lang = "hi-IN";
    const st = getStyle();
    u.rate = st==="swathi" ? 1.05 : st==="chhava" ? 0.86 : 0.94;
    u.pitch = st==="dipali" ? 1.04 : st==="swathi" ? 1.14 : st==="karan" ? 0.95 : 0.76;
    u.volume = 1;
    u.onend = () => resolve();
    u.onerror = () => resolve();
    setTimeout(resolve, 15000);
    try{ speechSynthesis.speak(u); }catch(e){ resolve(); }
  });
}

/* ---------- Main Speak (Chunked Gemini) ---------- */
let speakingNow = false;
let speakSession = 0;

window.SAT_SPEAK = async function(rawText){
  const chunks = splitChunks(rawText);
  if(!chunks.length) return;

  speakSession++;
  const mySession = speakSession;
  speakingNow = true;
  setTalk(true);
  unlock();

  const voice = getVoice();
  const mode = getMode();

  if(mode === "browser"){
    await browserSpeak(chunks.join(" "));
    if(mySession === speakSession){ speakingNow = false; setTalk(false); }
    return;
  }

  let usedGemini = 0;
  for(let i=0; i<chunks.length; i++){
    if(mySession !== speakSession) return;
    const chunk = chunks[i];
    try{
      console.log(`[VOICE] Gemini chunk ${i+1}/${chunks.length} (${chunk.length} chars)`);
      const { url } = await geminiChunk(chunk, voice.gemini);
      if(mySession !== speakSession) return;
      await playUrl(url);
      usedGemini++;
    }catch(e){
      console.warn(`[VOICE] Gemini chunk ${i+1} failed: ${e.message}`);
      if(mySession !== speakSession) return;
      await browserSpeak(chunk);
    }
  }

  if(mySession === speakSession){
    speakingNow = false;
    setTalk(false);
    console.log(`[VOICE] Done. Gemini chunks played: ${usedGemini}/${chunks.length}`);
  }
};

window.SAT_STOP = function(){
  speakSession++;
  speakingNow = false;
  setTalk(false);
  try{ speechSynthesis.cancel(); }catch(e){}
  try{
    const a = getAudio();
    a.pause();
    a.removeAttribute("src");
  }catch(e){}
};

/* Hook Spk */
if(window.Spk){
  Spk.push = function(text){ if(text) window.SAT_SPEAK(text); };
  Spk.stop = function(){ window.SAT_STOP(); };
}

/* Test helper */
window.VOICE_TEST = async function(){
  console.log("Mode:", getMode(), "| Voice:", getVoice(), "| Key:", getKey() ? "SET" : "MISSING");
  await window.SAT_SPEAK("नमस्कार! मी SATURDAY आहे. हा माझा Gemini Neural आवाज आहे. आज आपण खूप काही करणार आहोत.");
};

console.log("[VOICE-GEMINI v2.0] Chunked neural TTS ready");
})();
