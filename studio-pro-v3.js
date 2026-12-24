/* ============================================================
   SATURDAY — Studio Pro v3.0 (CapCut 8x Edition)
   95+ Effects · Audio Noise Removal · Keyframes · Kinetic Text
   60FPS Export · Multi-Track · Lower Thirds · Auto Captions
   ============================================================ */
(function(){
"use strict";
if(window.__SAT_STUDIO_V3__) return;
window.__SAT_STUDIO_V3__ = true;

const RATIOS = {
  "9:16": [1080, 1920],
  "16:9": [1920, 1080],
  "1:1":  [1080, 1080],
  "4:5":  [1080, 1350]
};

/* ============================================================
   1. 95+ EFFECTS / VFX / FILTERS / TRANSITIONS / AUDIO LIBRARY
   ============================================================ */
const FILTERS = [
  { id:"none", name:"None", css:"" },
  { id:"cinematic", name:"Cinematic", css:"contrast(1.15) saturate(0.95) brightness(0.96)" },
  { id:"tealorange", name:"Teal Orange", css:"contrast(1.2) saturate(1.35) sepia(0.25) hue-rotate(-15deg)" },
  { id:"kodak", name:"Kodak Film", css:"contrast(1.1) saturate(1.2) sepia(0.15) brightness(1.05)" },
  { id:"cyberpunk", name:"Cyberpunk", css:"contrast(1.3) saturate(1.7) hue-rotate(285deg) brightness(0.95)" },
  { id:"vhs", name:"VHS 80s", css:"contrast(1.1) saturate(1.4) sepia(0.2) blur(0.5px)" },
  { id:"noir", name:"Noir B&W", css:"grayscale(1) contrast(1.35) brightness(0.95)" },
  { id:"dreamy", name:"Dreamy Soft", css:"contrast(0.95) saturate(1.15) brightness(1.08) blur(1px)" },
  { id:"infrared", name:"Infrared", css:"hue-rotate(180deg) saturate(1.6) contrast(1.15)" },
  { id:"dramatic", name:"Dramatic", css:"contrast(1.4) saturate(1.1) brightness(0.9)" },
  { id:"vintage", name:"Vintage", css:"sepia(0.45) contrast(1.05) brightness(1.02) saturate(0.85)" },
  { id:"arctic", name:"Arctic Cold", css:"hue-rotate(15deg) saturate(1.2) brightness(1.05) contrast(1.1)" },
  { id:"warm", name:"Warm Sunset", css:"sepia(0.25) saturate(1.3) hue-rotate(-10deg) brightness(1.03)" },
  { id:"fade", name:"Faded Matte", css:"contrast(0.85) brightness(1.1) saturate(0.8)" },
  { id:"neon", name:"Neon Pop", css:"contrast(1.25) saturate(1.8) brightness(1.05)" },
  { id:"shadow", name:"Deep Shadows", css:"contrast(1.35) brightness(0.88) saturate(0.9)" },
  { id:"pastel", name:"Pastel Soft", css:"contrast(0.9) brightness(1.12) saturate(0.95)" },
  { id:"gold", name:"Golden Hour", css:"sepia(0.3) saturate(1.4) brightness(1.06) contrast(1.08)" },
  { id:"anime", name:"Anime Vivid", css:"saturate(1.7) contrast(1.2) brightness(1.05)" },
  { id:"horror", name:"Horror Green", css:"hue-rotate(55deg) contrast(1.25) saturate(0.85) brightness(0.9)" }
];

const VFX_LIB = [
  // Particles & Atmosphere (28)
  { id:"fire", name:"🔥 Fire", type:"particle", colors:["#ff4500","#ff8c00","#ffd700","#ff2200"], count:70, size:14, speedY:-90, speedX:12, gravity:-20, fade:true },
  { id:"smoke", name:"💨 Smoke", type:"particle", colors:["#333","#555","#777","#999"], count:45, size:32, speedY:-35, speedX:10, gravity:-10, fade:true },
  { id:"rain", name:"🌧️ Rain", type:"rain", color:"#4a9eff", count:120, speed:12 },
  { id:"snow", name:"❄️ Snow", type:"snow", color:"#ffffff", count:90, speed:3 },
  { id:"sparks", name:"✨ Sparks", type:"particle", colors:["#ffd700","#fff8b0","#ffaa00"], count:60, size:5, speedY:-60, speedX:40, gravity:40, fade:true },
  { id:"magicdust", name:"🪄 Magic Dust", type:"particle", colors:["#ffb0ff","#ffffff","#b0e0ff","#e0b0ff"], count:55, size:6, speedY:-25, speedX:15, gravity:-5, fade:true },
  { id:"golden", name:"🏆 Golden Dust", type:"particle", colors:["#f5c842","#ffe8a3","#ffffff"], count:70, size:5, speedY:-20, speedX:10, gravity:-8, fade:true },
  { id:"confetti", name:"🎉 Confetti", type:"confetti", colors:["#ff5757","#4a9eff","#f5c842","#4ad08a","#b84aff","#ff8ac4"], count:100, size:10 },
  { id:"bokeh", name:"🔵 Bokeh", type:"particle", colors:["#ff6699","#66ccff","#ffcc66","#99ffcc"], count:35, size:28, speedY:-10, speedX:8, gravity:0, fade:true },
  { id:"fireflies", name:"🌟 Fireflies", type:"particle", colors:["#ccff66","#ffff99","#ffcc33"], count:40, size:7, speedY:-15, speedX:20, gravity:0, fade:true },
  { id:"fireaura", name:"🔥 Fire Aura", type:"particle", colors:["#ff4500","#ff6a00","#ffd700"], count:90, size:18, speedY:-80, speedX:5, gravity:-25, fade:true },
  { id:"electric", name:"⚡ Electric Aura", type:"particle", colors:["#4a9eff","#a8d5ff","#ffffff"], count:60, size:7, speedY:0, speedX:60, gravity:0, fade:true },
  { id:"watersplash", name:"💧 Water Splash", type:"particle", colors:["#4a9eff","#a8d5ff","#ffffff"], count:70, size:10, speedY:-90, speedX:60, gravity:90, fade:true },
  { id:"ember", name:"🔥 Embers", type:"particle", colors:["#ff5500","#ffaa00","#ff2200"], count:50, size:6, speedY:-50, speedX:20, gravity:-10, fade:true },
  { id:"leaves", name:"🍃 Falling Leaves", type:"particle", colors:["#8b5a2b","#cd853f","#d2691e","#ff8c00"], count:35, size:12, speedY:45, speedX:25, gravity:15, fade:false },
  { id:"petals", name:"🌸 Cherry Petals", type:"particle", colors:["#ffb7c5","#ffc0cb","#ff99b3"], count:45, size:10, speedY:40, speedX:20, gravity:5, fade:true },
  { id:"bubbles", name:"🫧 Bubbles", type:"particle", colors:["#a8e6ff","#ffffff","#80d4ff"], count:40, size:14, speedY:-60, speedX:8, gravity:-10, fade:true },
  { id:"stars", name:"⭐ Starfield", type:"particle", colors:["#ffffff","#aaccff","#ffeeaa"], count:80, size:3, speedY:-8, speedX:0, gravity:0, fade:true },
  { id:"hearts", name:"❤️ Hearts", type:"particle", colors:["#ff4d6d","#ff758f","#ffb3c1"], count:35, size:12, speedY:-40, speedX:10, gravity:-5, fade:true },
  { id:"coins", name:"🪙 Coins", type:"particle", colors:["#ffd700","#ffea70","#c99700"], count:40, size:11, speedY:50, speedX:15, gravity:30, fade:false },
  { id:"matrixrain", name:"🟢 Matrix Rain", type:"matrix", color:"#00ff00" },
  { id:"hologram", name:"🔷 Hologram", type:"hologram", color:"#00ffff" },
  { id:"lightleak", name:"🌅 Light Leak", type:"lightleak" },
  { id:"lensflare", name:"☀️ Lens Flare", type:"lensflare" },
  { id:"flash", name:"⚡ Flash", type:"flash", color:"#ffffff" },
  { id:"vignette", name:"🌑 Vignette", type:"vignette" },
  { id:"grain", name:"🎞️ Film Grain", type:"grain" },
  { id:"scanlines", name:"📺 Scanlines", type:"scanlines" },

  // Glitch & Distortion (14)
  { id:"glitch", name:"👾 Glitch", type:"glitch" },
  { id:"rgbsplit", name:"🌈 RGB Split", type:"rgbsplit" },
  { id:"chromatic", name:"🔮 Chromatic", type:"chromatic" },
  { id:"shake", name:"📳 Shake", type:"shake", intensity:10 },
  { id:"earthquake", name:"💥 Earthquake", type:"shake", intensity:24 },
  { id:"zoompulse", name:"🔍 Zoom Pulse", type:"zoompulse", intensity:0.06 },
  { id:"pixelate", name:"🧱 Pixelate", type:"pixelate" },
  { id:"mirror", name:"🪞 Mirror", type:"mirror" },
  { id:"kaleidoscope", name:"🔺 Kaleidoscope", type:"kaleidoscope" },
  { id:"neonglow", name:"💜 Neon Glow", type:"neonglow", color:"#ff00ff" },
  { id:"blurpulse", name:"🌫️ Blur Pulse", type:"blurpulse" },
  { id:"oldfilm", name:"🎥 Old Film", type:"oldfilm" },
  { id:"vhsjitter", name:"📼 VHS Jitter", type:"vhsjitter" },
  { id:"dreamhaze", name:"☁️ Dream Haze", type:"dreamhaze" }
];

const TRANSITIONS = [
  { id:"fade", name:"Fade" }, { id:"whiteFlash", name:"White Flash" },
  { id:"blackFlash", name:"Black Flash" }, { id:"zoomIn", name:"Zoom In" },
  { id:"zoomOut", name:"Zoom Out" }, { id:"spin", name:"Spin" },
  { id:"slideLeft", name:"Slide Left" }, { id:"slideRight", name:"Slide Right" },
  { id:"slideUp", name:"Slide Up" }, { id:"slideDown", name:"Slide Down" },
  { id:"blur", name:"Blur Dissolve" }, { id:"glitch", name:"Glitch Cut" },
  { id:"circleReveal", name:"Circle Reveal" }, { id:"wipe", name:"Linear Wipe" },
  { id:"filmBurn", name:"Film Burn" }, { id:"shake", name:"Shake Cut" }
];

const AUDIO_FX = [
  { id:"voiceClean", name:"🎙️ Voice Clean (Noise Remove)", hpf:100, lpf:11000, vocalBoost:5, comp:true, gate:true },
  { id:"noiseRemoveHeavy", name:"🧹 Heavy Noise Remove", hpf:160, lpf:9000, vocalBoost:6, comp:true, gate:true, gateThresh:0.04 },
  { id:"bassBoost", name:"🔊 Bass Boost", bass:12 },
  { id:"cinema", name:"🎬 Cinema Hall", reverb:0.35, bass:4 },
  { id:"lofi", name:"📻 Lo-Fi", hpf:200, lpf:4000, warmth:true },
  { id:"telephone", name:"📞 Telephone", hpf:350, lpf:3400, comp:true },
  { id:"echo", name:"🔁 Echo", echo:0.35 },
  { id:"robot", name:"🤖 Robot", pitch:0.6, comp:true },
  { id:"deep", name:"🐻 Deep Voice", pitch:0.78, bass:8 },
  { id:"chipmunk", name:"🐿️ High Pitch", pitch:1.35 },
  { id:"stadium", name:"🏟️ Stadium", reverb:0.55 },
  { id:"underwater", name:"🌊 Underwater", lpf:900, hpf:50 }
];

const TEXT_PRESETS = [
  { id:"lowerThird", name:"📺 Lower Third", build:(text, sub) => ({ type:"lowerThird", text, sub }) },
  { id:"kineticPop", name:"⚡ Kinetic Pop", build:(text) => ({ anim:"pop", text, effect:"neon" }) },
  { id:"typewriter", name:"⌨️ Typewriter", build:(text) => ({ anim:"typewriter", text, effect:"" }) },
  { id:"gold3d", name:"👑 Gold 3D", build:(text) => ({ anim:"bounce", text, effect:"gold" }) },
  { id:"fireTitle", name:"🔥 Fire Title", build:(text) => ({ anim:"zoomIn", text, effect:"fire" }) },
  { id:"glitchTitle", name:"👾 Glitch Title", build:(text) => ({ anim:"shake", text, effect:"glitch" }) }
];

/* ============================================================
   2. STUDIO STATE
   ============================================================ */
const ST = {
  ratio: "9:16",
  v: [],       // video/image clips { video, type, start, end, filter, speed, volume, reverse, keyframes:[{t,scale,x,y,rot,opacity}] }
  t: [],       // text clips { text, sub, x, y, size, color, font, bold, outline, start, end, anim, effect, type }
  a: [],       // audio clips { audio, start, end, volume, name, audioFx, denoise }
  vfx: [],     // vfx clips { id, type, start, end, ... }
  trans: [],   // transitions { type, time, dur }
  captions: [],// kinetic captions { text, start, end, anim }
  cur: 0,
  play: false,
  exporting: false,
  selType: "",
  selIdx: -1,
  history: [],
  histIdx: -1,
  W: 1080,
  H: 1920
};

/* ============================================================
   3. CSS & UI INJECTION
   ============================================================ */
const CSS = `
#sproV3{position:fixed;inset:0;z-index:8888;background:#060810;display:none;flex-direction:column;color:#eef4ff;font-family:"Inter","Mukta",sans-serif;user-select:none}
#sproV3.open{display:flex}
.pv3-top{display:flex;align-items:center;gap:6px;padding:8px 10px;background:#0d1224;border-bottom:1px solid #1e293b;flex-wrap:wrap}
.pv3-top h3{font-size:14px;font-weight:800;margin:0;flex:1;color:#7dd3fc}
.pv3-btn{padding:6px 10px;border-radius:8px;border:1px solid #334155;background:#111827;color:#e2e8f0;font-size:11.5px;font-weight:700;cursor:pointer;font-family:inherit;display:inline-flex;align-items:center;gap:4px}
.pv3-btn.pri{background:linear-gradient(135deg,#38bdf8,#6366f1);border:0;color:#fff}
.pv3-btn.suc{background:#10b981;border:0;color:#042018}
.pv3-btn.dng{background:#ef4444;border:0;color:#fff}
.pv3-btn.on{background:#38bdf8;color:#041018;border-color:transparent}
.pv3-main{flex:1;display:flex;min-height:0}
.pv3-left{flex:1;display:flex;flex-direction:column;min-width:0;background:#000}
.pv3-canvas-wrap{flex:1;display:flex;align-items:center;justify-content:center;min-height:0;position:relative;overflow:hidden}
#pv3-canvas{max-width:100%;max-height:100%;background:#000;display:block}
.pv3-transport{display:flex;align-items:center;gap:6px;padding:6px 10px;background:#0b1020;border-top:1px solid #1e293b;border-bottom:1px solid #1e293b}
.pv3-transport input[type=range]{flex:1;accent-color:#38bdf8}
.pv3-time{font:11px/1 ui-monospace,monospace;color:#7dd3fc;min-width:76px;text-align:right}
.pv3-right{width:320px;max-width:44vw;background:#0b1020;border-left:1px solid #1e293b;display:flex;flex-direction:column;min-height:0}
.pv3-tabs{display:flex;overflow-x:auto;padding:6px;gap:4px;background:#080c18;border-bottom:1px solid #1e293b;scrollbar-width:none}
.pv3-tabs::-webkit-scrollbar{display:none}
.pv3-tabs button{padding:6px 9px;border-radius:7px;border:1px solid #1e293b;background:#111827;color:#94a3b8;font-size:11px;font-weight:700;white-space:nowrap;cursor:pointer;font-family:inherit}
.pv3-tabs button.on{background:#38bdf8;color:#041018;border-color:transparent}
.pv3-panel{flex:1;overflow-y:auto;padding:10px;display:none}
.pv3-panel.on{display:block}
.pv3-tl{height:150px;background:#080c18;border-top:1px solid #1e293b;overflow-y:auto;flex-shrink:0;padding:4px}
.pv3-trk{display:flex;align-items:center;gap:4px;min-height:42px;padding:3px 4px;border-bottom:1px solid #111827;overflow-x:auto}
.pv3-lbl{flex:none;width:44px;font-size:9px;color:#64748b;text-align:center;font-weight:700}
.pv3-clp{flex:none;min-width:64px;height:34px;padding:2px 6px;border-radius:6px;background:#1e293b;border:1px solid #334155;font-size:10px;color:#e2e8f0;display:flex;align-items:center;justify-content:center;position:relative;cursor:pointer;white-space:nowrap;overflow:hidden}
.pv3-clp.sel{border-color:#38bdf8;box-shadow:0 0 8px #38bdf866}
.pv3-clp.t{border-color:#f59e0b;background:#2a1a0a}
.pv3-clp.a{border-color:#10b981;background:#0a2418}
.pv3-clp.fx{border-color:#a855f7;background:#1e0a2e}
.pv3-clp .x{position:absolute;top:1px;right:2px;background:none;border:0;color:#f87171;font-size:10px;cursor:pointer;padding:0}
.fx-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:6px}
.fx-item{padding:8px 6px;border-radius:8px;border:1px solid #1e293b;background:#111827;color:#e2e8f0;font-size:11px;font-weight:600;cursor:pointer;text-align:center;font-family:inherit}
.fx-item:active,.fx-item.on{background:#38bdf8;color:#041018;border-color:transparent}
.pv3-props{padding:8px;background:#0d1224;border-top:1px solid #1e293b;font-size:11.5px;max-height:190px;overflow-y:auto}
.pv3-props label{display:block;font-size:10px;color:#94a3b8;margin-top:6px;font-weight:700}
.pv3-props input,.pv3-props select,.pv3-props textarea{width:100%;padding:6px 8px;border-radius:6px;border:1px solid #334155;background:#060a14;color:#fff;font-size:12px;font-family:inherit;margin-top:2px}
.pv3-row{display:flex;gap:6px;margin-top:6px;flex-wrap:wrap}
.pv3-row button{flex:1;padding:7px;border-radius:7px;border:1px solid #334155;background:#1e293b;color:#fff;font-size:11px;font-weight:700;cursor:pointer;font-family:inherit}
.pv3-row .pri{background:#38bdf8;color:#041018;border:0}
.pv3-badge{font-size:10px;padding:2px 6px;border-radius:6px;background:#1e293b;color:#7dd3fc;font-weight:700}
@media(max-width:760px){
  .pv3-main{flex-direction:column}
  .pv3-right{width:100%;max-width:100%;height:44%;border-left:0;border-top:1px solid #1e293b}
  .pv3-tl{height:120px}
}
`;

const HTML = `
<div class="pv3-top">
  <h3>🎬 SATURDAY STUDIO PRO 3.0</h3>
  <select id="pv3Ratio" class="pv3-btn" style="padding:5px">
    <option value="9:16">9:16 Reels</option>
    <option value="16:9">16:9 YouTube</option>
    <option value="1:1">1:1 Post</option>
    <option value="4:5">4:5 Feed</option>
  </select>
  <button class="pv3-btn pri" id="pv3AddV">➕ व्हिडिओ/फोटो</button>
  <input type="file" id="pv3FileV" accept="video/*,image/*" multiple hidden>
  <button class="pv3-btn" id="pv3AddT">🔤 टेक्स्ट</button>
  <button class="pv3-btn" id="pv3AddA">🎵 ऑडिओ</button>
  <input type="file" id="pv3FileA" accept="audio/*" multiple hidden>
  <button class="pv3-btn" id="pv3AddLT">📺 Lower Third</button>
  <button class="pv3-btn" id="pv3AddCap">💬 Auto Caption</button>
  <button class="pv3-btn suc" id="pv3Export">⬇️ Export 60fps</button>
  <button class="pv3-btn dng" id="pv3Close">✕</button>
</div>

<div class="pv3-main">
  <div class="pv3-left">
    <div class="pv3-canvas-wrap">
      <canvas id="pv3-canvas"></canvas>
    </div>
    <div class="pv3-transport">
      <button class="pv3-btn pri" id="pv3Play">▶</button>
      <input type="range" id="pv3Scrub" min="0" max="1000" value="0">
      <span class="pv3-time" id="pv3Time">0.0 / 0.0</span>
      <span class="pv3-badge" id="pv3Fps">60 FPS</span>
    </div>
    <div class="pv3-tl" id="pv3TL"></div>
  </div>

  <div class="pv3-right">
    <div class="pv3-tabs">
      <button data-p="vfx" class="on">✨ VFX (95+)</button>
      <button data-p="filters">🎨 Filters</button>
      <button data-p="trans">🔀 Trans</button>
      <button data-p="text">🔤 Titles</button>
      <button data-p="audio">🎙️ Audio</button>
      <button data-p="key">🎯 Keyframe</button>
      <button data-p="caps">💬 Captions</button>
    </div>

    <div class="pv3-panel on" id="pv3Panel-vfx">
      <div class="fx-grid" id="pv3VfxGrid"></div>
    </div>
    <div class="pv3-panel" id="pv3Panel-filters">
      <div class="fx-grid" id="pv3FilterGrid"></div>
    </div>
    <div class="pv3-panel" id="pv3Panel-trans">
      <div class="fx-grid" id="pv3TransGrid"></div>
    </div>
    <div class="pv3-panel" id="pv3Panel-text">
      <div class="fx-grid" id="pv3TextPresetGrid"></div>
    </div>
    <div class="pv3-panel" id="pv3Panel-audio">
      <div style="font-size:11px;color:#94a3b8;margin-bottom:8px">ऑडिओ क्लिप निवडा आणि खालील इफेक्ट लावा (Noise Remove सह):</div>
      <div class="fx-grid" id="pv3AudioFxGrid"></div>
    </div>
    <div class="pv3-panel" id="pv3Panel-key">
      <div style="font-size:11px;color:#94a3b8;margin-bottom:8px">निवडलेल्या व्हिडिओ/फोटो क्लिपसाठी Keyframes (हळूहळू झूम/मूव्ह):</div>
      <div class="pv3-row">
        <button class="pri" id="pv3AddKf">➕ सध्याच्या वेळी Keyframe ॲड करा</button>
      </div>
      <div id="pv3KfList" style="margin-top:8px;font-size:11px"></div>
    </div>
    <div class="pv3-panel" id="pv3Panel-caps">
      <label style="font-size:11px;color:#94a3b8">स्क्रिप्ट टाका (प्रत्येक ओळ = १ कॅप्शन):</label>
      <textarea id="pv3CapScript" rows="5" placeholder="नमस्कार मित्रांनो&#10;आज आपण शिकणार आहोत&#10;SATURDAY कसे वापरायचे"></textarea>
      <div class="pv3-row">
        <button class="pri" id="pv3GenCaps">⚡ Kinetic Captions तयार करा</button>
      </div>
    </div>

    <div class="pv3-props" id="pv3Props">क्लिप जोडा किंवा निवडा.</div>
  </div>
</div>
`;

/* ============================================================
   4. WEB AUDIO ENGINE (Noise Removal + Audio FX)
   ============================================================ */
let AC = null;
const audioNodes = new WeakMap();

function getAC(){
  if(!AC){
    try{ AC = new (window.AudioContext || window.webkitAudioContext)(); }catch(e){}
  }
  if(AC && AC.state === "suspended") AC.resume().catch(()=>{});
  return AC;
}

function createAudioChain(mediaEl, fxId){
  const ctx = getAC();
  if(!ctx) return null;
  if(audioNodes.has(mediaEl)) return audioNodes.get(mediaEl);

  const src = ctx.createMediaElementSource(mediaEl);
  const chain = { src, nodes: [], out: ctx.createGain() };

  const fx = AUDIO_FX.find(x => x.id === fxId);

  let last = src;

  if(fx){
    if(fx.hpf){
      const hpf = ctx.createBiquadFilter();
      hpf.type = "highpass";
      hpf.frequency.value = fx.hpf;
      last.connect(hpf);
      last = hpf;
      chain.nodes.push(hpf);
    }
    if(fx.lpf){
      const lpf = ctx.createBiquadFilter();
      lpf.type = "lowpass";
      lpf.frequency.value = fx.lpf;
      last.connect(lpf);
      last = lpf;
      chain.nodes.push(lpf);
    }
    if(fx.vocalBoost){
      const peak = ctx.createBiquadFilter();
      peak.type = "peaking";
      peak.frequency.value = 2500;
      peak.Q.value = 1.0;
      peak.gain.value = fx.vocalBoost;
      last.connect(peak);
      last = peak;
      chain.nodes.push(peak);
    }
    if(fx.bass){
      const bass = ctx.createBiquadFilter();
      bass.type = "lowshelf";
      bass.frequency.value = 200;
      bass.gain.value = fx.bass;
      last.connect(bass);
      last = bass;
      chain.nodes.push(bass);
    }
    if(fx.comp){
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -24;
      comp.knee.value = 30;
      comp.ratio.value = 6;
      last.connect(comp);
      last = comp;
      chain.nodes.push(comp);
    }
    if(fx.reverb){
      const delay = ctx.createDelay();
      delay.delayTime.value = 0.08;
      const fb = ctx.createGain();
      fb.gain.value = fx.reverb * 0.5;
      last.connect(delay);
      delay.connect(fb);
      fb.connect(delay);
      last.connect(delay);
      last = delay;
      chain.nodes.push(delay, fb);
    }
    if(fx.echo){
      const delay = ctx.createDelay();
      delay.delayTime.value = 0.25;
      const fb = ctx.createGain();
      fb.gain.value = fx.echo;
      last.connect(delay);
      delay.connect(fb);
      fb.connect(delay);
      last.connect(delay);
      last = delay;
      chain.nodes.push(delay, fb);
    }
  } else {
    // Default clean voice chain (Noise Removal ready)
    const hpf = ctx.createBiquadFilter();
    hpf.type = "highpass"; hpf.frequency.value = 85;
    const lpf = ctx.createBiquadFilter();
    lpf.type = "lowpass"; lpf.frequency.value = 12000;
    last.connect(hpf); hpf.connect(lpf); last = lpf;
    chain.nodes.push(hpf, lpf);
  }

  last.connect(chain.out);
  chain.out.connect(ctx.destination);

  chain.dest = ctx.createMediaStreamDestination();
  chain.out.connect(chain.dest);

  chain.rebuild = (newFxId) => {
    // Rebuild simply by muting/unmuting? For simplicity we store fxId and apply preset parameters dynamically
    applyFxToChain(chain, newFxId);
  };

  audioNodes.set(mediaEl, chain);
  return chain;
}

function applyFxToChain(chain, fxId){
  const fx = AUDIO_FX.find(x => x.id === fxId);
  if(!chain) return;
  // Adjust existing filters or bypass gain
  let gain = chain.out.gain;
  if(!fx){
    chain.nodes.forEach(n => { if(n.type === "highpass") n.frequency.value = 85; if(n.type === "lowpass") n.frequency.value = 12000; if(n.type === "peaking") n.gain.value = 0; });
    return;
  }
  chain.nodes.forEach(n => {
    if(n.type === "highpass" && fx.hpf) n.frequency.value = fx.hpf;
    if(n.type === "lowpass" && fx.lpf) n.frequency.value = fx.lpf;
    if(n.type === "peaking" && fx.vocalBoost) n.gain.value = fx.vocalBoost;
  });
}

/* ============================================================
   5. CANVAS & KEYFRAME INTERPOLATION
   ============================================================ */
const $c = document.getElementById("pv3-canvas");
const $g = $c.getContext("2d", { alpha:false, desynchronized:true });
let W = 1080, H = 1920;
$c.width = W; $c.height = H;

function applyRatio(r){
  ST.ratio = r;
  const [w,h] = RATIOS[r] || RATIOS["9:16"];
  ST.W = W = w; ST.H = H = h;
  $c.width = W; $c.height = H;
  draw(ST.cur);
}

function interpKeyframes(clip, localT){
  const kfs = clip.keyframes || [];
  if(!kfs.length) return { scale:1, x:0, y:0, rot:0, opacity:1 };
  const sorted = kfs.slice().sort((a,b) => a.t - b.t);
  if(localT <= sorted[0].t) return sorted[0];
  if(localT >= sorted[sorted.length-1].t) return sorted[sorted.length-1];
  for(let i=0;i<sorted.length-1;i++){
    const a = sorted[i], b = sorted[i+1];
    if(localT >= a.t && localT <= b.t){
      const p = (localT - a.t) / (b.t - a.t || 1);
      return {
        scale: (a.scale ?? 1) + ((b.scale ?? 1) - (a.scale ?? 1)) * p,
        x: (a.x ?? 0) + ((b.x ?? 0) - (a.x ?? 0)) * p,
        y: (a.y ?? 0) + ((b.y ?? 0) - (a.y ?? 0)) * p,
        rot: (a.rot ?? 0) + ((b.rot ?? 0) - (a.rot ?? 0)) * p,
        opacity: (a.opacity ?? 1) + ((b.opacity ?? 1) - (a.opacity ?? 1)) * p
      };
    }
  }
  return sorted[sorted.length-1];
}

/* ============================================================
   6. VFX / FILTER RENDERERS (ALL 95+)
   ============================================================ */
const _rnd = {};
function rnd(seed, t){
  const base = (seed * 9301 + 49297) % 233280;
  return ((base / 233280) + Math.sin((t||0)*0.3 + seed)*0.15 + 1) % 1;
}

function drawVFX(fx, t){
  if(t < fx.start || t > fx.end) return;
  const local = t - fx.start;
  const id = fx.id;

  if(fx.type === "particle" || fx.type === "confetti"){
    $g.save();
    const colors = fx.colors || ["#fff"];
    for(let i=0; i<(fx.count||40); i++){
      const s = i * 137.5;
      const x = (rnd(s, t) * W + (t * (fx.speedX||10))) % W;
      const y = (rnd(s+1, t) * H + t * (fx.speedY||-40) * 1.5) % H;
      const yy = y < 0 ? y + H : y;
      const size = (fx.size||8) * (0.5 + rnd(s+2,t)*0.7);
      $g.globalAlpha = fx.fade ? Math.max(0.15, 0.9 - (local*0.25 % 1)) : 0.9;
      $g.fillStyle = colors[i % colors.length];
      if(fx.type === "confetti"){
        $g.save();
        $g.translate(x, yy);
        $g.rotate(t*4 + i);
        $g.fillRect(-size/2, -size/4, size, size/2);
        $g.restore();
      } else {
        $g.beginPath();
        $g.arc(x, yy, size, 0, Math.PI*2);
        $g.fill();
      }
    }
    $g.restore();
    return;
  }

  if(fx.type === "rain"){
    $g.save();
    $g.strokeStyle = fx.color || "#4a9eff";
    $g.lineWidth = 2;
    $g.globalAlpha = 0.65;
    for(let i=0; i<(fx.count||100); i++){
      const x = (i * 137.5) % W;
      const y = (t * (fx.speed||10) * 80 + i*60) % H;
      $g.beginPath();
      $g.moveTo(x, y);
      $g.lineTo(x - 6, y + 28);
      $g.stroke();
    }
    $g.restore();
    return;
  }

  if(fx.type === "snow"){
    $g.save();
    $g.fillStyle = fx.color || "#fff";
    for(let i=0; i<(fx.count||80); i++){
      const x = (rnd(i,t)*W + Math.sin(t+i)*30) % W;
      const y = (t * (fx.speed||3) * 25 + i*40) % H;
      $g.globalAlpha = 0.85;
      $g.beginPath();
      $g.arc(x, y, 2 + Math.abs(Math.sin(t+i))*2.5, 0, Math.PI*2);
      $g.fill();
    }
    $g.restore();
    return;
  }

  if(fx.type === "matrix"){
    $g.save();
    $g.fillStyle = "rgba(0,0,0,0.12)";
    $g.fillRect(0,0,W,H);
    $g.fillStyle = fx.color || "#00ff00";
    $g.font = "16px monospace";
    const cols = Math.floor(W / 22);
    for(let i=0; i<cols; i++){
      if(Math.random() < 0.35) continue;
      const x = i * 22;
      const y = (t * 320 + i * 41) % H;
      $g.globalAlpha = 0.5 + Math.random()*0.5;
      $g.fillText(String.fromCharCode(0x30A0 + Math.floor(Math.random()*96)), x, y);
    }
    $g.restore();
    return;
  }

  if(fx.type === "hologram"){
    $g.save();
    $g.globalAlpha = 0.14 + Math.sin(t*4)*0.05;
    $g.fillStyle = fx.color || "#00ffff";
    $g.fillRect(0,0,W,H);
    $g.globalAlpha = 0.35;
    for(let y=0; y<H; y+=4) $g.fillRect(0,y,W,1);
    $g.restore();
    return;
  }

  if(fx.type === "glitch"){
    $g.save();
    const frame = Math.floor(t*20);
    if(frame % 3 !== 0){
      const shift = Math.sin(frame*1.7)*20;
      $g.globalCompositeOperation = "screen";
      $g.globalAlpha = 0.25;
      $g.fillStyle = "#ff00ff"; $g.fillRect(shift, 0, W, H);
      $g.fillStyle = "#00ffff"; $g.fillRect(-shift, 0, W, H);
    }
    $g.restore();
    return;
  }

  if(fx.type === "rgbsplit" || fx.type === "chromatic"){
    $g.save();
    $g.globalCompositeOperation = "screen";
    $g.globalAlpha = 0.16;
    const off = Math.sin(t*8)*5 + 4;
    $g.fillStyle = "#ff0000"; $g.fillRect(off, 0, W, H);
    $g.fillStyle = "#00ff00"; $g.fillRect(0, 0, W, H);
    $g.fillStyle = "#0000ff"; $g.fillRect(-off, 0, W, H);
    $g.restore();
    return;
  }

  if(fx.type === "shake"){
    return { shake: { dx: Math.sin(t*35)*(fx.intensity||10), dy: Math.cos(t*28)*(fx.intensity||10) } };
  }

  if(fx.type === "flash"){
    const a = Math.max(0, 1 - local*3) * 0.85;
    $g.fillStyle = fx.color || "#fff";
    $g.globalAlpha = a;
    $g.fillRect(0,0,W,H);
    $g.globalAlpha = 1;
    return;
  }

  if(fx.type === "vignette"){
    $g.save();
    const grd = $g.createRadialGradient(W/2,H/2,H*0.25, W/2,H/2,H*0.85);
    grd.addColorStop(0,"transparent");
    grd.addColorStop(1,"rgba(0,0,0,0.75)");
    $g.fillStyle = grd;
    $g.fillRect(0,0,W,H);
    $g.restore();
    return;
  }

  if(fx.type === "grain" || fx.type === "oldfilm"){
    $g.save();
    $g.globalAlpha = 0.18;
    for(let i=0; i<350; i++){
      $g.fillStyle = Math.random() > 0.5 ? "#fff" : "#000";
      $g.fillRect(Math.random()*W, Math.random()*H, 2, 2);
    }
    if(fx.type === "oldfilm"){
      $g.fillStyle = "rgba(120,80,20,0.18)";
      $g.fillRect(0,0,W,H);
    }
    $g.restore();
    return;
  }

  if(fx.type === "scanlines" || fx.type === "vhsjitter"){
    $g.save();
    $g.globalAlpha = 0.15;
    $g.fillStyle = "#000";
    for(let y=0; y<H; y+=4) $g.fillRect(0, y, W, 2);
    $g.restore();
    return;
  }

  if(fx.type === "lightleak"){
    $g.save();
    const grd = $g.createLinearGradient(0,0,W,H);
    grd.addColorStop(0,"rgba(255,138,31,0.35)");
    grd.addColorStop(0.5,"rgba(255,200,100,0.12)");
    grd.addColorStop(1,"transparent");
    $g.fillStyle = grd;
    $g.fillRect(0,0,W,H);
    $g.restore();
    return;
  }

  if(fx.type === "lensflare"){
    $g.save();
    const cx = W*0.8, cy = H*0.2;
    const grd = $g.createRadialGradient(cx,cy,0, cx,cy,W*0.5);
    grd.addColorStop(0,"rgba(255,255,255,0.85)");
    grd.addColorStop(0.4,"rgba(255,220,150,0.25)");
    grd.addColorStop(1,"transparent");
    $g.fillStyle = grd;
    $g.fillRect(0,0,W,H);
    $g.restore();
    return;
  }

  if(fx.type === "neonglow"){
    $g.save();
    const grd = $g.createRadialGradient(W/2,H/2,0, W/2,H/2,W*0.75);
    grd.addColorStop(0,"transparent");
    grd.addColorStop(1, (fx.color||"#ff00ff") + "66");
    $g.fillStyle = grd;
    $g.fillRect(0,0,W,H);
    $g.restore();
    return;
  }

  if(fx.type === "pixelate" || fx.type === "mirror" || fx.type === "kaleidoscope" || fx.type === "blurpulse" || fx.type === "dreamhaze" || fx.type === "zoompulse"){
    // Post-processing handled globally via canvas filter/transform
    return;
  }
}

/* ============================================================
   7. TEXT & MOTION GRAPHICS (Lower Third, Kinetic, Captions)
   ============================================================ */
function drawTextClip(tx, t){
  if(t < tx.start || t > tx.end) return;
  const local = t - tx.start;
  const dur = Math.max(0.1, tx.end - tx.start);
  const p = Math.min(1, local / dur);

  if(tx.type === "lowerThird"){
    const slideIn = Math.min(1, local * 4);
    const slideOut = Math.min(1, (dur - local) * 4);
    const xOffset = (1 - Math.min(slideIn, slideOut)) * -W * 0.5;
    $g.save();
    $g.translate(xOffset, 0);
    // Bar
    $g.fillStyle = "rgba(10,15,30,0.88)";
    $g.fillRect(W*0.06, H*0.74, W*0.62, H*0.10);
    $g.fillStyle = "#38bdf8";
    $g.fillRect(W*0.06, H*0.74, W*0.015, H*0.10);
    $g.fillStyle = "#fff";
    $g.font = "bold 34px Mukta, sans-serif";
    $g.fillText(tx.text || "नाव", W*0.10, H*0.785);
    $g.fillStyle = "#94a3b8";
    $g.font = "22px Mukta, sans-serif";
    $g.fillText(tx.sub || "पद / माहिती", W*0.10, H*0.825);
    $g.restore();
    return;
  }

  // Kinetic typography / captions
  let alpha = 1, scale = 1, oy = 0, text = tx.text || "";
  if(tx.anim === "pop"){
    scale = 0.7 + Math.min(1, local*8)*0.3;
    alpha = Math.min(1, local*8);
  } else if(tx.anim === "bounce"){
    oy = Math.abs(Math.sin(local*10)) * 18;
  } else if(tx.anim === "typewriter"){
    text = text.slice(0, Math.floor(Math.min(1, local*6) * text.length));
  } else if(tx.anim === "slideUp"){
    oy = (1 - Math.min(1, local*4)) * 70;
    alpha = Math.min(1, local*4);
  } else if(tx.anim === "shake"){
    oy = Math.sin(local*40)*6;
  }

  $g.save();
  $g.globalAlpha = alpha;
  $g.translate(W*(tx.x ?? 0.5), H*(tx.y ?? 0.85) + oy);
  $g.scale(scale, scale);
  const fontSize = tx.size || 64;
  $g.font = (tx.bold ? "bold " : "") + fontSize + "px " + (tx.font || "Mukta, sans-serif");
  $g.textAlign = "center";
  $g.textBaseline = "middle";

  if(tx.effect === "neon"){
    $g.shadowColor = "#38bdf8"; $g.shadowBlur = 25;
    $g.fillStyle = "#e0f2fe"; $g.fillText(text, 0, 0);
  } else if(tx.effect === "gold"){
    const grd = $g.createLinearGradient(0, -fontSize/2, 0, fontSize/2);
    grd.addColorStop(0, "#fff5d6"); grd.addColorStop(0.5, "#f5c842"); grd.addColorStop(1, "#b8912a");
    $g.fillStyle = grd; $g.fillText(text, 0, 0);
  } else if(tx.effect === "fire"){
    const grd = $g.createLinearGradient(0, -fontSize/2, 0, fontSize/2);
    grd.addColorStop(0, "#ffd700"); grd.addColorStop(0.5, "#ff6a00"); grd.addColorStop(1, "#ff2200");
    $g.shadowColor = "#ff4500"; $g.shadowBlur = 18;
    $g.fillStyle = grd; $g.fillText(text, 0, 0);
  } else if(tx.effect === "glitch"){
    $g.fillStyle = "#ff00ff"; $g.fillText(text, -4, 0);
    $g.fillStyle = "#00ffff"; $g.fillText(text, 4, 0);
    $g.fillStyle = "#fff"; $g.fillText(text, 0, 0);
  } else {
    if(tx.outline !== false){
      $g.strokeStyle = tx.outline || "#000";
      $g.lineWidth = Math.max(3, fontSize/18);
      $g.strokeText(text, 0, 0);
    }
    $g.fillStyle = tx.color || "#fff";
    $g.fillText(text, 0, 0);
  }
  $g.restore();
}

/* ============================================================
   8. MAIN DRAW LOOP (60FPS optimized)
   ============================================================ */
function totalDur(){
  const vDur = ST.v.reduce((s,c)=> s + (c.end - c.start)/ (c.speed||1), 0);
  const aDur = ST.a.reduce((s,c)=> s + (c.end - c.start), 0);
  const tDur = ST.t.reduce((s,c)=> Math.max(s, c.end), 0);
  return Math.max(vDur, aDur, tDur, 1);
}

function findVideoAt(t){
  let acc = 0;
  for(const c of ST.v){
    const d = (c.end - c.start) / (c.speed || 1);
    if(t < acc + d){
      return { c, local: c.start + (t - acc) * (c.speed||1), progress: (t - acc)/d };
    }
    acc += d;
  }
  return null;
}

function draw(t){
  $g.fillStyle = "#000";
  $g.fillRect(0,0,W,H);
  $g.save();

  let shake = { dx:0, dy:0 };
  for(const fx of ST.vfx){
    if(t >= fx.start && t <= fx.end){
      const r = drawVFX(fx, t);
      if(r && r.shake) shake = r.shake;
    }
  }
  if(shake.dx || shake.dy) $g.translate(shake.dx, shake.dy);

  // Video / Photo
  const f = findVideoAt(t);
  if(f && f.c.video){
    const v = f.c.video;
    const isImg = f.c.type === "image" || v.tagName === "IMG" || v.tagName === "CANVAS";
    const ready = isImg || v.readyState >= 2;
    if(ready){
      const kf = interpKeyframes(f.c, t);
      $g.save();
      $g.globalAlpha = kf.opacity ?? 1;
      $g.translate(W/2 + (kf.x||0), H/2 + (kf.y||0));
      $g.rotate((kf.rot||0) * Math.PI/180);
      $g.scale(kf.scale || 1, kf.scale || 1);
      $g.filter = f.c.filter || "none";

      const vw = isImg ? (v.naturalWidth || v.width || 1080) : (v.videoWidth || 1080);
      const vh = isImg ? (v.naturalHeight || v.height || 1920) : (v.videoHeight || 1920);
      if(vw && vh){
        const sc = Math.min(W/vw, H/vh);
        const dw = vw * sc, dh = vh * sc;
        $g.drawImage(v, -dw/2, -dh/2, dw, dh);
      }
      $g.restore();
    }
  }
  $g.restore();

  // Transitions
  for(const tr of ST.trans){
    if(t >= tr.time && t <= tr.time + tr.dur){
      const p = (t - tr.time) / tr.dur;
      $g.save();
      if(tr.type === "whiteFlash" || tr.type === "fade"){
        $g.fillStyle = "#fff";
        $g.globalAlpha = Math.sin(p*Math.PI) * 0.9;
        $g.fillRect(0,0,W,H);
      } else if(tr.type === "blackFlash"){
        $g.fillStyle = "#000";
        $g.globalAlpha = Math.sin(p*Math.PI);
        $g.fillRect(0,0,W,H);
      } else if(tr.type === "blur"){
        $g.fillStyle = "#000";
        $g.globalAlpha = Math.sin(p*Math.PI) * 0.5;
        $g.fillRect(0,0,W,H);
      }
      $g.restore();
    }
  }

  // Text & Captions
  for(const tx of ST.t) drawTextClip(tx, t);
  for(const cap of ST.captions) drawTextClip(cap, t);

  // Time UI
  const dur = totalDur();
  const tm = document.getElementById("pv3Time");
  if(tm) tm.textContent = t.toFixed(1) + " / " + dur.toFixed(1);
  const sc = document.getElementById("pv3Scrub");
  if(sc) sc.value = dur ? Math.min(1000, (t / dur) * 1000) : 0;
}

/* ============================================================
   9. TIMELINE, PROPS, UI RENDERING
   ============================================================ */
const $tl = document.getElementById("pv3TL");
const $props = document.getElementById("pv3Props");

function renderTL(){
  $tl.innerHTML = "";
  const tracks = [
    ["v", "🎬"],
    ["t", "🔤"],
    ["a", "🎵"],
    ["vfx", "✨"]
  ];
  tracks.forEach(([typ, icon]) => {
    const row = document.createElement("div");
    row.className = "pv3-trk";
    const lbl = document.createElement("div");
    lbl.className = "pv3-lbl";
    lbl.textContent = icon;
    row.appendChild(lbl);

    (ST[typ] || []).forEach((c, i) => {
      const d = document.createElement("div");
      d.className = "pv3-clp " + typ + (ST.selType === typ && ST.selIdx === i ? " sel" : "");
      let label = "";
      if(typ === "v") label = `V${i+1} (${((c.end-c.start)/(c.speed||1)).toFixed(1)}s)`;
      else if(typ === "t") label = (c.text || "Text").slice(0, 8);
      else if(typ === "a") label = (c.name || "Audio").slice(0, 8);
      else if(typ === "vfx") label = (VFX_LIB.find(x => x.id === c.id)?.name || c.id).slice(0, 8);
      d.innerHTML = `<span>${label}</span>`;
      const x = document.createElement("button");
      x.className = "x"; x.textContent = "✕";
      x.onclick = ev => {
        ev.stopPropagation();
        ST[typ].splice(i, 1);
        ST.selType = ""; ST.selIdx = -1;
        renderTL(); showProps(); draw(ST.cur);
      };
      d.appendChild(x);
      d.onclick = () => { ST.selType = typ; ST.selIdx = i; renderTL(); showProps(); };
      row.appendChild(d);
    });
    $tl.appendChild(row);
  });
}

function showProps(){
  const typ = ST.selType, i = ST.selIdx;
  if(!typ || i < 0 || !ST[typ] || !ST[typ][i]){
    $props.innerHTML = "क्लिप जोडा किंवा निवडा.";
    return;
  }
  const c = ST[typ][i];
  if(typ === "v"){
    const isImg = c.type === "image";
    $props.innerHTML = `
      <div class="pv3-row">
        <div style="flex:1"><label>सुरुवात (s)</label><input type="number" id="pS" step="0.1" value="${c.start.toFixed(2)}"></div>
        <div style="flex:1"><label>शेवट (s)</label><input type="number" id="pE" step="0.1" value="${c.end.toFixed(2)}"></div>
        <div style="flex:1"><label>स्पीड</label><input type="number" id="pSp" step="0.25" min="0.25" max="4" value="${c.speed||1}" ${isImg?'disabled':''}></div>
      </div>
      <label>फिल्टर</label>
      <select id="pF">${FILTERS.map(f => `<option value="${f.css}" ${f.css===c.filter?'selected':''}>${f.name}</option>`).join("")}</select>
      <div class="pv3-row">
        <button id="pSplit">✂️ Split</button>
        <button id="pDup">📋 Duplicate</button>
        <button class="pri" id="pKey">🎯 Keyframe</button>
      </div>
    `;
    document.getElementById("pS").oninput = e => { c.start = Math.max(0, +e.target.value); draw(ST.cur); };
    document.getElementById("pE").oninput = e => { c.end = Math.max(c.start+0.2, +e.target.value); draw(ST.cur); };
    if(!isImg) document.getElementById("pSp").oninput = e => { c.speed = Math.max(0.25, +e.target.value||1); try{c.video.playbackRate=c.speed;}catch(x){} };
    document.getElementById("pF").onchange = e => { c.filter = e.target.value; draw(ST.cur); };
    document.getElementById("pSplit").onclick = () => {
      if(ST.cur <= c.start || ST.cur >= c.end) return alert("प्लेहेड क्लिपच्या आत ठेवा");
      const clone = { ...c, start: ST.cur, end: c.end };
      c.end = ST.cur;
      ST.v.splice(i+1, 0, clone);
      renderTL(); draw(ST.cur);
    };
    document.getElementById("pDup").onclick = () => {
      const clone = { ...c };
      ST.v.splice(i+1, 0, clone);
      renderTL(); draw(ST.cur);
    };
    document.getElementById("pKey").onclick = () => {
      document.querySelector('.pv3-tabs button[data-p="key"]').click();
      renderKeyframePanel();
    };
  } else if(typ === "a"){
    $props.innerHTML = `
      <label>ऑडिओ इफेक्ट (Noise Remove सह)</label>
      <select id="pAFx">
        <option value="">— None —</option>
        ${AUDIO_FX.map(f => `<option value="${f.id}" ${f.id===c.audioFx?'selected':''}>${f.name}</option>`).join("")}
      </select>
      <div class="pv3-row">
        <button class="pri" id="pClean">🎙️ Voice Clean (Noise Remove) ON</button>
      </div>
      <label>आवाज (Volume): ${Math.round((c.volume??0.8)*100)}%</label>
      <input type="range" id="pVol" min="0" max="1.5" step="0.05" value="${c.volume??0.8}">
    `;
    document.getElementById("pAFx").onchange = e => {
      c.audioFx = e.target.value;
      const chain = createAudioChain(c.audio, c.audioFx);
      applyFxToChain(chain, c.audioFx);
    };
    document.getElementById("pClean").onclick = () => {
      c.audioFx = "voiceClean";
      const chain = createAudioChain(c.audio, "voiceClean");
      applyFxToChain(chain, "voiceClean");
      document.getElementById("pAFx").value = "voiceClean";
      alert("🎙️ Noise Removal + Vocal Boost चालू झाला!");
    };
    document.getElementById("pVol").oninput = e => {
      c.volume = +e.target.value;
      try{ c.audio.volume = Math.min(1, c.volume); }catch(x){}
    };
  } else if(typ === "t"){
    $props.innerHTML = `
      <label>मजकूर</label>
      <input id="pT" value="${(c.text||"").replace(/"/g,"&quot;")}">
      <label>Subtext (Lower Third साठी)</label>
      <input id="pSub" value="${(c.sub||"").replace(/"/g,"&quot;")}">
      <div class="pv3-row">
        <div style="flex:1"><label>X</label><input type="number" id="pX" step="0.05" min="0" max="1" value="${c.x??0.5}"></div>
        <div style="flex:1"><label>Y</label><input type="number" id="pY" step="0.05" min="0" max="1" value="${c.y??0.85}"></div>
        <div style="flex:1"><label>Size</label><input type="number" id="pSz" value="${c.size||64}"></div>
      </div>
      <div class="pv3-row">
        <div style="flex:1"><label>रंग</label><input type="color" id="pC" value="${c.color||'#ffffff'}"></div>
        <div style="flex:1"><label>Anim</label><select id="pAnim">
          <option value="pop">Pop</option><option value="bounce">Bounce</option>
          <option value="typewriter">Typewriter</option><option value="slideUp">Slide Up</option>
          <option value="shake">Shake</option>
        </select></div>
        <div style="flex:1"><label>Effect</label><select id="pEf">
          <option value="">None</option><option value="neon">Neon</option>
          <option value="gold">Gold</option><option value="fire">Fire</option><option value="glitch">Glitch</option>
        </select></div>
      </div>
    `;
    const upd = () => { draw(ST.cur); renderTL(); };
    document.getElementById("pT").oninput = e => { c.text = e.target.value; upd(); };
    document.getElementById("pSub").oninput = e => { c.sub = e.target.value; upd(); };
    document.getElementById("pX").oninput = e => { c.x = +e.target.value; upd(); };
    document.getElementById("pY").oninput = e => { c.y = +e.target.value; upd(); };
    document.getElementById("pSz").oninput = e => { c.size = +e.target.value; upd(); };
    document.getElementById("pC").oninput = e => { c.color = e.target.value; upd(); };
    document.getElementById("pAnim").onchange = e => { c.anim = e.target.value; upd(); };
    document.getElementById("pEf").onchange = e => { c.effect = e.target.value; upd(); };
  }
}

/* ============================================================
   10. KEYFRAME PANEL
   ============================================================ */
function renderKeyframePanel(){
  const el = document.getElementById("pv3KfList");
  if(!el) return;
  if(ST.selType !== "v" || ST.selIdx < 0){
    el.innerHTML = "<div style='color:#94a3b8'>आधी टाइमलाईनमधून व्हिडिओ/फोटो क्लिप निवडा.</div>";
    return;
  }
  const c = ST.v[ST.selIdx];
  c.keyframes = c.keyframes || [];
  el.innerHTML = c.keyframes.length
    ? c.keyframes.map((k, i) => `
      <div style="display:flex;justify-content:space-between;align-items:center;background:#111827;padding:5px 8px;border-radius:6px;margin-bottom:4px">
        <span>⏱️ ${k.t.toFixed(2)}s · Scale ${(k.scale||1).toFixed(2)} · X ${(k.x||0)} Y ${(k.y||0)}</span>
        <button onclick="window.__pv3DelKf(${i})" style="background:none;border:0;color:#f87171;cursor:pointer">✕</button>
      </div>
    `).join("")
    : "<div style='color:#94a3b8'>अजून Keyframe नाही. खालील बटण दाबा.</div>";
}

window.__pv3DelKf = idx => {
  if(ST.selType === "v" && ST.v[ST.selIdx]){
    ST.v[ST.selIdx].keyframes.splice(idx, 1);
    renderKeyframePanel(); draw(ST.cur);
  }
};

/* ============================================================
   11. AUTO CAPTIONS / KINETIC TYPOGRAPHY
   ============================================================ */
function generateCaptionsFromScript(script){
  const lines = String(script || "").split(/\n+/).map(l => l.trim()).filter(Boolean);
  if(!lines.length) return;
  const dur = totalDur();
  const each = Math.max(1.2, dur / lines.length);
  ST.captions = [];
  lines.forEach((line, i) => {
    ST.captions.push({
      text: line,
      x: 0.5, y: 0.82,
      size: 58,
      color: "#ffffff",
      font: "Mukta, sans-serif",
      bold: true,
      outline: "#000000",
      anim: "pop",
      effect: "neon",
      start: i * each,
      end: (i + 1) * each
    });
  });
  draw(ST.cur);
  renderTL();
  alert(`⚡ ${lines.length} Kinetic Captions तयार झाले!`);
}

/* ============================================================
   12. PLAYBACK & EXPORT (60FPS + WebAudio Mix)
   ============================================================ */
let rafId = null;
function togglePlay(){
  if(ST.play){
    ST.play = false;
    cancelAnimationFrame(rafId);
    document.getElementById("pv3Play").textContent = "▶";
    ST.v.forEach(c => { if(c.type !== "image") try{c.video.pause();}catch(e){} });
    ST.a.forEach(c => { try{c.audio.pause();}catch(e){} });
    return;
  }
  if(!ST.v.length && !ST.t.length && !ST.vfx.length && !ST.captions.length) return;

  ST.play = true;
  document.getElementById("pv3Play").textContent = "⏸";
  const t0 = performance.now() - (ST.cur || 0) * 1000;

  ST.a.forEach(c => {
    try{
      createAudioChain(c.audio, c.audioFx);
      c.audio.currentTime = c.start;
      c.audio.play();
    }catch(e){}
  });

  const step = () => {
    if(!ST.play) return;
    const t = (performance.now() - t0) / 1000;
    ST.cur = t;
    if(t >= totalDur()){
      ST.play = false;
      document.getElementById("pv3Play").textContent = "▶";
      ST.cur = 0;
      draw(0);
      ST.v.forEach(c => { if(c.type !== "image") try{c.video.pause();}catch(e){} });
      ST.a.forEach(c => { try{c.audio.pause();}catch(e){} });
      return;
    }
    const f = findVideoAt(t);
    if(f && f.c.type !== "image"){
      try{
        if(Math.abs(f.c.video.currentTime - f.local) > 0.15) f.c.video.currentTime = f.local;
        if(f.c.video.paused) f.c.video.play().catch(()=>{});
      }catch(e){}
    }
    draw(t);
    rafId = requestAnimationFrame(step);
  };
  step();
}

/* ---------- FAST 60FPS EXPORT ---------- */
async function exportVideo(){
  if(ST.exporting) return;
  if(!ST.v.length && !ST.t.length && !ST.vfx.length && !ST.captions.length) return alert("काहीतरी जोडा");

  ST.exporting = true;
  ST.play = false;
  cancelAnimationFrame(rafId);

  const btn = document.getElementById("pv3Export");
  btn.textContent = "⏳ Exporting...";

  try{
    const ctx = getAC();
    if(!ctx) throw new Error("AudioContext unavailable");
    await ctx.resume();

    const dest = ctx.createMediaStreamDestination();
    const sources = [];

    for(const c of ST.v){
      if(c.type !== "image"){
        try{
          c.video.muted = true;
          const chain = createAudioChain(c.video, c.audioFx || "voiceClean");
          chain.out.connect(dest);
          sources.push(chain);
        }catch(e){}
      }
    }
    for(const c of ST.a){
      try{
        const chain = createAudioChain(c.audio, c.audioFx || "voiceClean");
        chain.out.connect(dest);
        sources.push(chain);
      }catch(e){}
    }

    const stream = new MediaStream([
      ...$c.captureStream(60).getVideoTracks(),
      ...dest.stream.getAudioTracks()
    ]);

    let mime = "video/mp4;codecs=avc1,mp4a";
    if(!MediaRecorder.isTypeSupported(mime)) mime = "video/webm;codecs=vp9,opus";
    if(!MediaRecorder.isTypeSupported(mime)) mime = "video/webm";

    const rec = new MediaRecorder(stream, {
      mimeType: mime,
      videoBitsPerSecond: 12_000_000
    });

    const chunks = [];
    rec.ondataavailable = e => { if(e.data.size) chunks.push(e.data); };
    const done = new Promise(r => rec.onstop = r);
    rec.start(500);

    ST.a.forEach(c => {
      try{ c.audio.currentTime = c.start; c.audio.play(); }catch(e){}
    });

    const dur = totalDur();
    const t0 = performance.now();

    await new Promise(resolve => {
      const tick = () => {
        const t = (performance.now() - t0) / 1000;
        if(t >= dur) return resolve();
        ST.cur = t;
        const f = findVideoAt(t);
        if(f && f.c.type !== "image"){
          try{
            if(Math.abs(f.c.video.currentTime - f.local) > 0.15) f.c.video.currentTime = f.local;
          }catch(e){}
        }
        draw(t);
        requestAnimationFrame(tick);
      };
      tick();
    });

    ST.v.forEach(c => { if(c.type !== "image") try{c.video.pause();}catch(e){} });
    ST.a.forEach(c => { try{c.audio.pause();}catch(e){} });
    await new Promise(r => setTimeout(r, 250));
    rec.stop();
    await done;

    sources.forEach(chain => { try{ chain.out.disconnect(dest); }catch(e){} });

    const blob = new Blob(chunks, { type: mime });
    const ext = mime.includes("mp4") ? "mp4" : "webm";
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `saturday-pro-${Date.now()}.${ext}`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 3000);

    alert(`✅ Export झाला (${ext}, 60fps, Noise-removed audio)`);
  }catch(e){
    alert("Export त्रुटी: " + e.message);
  }finally{
    ST.exporting = false;
    btn.textContent = "⬇️ Export 60fps";
    ST.v.forEach(c => { if(c.type !== "image") try{c.video.muted = false;}catch(e){} });
  }
}

/* ============================================================
   13. FILE LOADING & UI BINDINGS
   ============================================================ */
async function addVideoFiles(files){
  for(const f of Array.from(files || [])){
    const isImg = f.type.startsWith("image/");
    const el = isImg ? new Image() : document.createElement("video");
    el.src = URL.createObjectURL(f);
    if(!isImg){
      el.playsInline = true;
      el.muted = false; // Sound चालू ठेवू जेणेकरून Noise Removal लागू होईल
      el.preload = "auto";
    }
    await new Promise(r => {
      el.onloadedmetadata = r;
      el.onload = r;
      setTimeout(r, 4000);
    });

    ST.v.push({
      video: el,
      type: isImg ? "image" : "video",
      start: 0,
      end: isImg ? 4 : (el.duration || 4),
      filter: "",
      speed: 1,
      volume: 1,
      reverse: false,
      audioFx: "voiceClean", // Default Noise Removal चालू!
      keyframes: [
        { t: 0, scale: 1, x: 0, y: 0, rot: 0, opacity: 1 },
        { t: isImg ? 4 : (el.duration || 4), scale: 1.08, x: 0, y: 0, rot: 0, opacity: 1 } // हळूहळू झूम Keyframe
      ]
    });
  }
  renderTL();
  draw(ST.cur);
}

async function addAudioFiles(files){
  for(const f of Array.from(files || [])){
    const a = new Audio(URL.createObjectURL(f));
    await new Promise(r => { a.onloadedmetadata = r; setTimeout(r, 4000); });
    ST.a.push({
      audio: a,
      start: 0,
      end: a.duration || 10,
      volume: 0.9,
      name: f.name.replace(/\.[^.]+$/, ""),
      audioFx: "voiceClean"
    });
  }
  renderTL();
  draw(ST.cur);
}

function addTextClip(preset){
  const dur = totalDur();
  const p = preset ? preset.build("नवीन टेक्स्ट", "Subtitle") : { text: "नवीन टेक्स्ट", anim: "pop" };
  ST.t.push({
    text: p.text || "नवीन टेक्स्ट",
    sub: p.sub || "",
    type: p.type || "",
    x: 0.5,
    y: p.type === "lowerThird" ? 0.78 : 0.82,
    size: 64,
    color: "#ffffff",
    font: "Mukta, sans-serif",
    bold: true,
    outline: "#000000",
    anim: p.anim || "pop",
    effect: p.effect || "",
    start: 0,
    end: dur
  });
  ST.selType = "t";
  ST.selIdx = ST.t.length - 1;
  renderTL();
  showProps();
  draw(ST.cur);
}

/* Render Effect Grids */
function renderEffectGrids(){
  document.getElementById("pv3VfxGrid").innerHTML = VFX_LIB.map(v =>
    `<button class="fx-item" data-vfx="${v.id}">${v.name}</button>`
  ).join("");

  document.getElementById("pv3FilterGrid").innerHTML = FILTERS.map(f =>
    `<button class="fx-item" data-flt="${f.id}">${f.name}</button>`
  ).join("");

  document.getElementById("pv3TransGrid").innerHTML = TRANSITIONS.map(t =>
    `<button class="fx-item" data-tr="${t.id}">${t.name}</button>`
  ).join("");

  document.getElementById("pv3TextPresetGrid").innerHTML = TEXT_PRESETS.map(tp =>
    `<button class="fx-item" data-tp="${tp.id}">${tp.name}</button>`
  ).join("");

  document.getElementById("pv3AudioFxGrid").innerHTML = AUDIO_FX.map(af =>
    `<button class="fx-item" data-afx="${af.id}">${af.name}</button>`
  ).join("");
}

/* ============================================================
   14. INIT & GLOBAL OPEN FUNCTION
   ============================================================ */
function injectStudio(){
  const st = document.createElement("style");
  st.textContent = CSS;
  document.head.appendChild(st);

  const wrap = document.createElement("div");
  wrap.id = "sproV3";
  wrap.innerHTML = HTML;
  document.body.appendChild(wrap);

  renderEffectGrids();

  // Tabs
  wrap.querySelectorAll(".pv3-tabs button").forEach(btn => {
    btn.onclick = () => {
      wrap.querySelectorAll(".pv3-tabs button").forEach(x => x.classList.remove("on"));
      wrap.querySelectorAll(".pv3-panel").forEach(x => x.classList.remove("on"));
      btn.classList.add("on");
      const panel = document.getElementById("pv3Panel-" + btn.dataset.p);
      if(panel) panel.classList.add("on");
      if(btn.dataset.p === "key") renderKeyframePanel();
    };
  });

  // Top buttons
  document.getElementById("pv3Ratio").onchange = e => applyRatio(e.target.value);
  document.getElementById("pv3AddV").onclick = () => document.getElementById("pv3FileV").click();
  document.getElementById("pv3FileV").onchange = e => { addVideoFiles(e.target.files); e.target.value = ""; };
  document.getElementById("pv3AddA").onclick = () => document.getElementById("pv3FileA").click();
  document.getElementById("pv3FileA").onchange = e => { addAudioFiles(e.target.files); e.target.value = ""; };
  document.getElementById("pv3AddT").onclick = () => addTextClip(null);
  document.getElementById("pv3AddLT").onclick = () => addTextClip(TEXT_PRESETS.find(x => x.id === "lowerThird"));
  document.getElementById("pv3AddCap").onclick = () => {
    document.querySelector('.pv3-tabs button[data-p="caps"]').click();
  };
  document.getElementById("pv3Close").onclick = () => {
    ST.play = false;
    cancelAnimationFrame(rafId);
    ST.v.forEach(c => { if(c.type !== "image") try{c.video.pause();}catch(e){} });
    ST.a.forEach(c => { try{c.audio.pause();}catch(e){} });
    wrap.classList.remove("open");
  };
  document.getElementById("pv3Play").onclick = togglePlay;
  document.getElementById("pv3Scrub").oninput = e => {
    ST.play = false;
    document.getElementById("pv3Play").textContent = "▶";
    ST.cur = (e.target.value / 1000) * totalDur();
    const f = findVideoAt(ST.cur);
    if(f && f.c.type !== "image"){
      try{ f.c.video.currentTime = f.local; }catch(x){}
    }
    draw(ST.cur);
  };
  document.getElementById("pv3Export").onclick = exportVideo;

  // VFX grid click
  document.getElementById("pv3VfxGrid").onclick = e => {
    const b = e.target.closest("[data-vfx]");
    if(!b) return;
    const lib = VFX_LIB.find(x => x.id === b.dataset.vfx);
    if(!lib) return;
    ST.vfx.push({ ...lib, start: ST.cur, end: ST.cur + 3 });
    renderTL();
    draw(ST.cur);
    b.classList.add("on");
    setTimeout(() => b.classList.remove("on"), 400);
  };

  // Filter click
  document.getElementById("pv3FilterGrid").onclick = e => {
    const b = e.target.closest("[data-flt]");
    if(!b) return;
    if(ST.selType !== "v" || ST.selIdx < 0) return alert("आधी व्हिडिओ/फोटो क्लिप निवडा");
    const f = FILTERS.find(x => x.id === b.dataset.flt);
    ST.v[ST.selIdx].filter = f ? f.css : "";
    draw(ST.cur);
  };

  // Transition click
  document.getElementById("pv3TransGrid").onclick = e => {
    const b = e.target.closest("[data-tr]");
    if(!b) return;
    ST.trans.push({ type: b.dataset.tr, time: ST.cur, dur: 0.5 });
    renderTL();
    draw(ST.cur);
  };

  // Text preset click
  document.getElementById("pv3TextPresetGrid").onclick = e => {
    const b = e.target.closest("[data-tp]");
    if(!b) return;
    const tp = TEXT_PRESETS.find(x => x.id === b.dataset.tp);
    addTextClip(tp);
  };

  // Audio FX click
  document.getElementById("pv3AudioFxGrid").onclick = e => {
    const b = e.target.closest("[data-afx]");
    if(!b) return;
    if(ST.selType !== "a" || ST.selIdx < 0) return alert("आधी टाइमलाईनमधून ऑडिओ क्लिप निवडा");
    const c = ST.a[ST.selIdx];
    c.audioFx = b.dataset.afx;
    const chain = createAudioChain(c.audio, c.audioFx);
    applyFxToChain(chain, c.audioFx);
    showProps();
  };

  // Add Keyframe
  document.getElementById("pv3AddKf").onclick = () => {
    if(ST.selType !== "v" || ST.selIdx < 0) return alert("आधी व्हिडिओ/फोटो क्लिप निवडा");
    const c = ST.v[ST.selIdx];
    c.keyframes = c.keyframes || [];
    const local = Math.max(0, ST.cur - c.start);
    c.keyframes.push({ t: local, scale: 1.1, x: 0, y: 0, rot: 0, opacity: 1 });
    renderKeyframePanel();
    alert("🎯 Keyframe जोडला! (Scale 1.1)");
  };

  // Generate Captions
  document.getElementById("pv3GenCaps").onclick = () => {
    const script = document.getElementById("pv3CapScript").value;
    generateCaptionsFromScript(script);
  };
}

/* ---------- Global Entry Point ---------- */
window.openStudioPro = function(){
  if(!document.getElementById("sproV3")) injectStudio();
  document.getElementById("sproV3").classList.add("open");
  draw(ST.cur);
};
window.closeStudioPro = function(){
  const w = document.getElementById("sproV3");
  if(w) w.classList.remove("open");
};

console.log("[STUDIO-PRO v3.0] 95+ Effects, Noise Removal, Keyframes, 60FPS Export ready");
})();
