/* ============================================================
   SATURDAY — Mobile Agent Module 1 (v1.0)
   Wake Word · Alarm · Notes · App Launcher · Photo Gen
   ============================================================ */
(function(){
"use strict";
if(window.__SAT_MOBILE_AGENT__) return;
window.__SAT_MOBILE_AGENT__ = true;

/* ---------- 1. ANDROID INTENT / DEEP LINK HELPERS ---------- */
function openIntent(uri){
  try{
    window.location.href = uri;
    return true;
  }catch(e){
    console.warn("[MOBILE] Intent failed:", e);
    return false;
  }
}

const APP_PACKAGES = {
  "meta ai": "com.facebook.stella",
  "meta": "com.facebook.stella",
  "whatsapp": "com.whatsapp",
  "youtube": "com.google.android.youtube",
  "instagram": "com.instagram.android",
  "camera": "com.android.camera",
  "clock": "com.google.android.deskclock",
  "alarm": "com.google.android.deskclock",
  "notes": "com.google.android.keep",
  "keep": "com.google.android.keep",
  "maps": "com.google.android.apps.maps",
  "gmail": "com.google.android.gm",
  "chrome": "com.android.chrome"
};

function launchApp(name){
  const key = String(name || "").toLowerCase().trim();
  const pkg = APP_PACKAGES[key];
  if(!pkg) return false;

  // Try Android Intent scheme first, fallback to Play Store / web
  const intentUrl = `intent://#Intent;package=${pkg};end`;
  openIntent(intentUrl);
  setTimeout(() => {
    // Fallback to web URLs if app not installed
    if(key.includes("meta")) window.open("https://www.meta.ai", "_blank");
    else if(key.includes("whatsapp")) window.open("https://web.whatsapp.com", "_blank");
  }, 1200);
  return true;
}

/* ---------- 2. NATIVE ALARM (In-App + Android Intent) ---------- */
let alarmTimer = null;
let alarmAudioCtx = null;
let alarmRinging = false;

function parseAlarmTime(text){
  // Supports: "6 वाजता", "सकाळी 6:30", "18:45", "6:30 am", "साडेसात"
  const t = String(text || "").toLowerCase();
  let hour = null, min = 0;

  // Marathi special words
  if(t.includes("साडे")) {
    const m = t.match(/साडे\s*([0-9०-९]+)/);
    if(m) { hour = parseInt(m[1].replace(/[०-९]/g, d => "०१२३४५६७८९".indexOf(d))) + 0; min = 30; }
  } else if(t.includes("पावणे")) {
    const m = t.match(/पावणे\s*([0-9०-९]+)/);
    if(m) { hour = parseInt(m[1]) - 1; min = 45; }
  } else if(t.includes("सव्वा")) {
    const m = t.match(/सव्वा\s*([0-9०-९]+)/);
    if(m) { hour = parseInt(m[1]); min = 15; }
  }

  if(hour === null){
    const m = t.match(/(\d{1,2})(?::(\d{2}))?\s*(am|pm|वाजता|वाजत|वा\.)/i);
    if(m){
      hour = parseInt(m[1]);
      min = m[2] ? parseInt(m[2]) : 0;
      if(/pm/i.test(m[3] || "") && hour < 12) hour += 12;
      if(/am/i.test(m[3] || "") && hour === 12) hour = 0;
    }
  }

  if(hour === null){
    const m2 = t.match(/(\d{1,2})[:.](\d{2})/);
    if(m2){ hour = parseInt(m2[1]); min = parseInt(m2[2]); }
  }

  if(hour === null) return null;

  // AM/PM logic for Marathi "सकाळी/दुपारी/संध्याकाळी/रात्री"
  if(/संध्याकाळी|दुपारी|pm/i.test(t) && hour < 12) hour += 12;
  if(/रात्री/i.test(t) && hour < 12 && hour >= 7) hour += 12;
  if(/सकाळी/i.test(t) && hour === 12) hour = 0;

  if(hour < 0 || hour > 23 || min < 0 || min > 59) return null;
  return { hour, min };
}

function ensureAlarmAudio(){
  if(!alarmAudioCtx){
    try{ alarmAudioCtx = new (window.AudioContext || window.webkitAudioContext)(); }catch(e){}
  }
  if(alarmAudioCtx && alarmAudioCtx.state === "suspended") alarmAudioCtx.resume().catch(()=>{});
}

function playAlarmTone(){
  ensureAlarmAudio();
  if(!alarmAudioCtx) return;
  alarmRinging = true;

  let beepCount = 0;
  const beep = () => {
    if(!alarmRinging) return;
    try{
      const osc = alarmAudioCtx.createOscillator();
      const gain = alarmAudioCtx.createGain();
      osc.type = "sine";
      osc.frequency.value = beepCount % 2 === 0 ? 880 : 1100;
      gain.gain.value = 0.25;
      osc.connect(gain);
      gain.connect(alarmAudioCtx.destination);
      osc.start();
      osc.stop(alarmAudioCtx.currentTime + 0.25);
    }catch(e){}
    beepCount++;
    if(beepCount % 6 === 0 && navigator.vibrate){
      try{ navigator.vibrate([200, 100, 200]); }catch(e){}
    }
    if(alarmRinging) setTimeout(beep, 350);
  };
  beep();
}

function scheduleAlarm(hour, min, label){
  if(alarmTimer) clearTimeout(alarmTimer);

  const now = new Date();
  const target = new Date();
  target.setHours(hour, min, 0, 0);
  if(target <= now) target.setDate(target.getDate() + 1);

  const diff = target - now;
  console.log(`[ALARM] Set for ${target.toLocaleTimeString("mr-IN")} (${Math.round(diff/1000)}s)`);

  alarmTimer = setTimeout(() => {
    playAlarmTone();
    const msg = `⏰ अलार्म वेळ झाली! ${label || target.toLocaleTimeString("mr-IN")}`;
    if(window.addMsg) window.addMsg("a", msg);
    if(window.SAT_SPEAK) window.SAT_SPEAK(msg);
    if("Notification" in window && Notification.permission === "granted"){
      new Notification("⏰ SATURDAY Alarm", { body: label || target.toLocaleTimeString("mr-IN") });
    }
  }, diff);

  return target;
}

function openSystemAlarm(hour, min){
  // Android native alarm app with pre-filled time
  const hh = String(hour).padStart(2, "0");
  const mm = String(min).padStart(2, "0");
  const intentUrl = `intent://setAlarm?hour=${hour}&minutes=${min}#Intent;scheme=android;package=com.google.android.deskclock;end`;
  openIntent(intentUrl);
}

/* ---------- 3. NOTES ENGINE ---------- */
const NOTES_KEY = "sat_notes";
function getNotes(){
  try{ return JSON.parse(localStorage.getItem(NOTES_KEY) || "[]"); }catch(e){ return []; }
}
function saveNote(text){
  const notes = getNotes();
  const note = { id: Date.now(), text, date: new Date().toISOString() };
  notes.unshift(note);
  localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
  return note;
}
async function shareToNativeNotes(text){
  if(navigator.share){
    try{
      await navigator.share({ title: "SATURDAY Note", text });
      return true;
    }catch(e){ return false; }
  }
  return false;
}

/* ---------- 4. PHOTO GENERATOR ---------- */
async function generatePhoto(prompt){
  const seed = Math.floor(Math.random() * 99999);
  const url = `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=1024&height=1024&nologo=true&seed=${seed}`;
  if(window.addMsg){
    const div = window.addMsg("a", `🎨 फोटो तयार करत आहे: "${prompt}"...`);
    const img = document.createElement("img");
    img.src = url;
    img.style.cssText = "width:100%;border-radius:12px;margin-top:8px;display:block";
    img.alt = prompt;
    div.appendChild(img);
  }
  if(window.SAT_SPEAK) window.SAT_SPEAK("फोटो तयार झाला आहे.");
}

/* ---------- 5. COMMAND PARSER ---------- */
async function handleMobileCommand(text){
  const t = String(text || "").toLowerCase();

  // Alarm commands
  if(/(अलार्म|alarm|उठव|जाग)/i.test(t)){
    const parsed = parseAlarmTime(t);
    if(parsed){
      const label = text.replace(/satrday|saturday|अलार्म|alarm|लाव|सेट|कर/gi, "").trim();
      scheduleAlarm(parsed.hour, parsed.min, label);
      const hh = String(parsed.hour).padStart(2, "0");
      const mm = String(parsed.min).padStart(2, "0");
      return {
        ok: true,
        reply: `⏰ अलार्म ${hh}:${mm} वाजता सेट केला आहे. बरोबर वेळी मी वाजवेन.`,
        action: () => {}
      };
    } else {
      return {
        ok: true,
        reply: "किती वाजता अलार्म लावायचा? उदा. 'सकाळी ६ वाजता अलार्म लाव'",
        action: () => {}
      };
    }
  }

  // Notes commands
  if(/(नोट|note|लिहून ठेव|लक्षात ठेव)/i.test(t)){
    const content = text.replace(/satrday|saturday|नोट|note|लिहून ठेव|लक्षात ठेव|कर|मध्ये|सेव्ह/gi, "").trim();
    if(content.length < 2){
      return { ok: true, reply: "काय लिहून ठेवायचं? उदा. 'नोट लिहून ठेव: उद्या १० वाजता मीटिंग'", action: () => {} };
    }
    const note = saveNote(content);
    const shared = await shareToNativeNotes(content);
    return {
      ok: true,
      reply: shared
        ? `📝 नोट सेव्ह केली आणि तुमच्या मोबाईल नोट्स ॲपमध्ये शेअर करण्यासाठी पाठवली आहे.`
        : `📝 नोट सेव्ह केली: "${content}"`,
      action: () => {}
    };
  }

  // App launch commands
  const appMatch = t.match(/(?:open|उघड|चालू कर)\s*(meta ai|meta|whatsapp|youtube|instagram|camera|clock|notes|keep|maps|gmail|chrome)/i);
  if(appMatch){
    const app = appMatch[1];
    launchApp(app);
    return { ok: true, reply: `📱 ${app} ॲप उघडत आहे...`, action: () => {} };
  }

  // Photo gen commands
  const photoMatch = text.match(/(?:फोटो|photo|image|चित्र)\s*(?:बनव|generate|काढ|तयार)\s*(?:कर|दे)?[: ]*(.+)/i);
  if(photoMatch){
    const prompt = photoMatch[1].trim();
    generatePhoto(prompt);
    return { ok: true, reply: `🎨 "${prompt}" साठी फोटो जनरेट करत आहे...`, action: () => {} };
  }

  return { ok: false };
}

/* ---------- 6. WAKE WORD ("Hey Saturday") ---------- */
let wakeActive = false;
let wakeRecog = null;

function startWakeListener(){
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if(!SR){
    alert("या ब्राउझरमध्ये व्हॉइस रेकग्निशन उपलब्ध नाही.");
    return false;
  }

  wakeRecog = new SR();
  wakeRecog.lang = "mr-IN";
  wakeRecog.continuous = true;
  wakeRecog.interimResults = true;

  wakeRecog.onresult = async e => {
    const last = e.results[e.results.length - 1];
    const transcript = (last[0].transcript || "").toLowerCase().trim();

    if(/(hey\s*saturday|सॅटरडे|सॅटर्डे|saturday)/i.test(transcript)){
      // Extract command after wake word
      const cmd = transcript.replace(/.*?(hey\s*saturday|सॅटरडे|सॅटर्डे|saturday)/i, "").trim();

      if(window.SAT_SPEAK){
        window.SAT_SPEAK(cmd ? "हो बॉस, सांगा." : "हो बॉस, ऐकतोय.");
      }

      if(cmd.length > 2){
        const res = await handleMobileCommand(cmd);
        if(res.ok){
          if(window.addMsg) window.addMsg("u", cmd);
          if(window.addMsg) window.addMsg("a", res.reply);
          if(window.SAT_SPEAK) window.SAT_SPEAK(res.reply);
        } else {
          // Forward to Gemini chat
          if(window.go) window.go("chat");
          const ta = document.getElementById("in");
          if(ta){
            ta.value = cmd;
            if(window.sendMessage) window.sendMessage();
          }
        }
      }
    }
  };

  wakeRecog.onerror = e => {
    if(e.error === "not-allowed") {
      wakeActive = false;
      alert("मायक्रोफोन परवानगी द्या.");
    }
  };

  wakeRecog.onend = () => {
    if(wakeActive){
      try{ wakeRecog.start(); }catch(e){}
    }
  };

  try{
    wakeRecog.start();
    wakeActive = true;
    return true;
  }catch(e){
    return false;
  }
}

function stopWakeListener(){
  wakeActive = false;
  try{ if(wakeRecog) wakeRecog.stop(); }catch(e){}
}

function toggleWake(){
  if(wakeActive) stopWakeListener();
  else startWakeListener();
  updateWakeButton();
}

function updateWakeButton(){
  const btn = document.getElementById("wakeBtn");
  if(btn) btn.classList.toggle("on", wakeActive);
}

/* ---------- 7. INJECT WAKE BUTTON + NOTES MODAL ---------- */
function injectWakeButton(){
  if(document.getElementById("wakeBtn")) return;
  const header = document.querySelector("header");
  if(!header) return;

  const btn = document.createElement("button");
  btn.id = "wakeBtn";
  btn.className = "ib";
  btn.type = "button";
  btn.title = "Hey Saturday (Wake Mode)";
  btn.innerHTML = `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 1v6m0 10v6m11-11h-6M7 12H1m17.07-7.07l-4.24 4.24M10.17 13.83l-4.24 4.24m12.14 0l-4.24-4.24M10.17 10.17L5.93 5.93"/></svg>`;
  btn.onclick = toggleWake;
  header.insertBefore(btn, header.querySelector("#wb"));
}

/* ---------- 8. HOOK INTO CHAT (intercept mobile commands before Gemini) ---------- */
function hookSendMessage(){
  if(!window.sendMessage) return;
  const originalSend = window.sendMessage;

  window.sendMessage = async function(){
    const ta = document.getElementById("in");
    if(!ta) return originalSend();
    const text = ta.value.trim();

    const res = await handleMobileCommand(text);
    if(res.ok){
      ta.value = "";
      if(window.addMsg) window.addMsg("u", text);
      if(window.addMsg) window.addMsg("a", res.reply);
      if(window.SAT_SPEAK) window.SAT_SPEAK(res.reply);
      return;
    }
    return originalSend();
  };
}

/* ---------- 9. BOOT ---------- */
function boot(){
  injectWakeButton();
  setTimeout(hookSendMessage, 800);
  console.log("[MOBILE-AGENT v1.0] Wake Word + Alarm + Notes + Apps + PhotoGen ready");
}

if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
else boot();

/* Expose API for future native bridge */
window.SAT_MOBILE = {
  openApp: launchApp,
  setAlarm: scheduleAlarm,
  openSystemAlarm: openSystemAlarm,
  saveNote: saveNote,
  shareNote: shareToNativeNotes,
  generatePhoto: generatePhoto,
  toggleWake: toggleWake,
  isWakeActive: () => wakeActive,
  handleCommand: handleMobileCommand
};
})();
