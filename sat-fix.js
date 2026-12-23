/* ============================================================
   SATURDAY — Self-Contained Fix v3.4
   Simple browser TTS + Gemini fallback (no external deps)
   ============================================================ */
(function(){
"use strict";
if(window.__SAT_FIX_V34__) return;
window.__SAT_FIX_V34__ = true;

console.log("[SAT-FIX] v3.4 loading...");

/* ---------- Self-contained helpers ---------- */
const LS = (k, v) => {
  try{
    if(v === undefined) return JSON.parse(localStorage.getItem(k));
    localStorage.setItem(k, JSON.stringify(v));
  }catch(e){ return null; }
};

const esc = s => String(s || "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");

const mdLite = s => esc(s)
  .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
  .replace(/\*(.+?)\*/g, "<i>$1</i>")
  .replace(/`(.+?)`/g, "<code>$1</code>");

function addMsg(role, text){
  const log = document.getElementById("log");
  if(!log) return null;
  const div = document.createElement("div");
  div.className = "m " + (role === "u" ? "u" : "a");
  if(role === "a") div.innerHTML = mdLite(text);
  else div.textContent = text;
  log.appendChild(div);
  log.scrollTop = log.scrollHeight;
  return div;
}

function autoResize(ta){
  if(!ta) return;
  ta.style.height = "auto";
  ta.style.height = Math.min(ta.scrollHeight, 120) + "px";
}

/* ---------- Voice indicator ---------- */
function setTalk(on){
  document.querySelectorAll("#orb, .orb, .orb2").forEach(el => el.classList.toggle("talk", on));
  const ind = document.getElementById("voiceInd");
  if(ind) ind.textContent = on ? "🔊 बोलतोय..." : "🔊";
}

/* ---------- Simple, reliable browser TTS ---------- */
let speaking = false;

function simpleSpeak(text){
  const clean = String(text || "").trim();
  if(!clean){
    console.log("[SAT-VOICE] empty text, skip");
    return;
  }
  if(typeof speechSynthesis === "undefined" || typeof SpeechSynthesisUtterance === "undefined"){
    console.warn("[SAT-VOICE] speechSynthesis not available");
    return;
  }

  console.log("[SAT-VOICE] speaking len:", clean.length);
  try{ speechSynthesis.cancel(); }catch(e){}

  // Chrome bug: calling speak immediately after cancel can be ignored.
  setTimeout(() => {
    try{
      const chunks = [];
      let cur = "";
      const sentences = clean.split(/(?<=[.!?।])\s+/);
      for(const s of sentences){
        if((cur + " " + s).length > 180){
          if(cur) chunks.push(cur);
          cur = s;
        } else {
          cur = cur ? cur + " " + s : s;
        }
      }
      if(cur) chunks.push(cur);
      if(!chunks.length) chunks.push(clean);

      const voices = speechSynthesis.getVoices() || [];
      console.log("[SAT-VOICE] voices:", voices.length);
      const voice = voices.find(v => (v.lang||"").toLowerCase().startsWith("mr"))
                 || voices.find(v => (v.lang||"").toLowerCase().startsWith("hi"))
                 || voices.find(v => /-in$/i.test(v.lang||""))
                 || voices.find(v => /google/i.test(v.name||""))
                 || voices[0] || null;
      if(voice) console.log("[SAT-VOICE] using:", voice.name, voice.lang);
      else console.warn("[SAT-VOICE] no voices available");

      let idx = 0;
      speaking = true;
      setTalk(true);

      function next(){
        if(idx >= chunks.length){
          speaking = false;
          setTalk(false);
          return;
        }
        const u = new SpeechSynthesisUtterance(chunks[idx++]);
        if(voice){ u.voice = voice; u.lang = voice.lang; }
        else { u.lang = "hi-IN"; }
        u.rate = 0.95;
        u.pitch = 1.05;
        u.volume = 1;

        let done = false;
        const finish = () => {
          if(done) return;
          done = true;
          next();
        };
        u.onend = finish;
        u.onerror = ev => {
          console.warn("[SAT-VOICE] utter error:", ev.error);
          finish();
        };

        // Watchdog
        setTimeout(() => { if(!done){ finish(); } }, Math.max(4000, chunks[idx-1].length * 120 + 3000));

        try{
          if(speechSynthesis.paused) speechSynthesis.resume();
          speechSynthesis.speak(u);
        }catch(e){
          console.warn("[SAT-VOICE] speak threw:", e);
          finish();
        }
      }
      next();
    }catch(e){
      console.warn("[SAT-VOICE] outer error:", e);
      setTalk(false);
    }
  }, 120);
}

/* ---------- Voice unlock ---------- */
let unlocked = false;
function unlockVoice(){
  if(unlocked) return;
  unlocked = true;
  console.log("[SAT-VOICE] unlocking");
  try{
    if(typeof speechSynthesis !== "undefined"){
      const u = new SpeechSynthesisUtterance(" ");
      u.volume = 0;
      u.lang = "hi-IN";
      speechSynthesis.speak(u);
    }
  }catch(e){}
}
["pointerdown","touchstart","click","keydown"].forEach(ev => {
  document.addEventListener(ev, unlockVoice, { once: true, capture: true, passive: true });
});

/* ---------- Gemini with model fallback ---------- */
async function callGem(contents, sysText){
  const key = LS("key") || "";
  if(!key) throw new Error("आधी सेटिंग्जमध्ये Gemini API Key टाका.");

  const chain = [
    "gemini-2.0-flash",
    "gemini-1.5-flash",
    "gemini-1.5-flash-8b",
    "gemini-2.5-flash",
    "gemini-2.0-flash-lite"
  ];
  const savedModel = LS("model") || "gemini-2.0-flash";
  const models = [savedModel, ...chain.filter(m => m !== savedModel)];

  const body = {
    systemInstruction: { parts: [{ text: sysText || "तू SATURDAY आहेस, प्रोफेशनल मराठी AI असिस्टंट. नेहमी मराठीत थेट, स्पष्ट उत्तर दे." }] },
    contents
  };

  let lastErr = null;
  for(const model of models){
    try{
      console.log("[SAT-GEM] trying:", model);
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(key)}`;
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });
      const j = await res.json();
      if(res.ok){
        console.log("[SAT-GEM] success:", model);
        LS("model", model);
        window.MODEL = model;
        return j;
      }
      const msg = j.error?.message || ("HTTP " + res.status);
      console.warn("[SAT-GEM] failed:", model, msg);
      lastErr = new Error(msg);
      if(!/high demand|overloaded|unavailable|503|429|quota|try again/i.test(msg)){
        throw lastErr;
      }
    }catch(e){
      lastErr = e;
      console.warn("[SAT-GEM] exception:", model, e.message);
    }
    await new Promise(r => setTimeout(r, 400));
  }
  throw lastErr || new Error("सर्व मॉडेल्स फेल झाले.");
}

/* ---------- sendMessageSafe ---------- */
let busy = false;
let lastSendTime = 0;

async function sendMessageSafe(){
  if(busy) return;
  const now = Date.now();
  if(now - lastSendTime < 400) return;
  lastSendTime = now;

  const ta = document.getElementById("in");
  if(!ta) return;
  const text = (ta.value || "").trim();
  if(!text) return;

  ta.value = "";
  autoResize(ta);
  addMsg("u", text);

  let hist = LS("hist") || [];
  if(!Array.isArray(hist)) hist = [];
  hist = hist.filter(m => m && m.text && String(m.text).trim());
  hist.push({ role: "user", text });
  LS("hist", hist);

  busy = true;
  const loadDiv = addMsg("a", "… विचार करत आहे…");

  try{
    const contents = hist
      .filter(m => m && m.text && String(m.text).trim())
      .slice(-16)
      .map(m => ({
        role: (m.role === "user" || m.role === "u") ? "user" : "model",
        parts: [{ text: String(m.text).trim() }]
      }));

    if(!contents.length) throw new Error("पाठवण्यासाठी काही नाही.");

    const j = await callGem(contents);
    const parts = j.candidates?.[0]?.content?.parts || [];
    const reply = parts.map(p => p.text || "").join("").trim() || "मला उत्तर सापडलं नाही.";

    loadDiv.innerHTML = mdLite(reply);
    hist.push({ role: "model", text: reply });
    LS("hist", hist);

    // ✅ Always speak
    simpleSpeak(reply);

  }catch(e){
    const msg = e.message || "त्रुटी";
    const friendly = /high demand|overloaded|unavailable|503|429|quota/i.test(msg)
      ? "सध्या AI सर्व्हरवर लोड आहे. पुन्हा प्रयत्न करा."
      : "त्रुटी: " + msg;
    loadDiv.innerHTML = `<span class="err">${esc(friendly)}</span>`;
    simpleSpeak(friendly);
  }finally{
    busy = false;
  }
}

/* ---------- Rebind events (capture phase) ---------- */
function rebind(){
  const f = document.getElementById("f");
  if(!f) return;

  // Form submit (capture phase — old listener on bubble phase won't fire)
  f.addEventListener("submit", function(e){
    e.preventDefault();
    e.stopImmediatePropagation();
    sendMessageSafe();
  }, true);

  const ta = document.getElementById("in");
  if(ta){
    ta.addEventListener("keydown", function(e){
      if(e.key === "Enter" && !e.shiftKey){
        e.preventDefault();
        e.stopImmediatePropagation();
        sendMessageSafe();
      }
    }, true);
    ta.addEventListener("input", () => autoResize(ta));
  }

  console.log("[SAT-FIX] events rebound");
}

/* ---------- Test button in settings ---------- */
function addTestButton(){
  const picker = document.querySelector(".voice-picker");
  if(!picker || document.getElementById("satVoiceTestBtn")) return;

  const btn = document.createElement("button");
  btn.id = "satVoiceTestBtn";
  btn.type = "button";
  btn.textContent = "🔊 टेस्ट व्हॉइस (Test)";
  btn.style.cssText = "width:100%;padding:12px;border-radius:10px;border:1px solid #8fc0ff;background:linear-gradient(135deg,#3b82f6,#1e40af);color:#fff;font-family:inherit;font-size:14px;font-weight:700;cursor:pointer;margin:8px 0;box-shadow:0 4px 14px rgba(59,130,246,0.4)";
  btn.onclick = () => {
    console.log("[SAT-VOICE] test clicked");
    unlockVoice();
    const voices = speechSynthesis.getVoices();
    console.log("[SAT-VOICE] available voices:", voices.length);
    voices.slice(0, 5).forEach(v => console.log(" -", v.name, v.lang));
    simpleSpeak("नमस्कार! मी SATURDAY बोलत आहे. हा माझा आवाज आहे.");
  };
  picker.parentNode.insertBefore(btn, picker.nextSibling);
  console.log("[SAT-FIX] test button added");
}

/* ---------- Voice indicator on header ---------- */
function addVoiceIndicator(){
  const header = document.querySelector("header");
  if(!header || document.getElementById("voiceInd")) return;
  const div = document.createElement("div");
  div.id = "voiceInd";
  div.style.cssText = "position:absolute;bottom:-10px;right:8px;font-size:10px;color:#4ad08a;background:#000c;padding:2px 6px;border-radius:8px;z-index:99;font-weight:700";
  div.textContent = "🔊";
  header.style.position = "relative";
  header.appendChild(div);
}

/* ---------- Init ---------- */
function init(){
  console.log("[SAT-FIX] init");
  rebind();
  addVoiceIndicator();

  // Poll for settings sheet (test button added when settings opens)
  const poll = setInterval(() => {
    addTestButton();
    if(document.getElementById("satVoiceTestBtn")) clearInterval(poll);
  }, 800);
}

if(document.readyState === "loading"){
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}

/* ---------- Global debug & manual voice ---------- */
window.VOICE_TEST = function(text){
  console.log("[SAT-VOICE] manual test");
  console.log("speechSynthesis:", typeof speechSynthesis);
  if(typeof speechSynthesis !== "undefined"){
    const v = speechSynthesis.getVoices();
    console.log("Total voices:", v.length);
    v.forEach(x => console.log("  -", x.name, "[" + x.lang + "]", x.default ? "(default)" : ""));
  }
  simpleSpeak(text || "टेस्ट. एक, दोन, तीन.");
};

window.SAT_SAY = simpleSpeak;
window.SAT_SEND = sendMessageSafe;

console.log("[SAT-FIX] v3.4 ready. Try: VOICE_TEST('नमस्कार') in console.");
})();
