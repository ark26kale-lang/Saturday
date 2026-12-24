/* ============================================================
   SATURDAY — Voice Gemini v1.0
   Uses Gemini 2.5 Flash Preview TTS (uses YOUR Gemini API key)
   Fallback: Browser speechSynthesis
   ============================================================ */
(function(){
"use strict";
if(window.__SAT_VOICE_GEMINI__) return;
window.__SAT_VOICE_GEMINI__ = true;

const GEMINI_TTS_MODEL = "gemini-2.5-flash-preview-tts";
const TTS_TIMEOUT = 15000;

/* 4 Professional Gemini TTS Voices */
const VOICES = {
  dipali: { gemini:"Kore",   label:"Dipali (Premium Female)" },
  swathi: { gemini:"Aoede",  label:"Swathi (Young Female)" },
  karan:  { gemini:"Charon", label:"Karan (Deep Male)" },
  chhava: { gemini:"Puck",   label:"Chhava (Expressive Male)" }
};

function getStyle(){
  try{
    if(window.S && S.voiceStyle) return S.voiceStyle;
    return localStorage.getItem("voice_style") || "dipali";
  }catch(e){ return "dipali"; }
}
function getVoice(){ return VOICES[getStyle()] || VOICES.dipali; }
function getApiKey(){ try{ return JSON.parse(localStorage.getItem("key") || '""'); }catch(e){ return ""; } }

function setTalk(on){
  document.querySelectorAll("#orb,.orb").forEach(el => el.classList.toggle("talk", on));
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

/* ---------- Unlock on first tap ---------- */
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
      p.then(()=>{ try{a.pause();a.volume=1;}catch(e){} }).catch(()=>{ try{a.volume=1;}catch(e){} });
    }
  }catch(e){}
}
["pointerdown","touchstart","click","keydown"].forEach(ev => {
  document.addEventListener(ev, unlock, { once: true, capture: true, passive: true });
});

/* ---------- Clean text for TTS ---------- */
function cleanForTTS(text){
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

/* ---------- Base64 PCM → WAV Blob ---------- */
function base64PCMToWav(b64, sampleRate){
  try{
    const binary = atob(b64);
    const len = binary.length;
    const bytes = new Uint8Array(len);
    for(let i = 0; i < len; i++) bytes[i] = binary.charCodeAt(i);

    const wavLen = 44 + len;
    const wav = new ArrayBuffer(wavLen);
    const view = new DataView(wav);
    const writeStr = (off, s) => { for(let i=0;i<s.length;i++) view.setUint8(off+i, s.charCodeAt(i)); };

    writeStr(0, 'RIFF');
    view.setUint32(4, wavLen - 8, true);
    writeStr(8, 'WAVE');
    writeStr(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeStr(36, 'data');
    view.setUint32(40, len, true);

    const out = new Uint8Array(wav);
    out.set(bytes, 44);
    return new Blob([out], { type: 'audio/wav' });
  }catch(e){
    throw new Error("WAV conversion failed: " + e.message);
  }
}

/* ---------- Gemini TTS ---------- */
async function geminiTTS(text, voiceName){
  const apiKey = getApiKey();
  if(!apiKey) throw new Error("Gemini API key नाही. सेटिंग्जमध्ये टाका.");

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_TTS_MODEL}:generateContent?key=${encodeURIComponent(apiKey)}`;
  const body = {
    contents: [{ parts: [{ text: text }] }],
    generationConfig: {
      responseModalities: ["AUDIO"],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName: voiceName }
        }
      }
    }
  };

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TTS_TIMEOUT);

  try{
    console.log("[VOICE] Gemini TTS →", voiceName, "len:", text.length);
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: ctrl.signal
    });
    clearTimeout(timer);

    if(!res.ok){
      const errText = await res.text();
      throw new Error("Gemini TTS HTTP " + res.status + ": " + errText.slice(0, 100));
    }

    const j = await res.json();
    const part = j.candidates?.[0]?.content?.parts?.[0];
    if(!part?.inlineData?.data) throw new Error("No audio data in response");

    const b64 = part.inlineData.data;
    const mime = part.inlineData.mimeType || "audio/L16;rate=24000;channels=1";
    const rateMatch = mime.match(/rate=(\d+)/);
    const sampleRate = rateMatch ? parseInt(rateMatch[1]) : 24000;

    console.log("[VOICE] ✅ Gemini audio received:", b64.length, "chars, rate:", sampleRate);
    return base64PCMToWav(b64, sampleRate);
  }catch(e){
    clearTimeout(timer);
    console.warn("[VOICE] ❌ Gemini TTS failed:", e.message);
    throw e;
  }
}

function playBlob(blob){
  return new Promise(resolve => {
    try{
      const a = getAudio();
      let done = false;
      const finish = () => {
        if(done) return;
        done = true;
        a.onended = null;
        a.onerror = null;
        URL.revokeObjectURL(a.src);
        resolve();
      };
      a.onended = finish;
      a.onerror = finish;
      a.volume = 1;
      a.src = URL.createObjectURL(blob);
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
    const clean = cleanForTTS(text).slice(0, 280);
    try{ speechSynthesis.cancel(); }catch(e){}
    const voices = voicesCache.length ? voicesCache : (speechSynthesis.getVoices() || []);
    const v = voices.find(x => (x.lang||"").toLowerCase().startsWith("mr"))
           || voices.find(x => (x.lang||"").toLowerCase().startsWith("hi"))
           || voices[0] || null;
    const u = new SpeechSynthesisUtterance(clean);
    if(v){ u.voice = v; u.lang = v.lang; } else u.lang = "hi-IN";
    const style = getStyle();
    u.rate = style === "swathi" ? 1.05 : style === "chhava" ? 0.85 : 0.95;
    u.pitch = style === "dipali" ? 1.05 : style === "swathi" ? 1.15 : style === "karan" ? 0.95 : 0.75;
    u.volume = 1;
    u.onend = () => resolve();
    u.onerror = () => resolve();
    setTimeout(() => resolve(), 15000);
    try{ speechSynthesis.speak(u); }catch(e){ resolve(); }
  });
}

/* ---------- Main speak ---------- */
let speakingNow = false;
window.SAT_SPEAK = async function(text){
  const clean = cleanForTTS(text);
  if(!clean) return;

  if(speakingNow){
    try{ speechSynthesis.cancel(); }catch(e){}
    try{ const a = getAudio(); a.pause(); a.removeAttribute("src"); }catch(e){}
  }

  speakingNow = true;
  setTalk(true);
  unlock();

  const voice = getVoice();
  const chunk = clean.slice(0, 900);

  let ok = false;
  try{
    const blob = await geminiTTS(chunk, voice.gemini);
    await playBlob(blob);
    ok = true;
    console.log("[VOICE] ✅ Gemini TTS played");
  }catch(e){
    console.log("[VOICE] Gemini failed → browser fallback");
  }

  if(!ok){
    try{ await browserSpeak(clean); }catch(e){}
  }

  setTalk(false);
  speakingNow = false;
};

/* ---------- Hook Spk ---------- */
if(window.Spk){
  Spk.push = function(text){
    if(text) window.SAT_SPEAK(text);
  };
  Spk.stop = function(){
    speakingNow = false;
    try{ speechSynthesis.cancel(); }catch(e){}
    try{ const a = getAudio(); a.pause(); a.removeAttribute("src"); }catch(e){}
    setTalk(false);
  };
}

/* ---------- Debug ---------- */
window.VOICE_TEST = async function(){
  console.log("=== GEMINI TTS DEBUG ===");
  console.log("API Key:", getApiKey() ? "✅ set" : "❌ missing");
  console.log("Voice:", getVoice());
  try{
    const blob = await geminiTTS("नमस्कार! हा एक टेस्ट आहे.", getVoice().gemini);
    console.log("✅ Success, blob size:", blob.size);
    await playBlob(blob);
  }catch(e){
    console.error("❌ Failed:", e.message);
    console.log("Falling back to browser...");
    await browserSpeak("नमस्कार! हा एक टेस्ट आहे.");
  }
};

console.log("[VOICE-GEMINI] Ready. Uses your Gemini API key. Try VOICE_TEST() in console.");
})();
