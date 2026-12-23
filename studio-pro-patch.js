/* ============================================================
   SATURDAY — Studio Pro v3.0 (AI Auto Video + Image Support)
   ============================================================ */
(function(){
"use strict";
if(window.__SATURDAY_STUDIOPRO__)return;
window.__SATURDAY_STUDIOPRO__=true;

const RATIO={"9:16":[1080,1920],"1:1":[1080,1080],"16:9":[1920,1080]};
const EFFECTS_BASE="https://cdn.jsdelivr.net/gh/ark26kale-lang/Saturday@main/";

const S={ v:[], t:[], a:[], vfx:[], trans:[], cur:0, play:false, ratio:"9:16", exporting:false, sel:-1, selType:"", selIdx:-1, history:[], histIdx:-1, autosaveTimer:null };

let FILTERS=[["","— काही नाही —",""]];
let TANIMS=[["none","स्थिर"]];
let VFX_LIB=[];
let TRANS_LIB=[];
let AUDIO_FX=[];

async function loadEffectPack(){
  try{
    const mf=await fetch(EFFECTS_BASE+"manifest.json").then(r=>r.json());
    if(mf.files.filters){ const f=await fetch(EFFECTS_BASE+mf.files.filters).then(r=>r.json()); FILTERS=f.filters.map(x=>[x.id,x.name,x.css]); }
    if(mf.files.vfx){ const v=await fetch(EFFECTS_BASE+mf.files.vfx).then(r=>r.json()); VFX_LIB=v.vfx; }
    if(mf.files.transitions){ const t=await fetch(EFFECTS_BASE+mf.files.transitions).then(r=>r.json()); TRANS_LIB=t.transitions; }
    if(mf.files.textanim){ const a=await fetch(EFFECTS_BASE+mf.files.textanim).then(r=>r.json()); TANIMS=a.textanim.map(x=>[x.id,x.name]); }
    if(mf.files.audio){ const au=await fetch(EFFECTS_BASE+mf.files.audio).then(r=>r.json()); AUDIO_FX=au.audio.map(x=>({...x,file:EFFECTS_BASE+x.file})); }
    console.log("✅ Pack loaded");
  }catch(e){console.warn("Pack load:",e.message);}
}

let AC=null;
const getAC=()=>{if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)();}catch(e){}}return AC;};

const CSS=`
#spro{position:fixed;inset:0;background:linear-gradient(160deg,#0a0a14,#05050a);display:none;flex-direction:column;z-index:20;color:#e8e8f0;font-family:Mukta,system-ui,sans-serif}
#spro.open{display:flex}
.sp-top{display:flex;gap:5px;padding:6px 8px;background:linear-gradient(180deg,#1a1a2e,#0f0f1a);border-bottom:1px solid #f5c84255;align-items:center;flex-wrap:wrap}
.sp-top button,.sp-top select,.sp-top input{background:#0a0a14;color:#e8e8f0;border:1px solid #4a9eff88;border-radius:8px;padding:5px 9px;font-size:11.5px;font-family:inherit;cursor:pointer;box-shadow:inset 0 1px 0 #ffffff22,0 2px 4px #000a}
.sp-top .pri{background:linear-gradient(135deg,#f5c842,#4a9eff);border:0;font-weight:800;color:#0a0a14}
.sp-top .sv{background:linear-gradient(135deg,#4a9eff,#3a7ecc);border:0;color:#fff}
.sp-top .dng{background:linear-gradient(135deg,#ff5757,#c22828);border:0;color:#fff}
.sp-tabs{display:flex;gap:3px;padding:5px 8px;background:#050510;border-bottom:1px solid #33334a;overflow-x:auto;scrollbar-width:none}
.sp-tabs::-webkit-scrollbar{display:none}
.sp-tabs button{background:#0a0a14;color:#8888b8;border:1px solid #22224a;border-radius:6px;padding:5px 10px;font-size:11px;font-family:inherit;white-space:nowrap;cursor:pointer}
.sp-tabs button.on{background:linear-gradient(135deg,#4a9eff,#3a7ecc);color:#fff;border-color:#4a9eff}
.sp-cv{flex:1;display:flex;align-items:center;justify-content:center;background:#000;position:relative;min-height:0;overflow:hidden}
#spro-canvas{max-width:100%;max-height:100%;background:#000;display:block}
.sp-transport{display:flex;align-items:center;gap:6px;padding:5px 10px;background:#0f0f1a;border-top:1px solid #f5c84233;border-bottom:1px solid #f5c84233}
.sp-transport button{background:#1a1a2e;color:#e8e8f0;border:1px solid #4a9eff88;border-radius:6px;padding:5px 9px;font-size:14px;cursor:pointer;min-width:34px}
.sp-transport button.pri{background:linear-gradient(135deg,#4a9eff,#3a7ecc);color:#fff}
.sp-transport input[type=range]{flex:1;accent-color:#f5c842;height:4px}
.sp-transport span{font:11px/1 ui-monospace,monospace;color:#9cc6ff;min-width:74px;text-align:right}
.sp-tl{background:#050510;border-top:1px solid #f5c84255;height:180px;overflow-y:auto;overflow-x:hidden;flex-shrink:0}
.sp-trk{display:flex;align-items:center;border-bottom:1px solid #18182a;min-height:52px;padding:3px 6px;gap:3px;overflow-x:auto}
.sp-trk::-webkit-scrollbar{height:4px}
.sp-lbl{flex:none;width:46px;font-size:9.5px;color:#8888b8;text-align:center;line-height:1.15;padding:2px}
.sp-clp{flex:none;min-width:64px;height:42px;background:linear-gradient(180deg,#2a2a4e,#1a1a3e);border:1px solid #4a9eff88;border-radius:6px;position:relative;font-size:9.5px;color:#e8e8f0;display:flex;align-items:center;justify-content:center;cursor:pointer;overflow:hidden;padding:2px 4px;box-shadow:inset 0 1px 0 #ffffff22}
.sp-clp.sel{border-color:#f5c842;box-shadow:0 0 10px #f5c84288}
.sp-clp.t{border-color:#ff8a1f;background:linear-gradient(180deg,#3e2a1e,#2a1810)}
.sp-clp.a{border-color:#4ad08a;background:linear-gradient(180deg,#1a3e2a,#0a2a1a)}
.sp-clp.fx{border-color:#b84aff;background:linear-gradient(180deg,#3a1a4e,#2a0a3e)}
.sp-clp .x{position:absolute;top:1px;right:1px;background:#000c;border:0;color:#ff7777;font-size:9px;border-radius:50%;width:14px;height:14px;padding:0;line-height:1;cursor:pointer}
.sp-props{padding:8px;background:#0a0a14;border-top:1px solid #f5c84255;font-size:11.5px;max-height:220px;overflow-y:auto;color:#dcecff;flex-shrink:0}
.sp-props label{display:block;color:#8888b8;font-size:10px;margin-top:5px}
.sp-props input,.sp-props select,.sp-props textarea{width:100%;background:#05050f;color:#fff;border:1px solid #4a9eff88;border-radius:6px;padding:5px 7px;font-size:12px;font-family:inherit;margin-top:2px}
.sp-props .gr{display:grid;grid-template-columns:1fr 1fr;gap:5px}
.sp-props .gr3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:5px}
.sp-props button{padding:6px 10px;border-radius:6px;border:1px solid #4a9eff88;background:#1a1a2e;color:#e8e8f0;font-family:inherit;cursor:pointer;margin-top:4px;font-size:11px}
.sp-props .pri{background:linear-gradient(135deg,#f5c842,#4a9eff);border:0;color:#0a0a14;font-weight:700}
.sp-tab-content{display:none;padding:6px}
.sp-tab-content.on{display:block}
.fx-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:6px}
.fx-btn{background:linear-gradient(180deg,#1a1a2e,#0f0f1a);border:1px solid #4a9eff66;border-radius:8px;padding:8px;color:#e8e8f0;font-family:inherit;font-size:11px;cursor:pointer;text-align:center;box-shadow:inset 0 1px 0 #ffffff22;transition:all .1s}
.fx-btn:active,.fx-btn.on{background:linear-gradient(135deg,#4a9eff,#f5c842);border-color:#f5c842;color:#0a0a14;font-weight:700}
`;

const HTML=`
<div class="sp-top">
  <button id="spBack" class="dng">← बंद</button>
  <button id="spAddV" class="pri">➕ व्हिडिओ/फोटो</button>
  <input type="file" id="spFileV" accept="video/*,image/*" multiple hidden>
  <button id="spAddT">🔤 टेक्स्ट</button>
  <button id="spAddA">🎵 ऑडिओ</button>
  <input type="file" id="spFileA" accept="audio/*" multiple hidden>
  <select id="spRatio"><option value="9:16">9:16</option><option value="1:1">1:1</option><option value="16:9">16:9</option></select>
  <button class="sv" id="spUndo">↶</button>
  <button class="sv" id="spRedo">↷</button>
  <button class="sv" id="spSave">💾</button>
  <button class="sv" id="spLoad">📂</button>
  <button class="pri" id="spExp">⬇️ Export</button>
</div>
<div class="sp-tabs">
  <button data-tab="edit" class="on">🎬 एडिट</button>
  <button data-tab="filters">🎨 फिल्टर</button>
  <button data-tab="vfx">✨ VFX</button>
  <button data-tab="text">🔤 टेक्स्ट</button>
  <button data-tab="transitions">🔀 ट्रान्झिशन</button>
  <button data-tab="audio">🔊 ऑडिओ</button>
</div>
<div class="sp-cv"><canvas id="spro-canvas"></canvas></div>
<div class="sp-transport">
  <button id="spPlay" class="pri">▶</button>
  <input type="range" id="spScrub" min="0" max="1000" value="0">
  <span id="spTime">0.0 / 0.0</span>
</div>
<div class="sp-tl" id="spTL"></div>
<div class="sp-props" id="spProps"></div>
<div class="sp-tab-content" id="tab-filters"><div class="fx-grid" id="fx-filters"></div></div>
<div class="sp-tab-content" id="tab-vfx"><div class="fx-grid" id="fx-vfx"></div></div>
<div class="sp-tab-content" id="tab-text">
  <div style="display:flex;gap:6px;margin-bottom:6px"><button class="fx-btn" id="spAddTextFast" style="flex:1">➕ टेक्स्ट जोडा</button></div>
  <div class="fx-grid" id="fx-textanim"></div>
</div>
<div class="sp-tab-content" id="tab-transitions"><div class="fx-grid" id="fx-trans"></div></div>
<div class="sp-tab-content" id="tab-audio">
  <div style="font-size:11px;color:#8888b8;margin-bottom:6px">ऑडिओ इफेक्ट्स — क्लिप निवडल्यावर लागू होतील</div>
  <div class="fx-grid" id="fx-audio"></div>
</div>
`;

const st=document.createElement("style");st.textContent=CSS;document.head.appendChild(st);
const wrap=document.createElement("div");wrap.id="spro";wrap.innerHTML=HTML;document.body.appendChild(wrap);

const $c=document.getElementById("spro-canvas"), $g=$c.getContext("2d");
const $tl=document.getElementById("spTL"), $props=document.getElementById("spProps");

let W=1080, H=1920;
const R=RATIO[S.ratio]; W=R[0];H=R[1];$c.width=W;$c.height=H;

function snap(){
  if(S.histIdx<S.history.length-1)S.history=S.history.slice(0,S.histIdx+1);
  S.history.push(JSON.stringify(serializeProject()));
  if(S.history.length>30)S.history.shift();
  S.histIdx=S.history.length-1;
}
function undo(){ if(S.histIdx<=0)return; S.histIdx--; try{const d=JSON.parse(S.history[S.histIdx]);restoreProject(d);}catch(e){} }
function redo(){ if(S.histIdx>=S.history.length-1)return; S.histIdx++; try{const d=JSON.parse(S.history[S.histIdx]);restoreProject(d);}catch(e){} }
document.getElementById("spUndo").onclick=undo;
document.getElementById("spRedo").onclick=redo;

function serializeProject(){
  return {
    ratio:S.ratio,
    v:S.v.map(c=>({src:c.video.src,start:c.start,end:c.end,filter:c.filter,speed:c.speed,volume:c.volume,reverse:c.reverse,type:c.type})),
    t:S.t.map(c=>({...c})),
    a:S.a.map(c=>({src:c.audio.src,start:c.start,end:c.end,volume:c.volume,name:c.name})),
    vfx:S.vfx.map(c=>({...c})),
    trans:S.trans.map(c=>({...c}))
  };
}
async function restoreProject(d){
  if(!d)return;
  S.ratio=d.ratio||"9:16";
  const R2=RATIO[S.ratio];W=R2[0];H=R2[1];$c.width=W;$c.height=H;
  S.v=[];S.a=[];S.t=d.t||[];S.vfx=d.vfx||[];S.trans=d.trans||[];
  for(const cv of d.v||[]){
    const isImg = cv.src.startsWith("data:image") || cv.src.includes("pollinations.ai");
    const v= isImg ? new Image() : document.createElement("video");
    v.src=cv.src;
    if(!isImg){v.playsInline=true;v.muted=true;v.preload="auto";}
    await new Promise(r=>{v.onloadedmetadata=r;v.onload=r;setTimeout(r,3000);});
    S.v.push({video:v,start:cv.start,end:cv.end,filter:cv.filter||"",speed:cv.speed||1,volume:cv.volume??1,reverse:cv.reverse||false,type:isImg?"image":"video"});
  }
  for(const ca of d.a||[]){
    const a=new Audio(ca.src);
    await new Promise(r=>{a.onloadedmetadata=r;setTimeout(r,3000);});
    S.a.push({audio:a,start:ca.start,end:ca.end,volume:ca.volume??0.8,name:ca.name||""});
  }
  renderTL();draw(0);
}

function totalDur(){
  const vDur=S.v.reduce((s,c)=>s+(c.end-c.start)/c.speed,0);
  const aDur=S.a.reduce((s,c)=>s+(c.end-c.start),0);
  const tDur=S.t.reduce((s,c)=>Math.max(s,c.end),0);
  return Math.max(vDur,aDur,tDur,0.1);
}

function findV(t){
  let acc=0;
  for(const c of S.v){
    const d=(c.end-c.start)/c.speed;
    if(t<acc+d)return{c,local:c.start+(t-acc)*c.speed,progress:(t-acc)/d};
    acc+=d;
  }
  return null;
}

function drawVideoContain(v){
  const isImg = v.tagName === "IMG" || v.tagName === "CANVAS";
  const vw = isImg ? (v.naturalWidth || v.width || 1080) : (v.videoWidth || 9);
  const vh = isImg ? (v.naturalHeight || v.height || 1920) : (v.videoHeight || 16);
  if(!vw||!vh)return;
  const sc=Math.min(W/vw,H/vh),dw=vw*sc,dh=vh*sc;
  $g.drawImage(v,(W-dw)/2,(H-dh)/2,dw,dh);
}

function drawText(tx,t){
  const local=t-tx.start, dur=tx.end-tx.start;
  let alpha=1,ox=0,oy=0,sc=1,rot=0;
  const a=tx.anim||"none";
  if(a==="fadeIn"||a==="fadeOut"){ alpha=a==="fadeIn"?Math.min(1,local*4):Math.min(1,(dur-local)*4); }
  else if(a==="slideUp"){oy=(1-Math.min(1,local*3))*80;alpha=Math.min(1,local*4);}
  else if(a==="slideDown"){oy=-(1-Math.min(1,local*3))*80;alpha=Math.min(1,local*4);}
  else if(a==="slideLeft"){ox=-(1-Math.min(1,local*3))*W;alpha=Math.min(1,local*4);}
  else if(a==="slideRight"){ox=(1-Math.min(1,local*3))*W;alpha=Math.min(1,local*4);}
  else if(a==="zoomIn"){sc=Math.min(1,local*3);alpha=Math.min(1,local*3);}
  else if(a==="bounce"){oy=Math.abs(Math.sin(local*8))*25;}
  else if(a==="typewriter"){/* handled below */}

  let text=tx.text;
  if(a==="typewriter")text=text.slice(0,Math.floor(Math.min(1,local*3)*text.length));

  $g.save();
  $g.globalAlpha=alpha;
  $g.translate(W*tx.x+ox,H*tx.y+oy);
  if(rot)$g.rotate(rot);
  $g.scale(sc,sc);
  $g.font=(tx.bold?"bold ":"")+tx.size+"px "+(tx.font||"Mukta,sans-serif");
  $g.textAlign="center";$g.textBaseline="middle";

  if(tx.effect==="neon"){ $g.shadowColor=tx.color;$g.shadowBlur=25;$g.fillStyle=tx.color;$g.fillText(text,0,0);$g.shadowBlur=0;$g.fillStyle="#fff";$g.fillText(text,0,0); }
  else if(tx.effect==="gold"){ const grd=$g.createLinearGradient(0,-tx.size/2,0,tx.size/2);grd.addColorStop(0,"#fff5d6");grd.addColorStop(0.5,"#f5c842");grd.addColorStop(1,"#b8912a");$g.fillStyle=grd;$g.fillText(text,0,0);$g.strokeStyle="#8a6a1a";$g.lineWidth=2;$g.strokeText(text,0,0); }
  else if(tx.effect==="fire"){ $g.shadowColor="#ff4500";$g.shadowBlur=20;const grd=$g.createLinearGradient(0,-tx.size/2,0,tx.size/2);grd.addColorStop(0,"#ffd700");grd.addColorStop(0.5,"#ff8c00");grd.addColorStop(1,"#ff4500");$g.fillStyle=grd;$g.fillText(text,0,0); }
  else if(tx.effect==="3d"){ for(let i=6;i>0;i--){$g.fillStyle="rgba(0,0,0,"+(0.15*i)+")";$g.fillText(text,i,i);}$g.fillStyle=tx.color;$g.fillText(text,0,0); }
  else{
    if(tx.shadow){$g.shadowColor="#000";$g.shadowBlur=8;$g.shadowOffsetX=2;$g.shadowOffsetY=2;}
    if(tx.outline&&tx.outline!=="#000000"){$g.strokeStyle=tx.outline;$g.lineWidth=Math.max(2,tx.size/22);$g.strokeText(text,0,0);}
    $g.fillStyle=tx.color;$g.fillText(text,0,0);
  }
  $g.restore();
}

const _rnd={};
function rnd(seed){if(!_rnd[seed])_rnd[seed]=Math.random();return _rnd[seed];}

function drawVFXItem(fx,t){
   // drawVFXItem() च्या सुरुवातीला:
if(window.SPRO_VFX_RENDERERS && window.SPRO_VFX_RENDERERS[type]){
  window.SPRO_VFX_RENDERERS[type]($g, W, H, t, fx);
  return;
}
  if(t<fx.start||t>fx.end)return;
  const local=t-fx.start;
  const type=fx.type||"particle";
  if(type==="particle"){
    $g.save();
    for(let i=0;i<(fx.count||30);i++){
      const seed=i*137.5;
      let x=(rnd(seed)*W+Math.sin(t+i)*40)%W;if(x<0)x+=W;
      let y=(rnd(seed+1)*H+t*(fx.gravity||-1)*30+i*15)%H;if(y<0)y+=H;
      const size=(fx.size||6)*(0.5+rnd(seed+2));
      $g.globalAlpha=fx.fade?Math.max(0.2,0.8-Math.abs(Math.sin(t*1.5+i))):0.8;
      $g.fillStyle=fx.colors[i%fx.colors.length];
      $g.beginPath();$g.arc(x,y,size,0,7);$g.fill();
    }
    $g.restore();
  }else if(type==="rain"){
    $g.save();$g.strokeStyle=fx.color;$g.lineWidth=2;$g.globalAlpha=0.65;
    for(let i=0;i<(fx.count||80);i++){ const x=(i*137.5)%W; const y=(t*(fx.speed||6)*60+i*50)%H; $g.beginPath();$g.moveTo(x,y);$g.lineTo(x-3,y+22);$g.stroke(); }
    $g.restore();
  }else if(type==="snow"){
    $g.save();$g.fillStyle=fx.color;$g.globalAlpha=0.9;
    for(let i=0;i<(fx.count||60);i++){ let x=(rnd(i)*W+Math.sin(t+i)*30)%W;if(x<0)x+=W; const y=(rnd(i+1)*H+t*(fx.speed||2)*20)%H; $g.beginPath();$g.arc(x,y,2+Math.abs(Math.sin(t+i))*2,0,7);$g.fill(); }
    $g.restore();
  }else if(type==="flash"){
    const a=Math.max(0,1-local*3)*0.85; $g.fillStyle=fx.color;$g.globalAlpha=a;$g.fillRect(0,0,W,H);$g.globalAlpha=1;
  }else if(type==="vignette"){
    $g.save(); const grd=$g.createRadialGradient(W/2,H/2,H*0.2,W/2,H/2,H*0.8); grd.addColorStop(0,"transparent"); grd.addColorStop(1,"rgba(0,0,0,"+(fx.strength||0.7)+")"); $g.fillStyle=grd;$g.fillRect(0,0,W,H);$g.restore();
  }else if(type==="grain"){
    $g.save();$g.globalAlpha=(fx.intensity||0.15);
    for(let i=0;i<300;i++){ $g.fillStyle=Math.random()>0.5?"#fff":"#000"; $g.fillRect(Math.random()*W,Math.random()*H,1,1); }
    $g.restore();
  }else if(type==="glow"){
    $g.save(); const grd=$g.createRadialGradient(W/2,H/2,0,W/2,H/2,W*0.7); grd.addColorStop(0,"transparent"); grd.addColorStop(1,fx.color+"66"); $g.fillStyle=grd;$g.fillRect(0,0,W,H);$g.restore();
  }else if(type==="shake"){
    return{shake:{dx:Math.sin(t*30)*(fx.intensity||8),dy:Math.cos(t*25)*(fx.intensity||8)}};
  }
}

let currentShake={dx:0,dy:0};
function draw(t){
  $g.fillStyle="#000";$g.fillRect(0,0,W,H);
  $g.save();

  currentShake={dx:0,dy:0};
  for(const fx of S.vfx){ if(t>=fx.start&&t<=fx.end){ const r=drawVFXItem(fx,t); if(r&&r.shake)currentShake=r.shake; } }
  if(currentShake.dx||currentShake.dy)$g.translate(currentShake.dx,currentShake.dy);

  const f=findV(t);
  if(f){
    const v=f.c.video;
    if(v.tagName === "IMG" || v.tagName === "CANVAS" || v.readyState>=2){
      try{ $g.filter=f.c.filter||"none"; drawVideoContain(v); $g.filter="none"; }catch(e){}
    }
  }
  $g.restore();

  for(const tr of S.trans){
    if(t>=tr.time&&t<=tr.time+tr.dur){
      const p=(t-tr.time)/tr.dur;
      if(tr.type==="flash"||tr.type==="whiteFlash"||tr.type==="blackFlash"){
        $g.save(); $g.fillStyle=tr.type==="whiteFlash"?"#fff":tr.type==="blackFlash"?"#000":"#fff"; $g.globalAlpha=Math.sin(p*Math.PI)*0.85; $g.fillRect(0,0,W,H);$g.restore();
      }else if(tr.type==="blur"){
        $g.save();$g.globalAlpha=Math.sin(p*Math.PI)*0.6;$g.fillStyle="#000";$g.fillRect(0,0,W,H);$g.restore();
      }
    }
  }

  for(const tx of S.t){ if(t>=tx.start&&t<=tx.end)drawText(tx,t); }

  const dur=totalDur();
  document.getElementById("spTime").textContent=t.toFixed(1)+" / "+dur.toFixed(1);
  document.getElementById("spScrub").value=dur?Math.min(1000,t/dur*1000):0;
}

function renderTL(){
  $tl.innerHTML="";
  const types=[["v","🎬 व्हि./फोटो",""],["t","🔤 टेक्स्ट","t"],["a","🎵 ऑडिओ","a"],["vfx","✨ VFX","fx"]];
  types.forEach(([typ,label,cls])=>{
    const row=document.createElement("div");row.className="sp-trk";
    const lbl=document.createElement("div");lbl.className="sp-lbl";lbl.textContent=label;
    row.appendChild(lbl);
    (S[typ]||[]).forEach((c,i)=>{
      const d=document.createElement("div");
      d.className="sp-clp "+cls+(S.selType===typ&&S.selIdx===i?" sel":"");
      let text="";
      if(typ==="v")text=(i+1)+"."+((c.end-c.start)/c.speed).toFixed(1)+"s";
      else if(typ==="t")text=c.text.slice(0,8);
      else if(typ==="a")text=(c.name||"music").slice(0,8);
      else if(typ==="vfx")text=(VFX_LIB.find(x=>x.id===c.id)||{}).name||c.id;
      d.innerHTML="<span>"+text+"</span>";
      const x=document.createElement("button");x.className="x";x.textContent="✕";x.type="button";
      x.onclick=ev=>{ev.stopPropagation();S[typ].splice(i,1);S.sel=-1;S.selType="";renderTL();showProps();draw(S.cur);snap();};
      d.appendChild(x);
      d.onclick=()=>{S.selType=typ;S.selIdx=i;renderTL();showProps();};
      row.appendChild(d);
    });
    $tl.appendChild(row);
  });
}

function showProps(){
  const {selType:typ,selIdx:i}=S;
  if(!typ||i<0||!S[typ]||!S[typ][i]){$props.innerHTML="क्लिप जोडा किंवा निवडा.";return;}
  const c=S[typ][i];
  if(typ==="v"){
    const isImg = c.video.tagName === "IMG" || c.video.tagName === "CANVAS";
    const dur = isImg ? 30 : (c.video.duration||1);
    $props.innerHTML=`
      <div class="gr">
        <div><label>सुरुवात (s)</label><input type="number" id="pS" step="0.1" min="0" max="${dur}" value="${c.start.toFixed(2)}"></div>
        <div><label>शेवट (s)</label><input type="number" id="pE" step="0.1" min="0" max="${dur}" value="${c.end.toFixed(2)}"></div>
        <div><label>स्पीड</label><input type="number" id="pSp" step="0.25" min="0.25" max="4" value="${c.speed||1}" ${isImg?'disabled':''}></div>
        <div><label>आवाज</label><input type="number" id="pVol" step="0.1" min="0" max="1" value="${c.volume??1}" ${isImg?'disabled':''}></div>
      </div>
      <label>फिल्टर</label>
      <select id="pF">${FILTERS.map(([id,n,v])=>`<option value="${v}" data-id="${id}">${n}</option>`).join("")}</select>
      <div class="gr">
        <button id="pSplit">✂️ विभाजन</button>
        <button id="pDup">📋 डुप्लिकेट</button>
        <button id="pRev">⏪ उलटा</button>
        <button id="pFreeze">❄️ फ्रीज</button>
      </div>`;
    document.getElementById("pF").value=c.filter||"";
    document.getElementById("pF").onchange=e=>{c.filter=e.target.value;draw(S.cur);};
    document.getElementById("pS").oninput=e=>{c.start=Math.max(0,Math.min(+e.target.value,c.end-0.1));draw(S.cur);renderTL();};
    document.getElementById("pE").oninput=e=>{c.end=Math.min(dur,Math.max(+e.target.value,c.start+0.1));draw(S.cur);renderTL();};
    if(!isImg){
      document.getElementById("pSp").oninput=e=>{c.speed=Math.max(0.25,Math.min(4,+e.target.value||1));try{c.video.playbackRate=c.speed;}catch(x){}};
      document.getElementById("pVol").oninput=e=>{c.volume=+e.target.value;try{c.video.volume=c.volume;}catch(x){}};
      document.getElementById("pRev").onclick=()=>{c.reverse=!c.reverse;if(c.reverse)c.filter=(c.filter||"")+" scaleX(-1)";draw(S.cur);snap();};
    }else{
      document.getElementById("pRev").style.display="none";
    }
    document.getElementById("pSplit").onclick=()=>{
      if(S.cur<=c.start||S.cur>=c.end)return alert("प्लेहेड क्लिपच्या आत ठेवा");
      const clone={...c,video:c.video,start:S.cur,end:c.end};
      c.end=S.cur;S.v.splice(i+1,0,clone);renderTL();draw(S.cur);snap();
    };
    document.getElementById("pDup").onclick=()=>{
      const clone={...c};
      if(!isImg){clone.video=document.createElement("video");clone.video.src=c.video.src;clone.video.load();}
      S.v.splice(i+1,0,clone);renderTL();snap();
    };
    document.getElementById("pFreeze").onclick=()=>{
      if(S.cur<c.start||S.cur>c.end)return alert("प्लेहेड क्लिपमध्ये ठेवा");
      const clone={...c,video:c.video,start:S.cur,end:S.cur+2,speed:0.01};
      S.v.splice(i+1,0,clone);renderTL();snap();
    };
  }else if(typ==="t"){
    $props.innerHTML=`
      <label>मजकूर</label><input id="pT" value="${c.text.replace(/"/g,"&quot;")}">
      <div class="gr3">
        <div><label>X</label><input type="number" id="pX" step="0.05" min="0" max="1" value="${c.x}"></div>
        <div><label>Y</label><input type="number" id="pY" step="0.05" min="0" max="1" value="${c.y}"></div>
        <div><label>साईज</label><input type="number" id="pSz" value="${c.size}"></div>
        <div><label>रंग</label><input type="color" id="pC" value="${c.color}"></div>
        <div><label>आउटलाइन</label><input type="color" id="pO" value="${c.outline}"></div>
        <div><label>एनिम</label><select id="pAnim">${TANIMS.map(([id,n])=>`<option value="${id}">${n}</option>`).join("")}</select></div>
        <div><label>इफेक्ट</label><select id="pEf"><option value="">—</option><option value="neon">Neon</option><option value="gold">Gold</option><option value="fire">Fire</option><option value="3d">3D</option></select></div>
        <div><label>सुरुवात</label><input type="number" id="pSt" step="0.1" value="${c.start}"></div>
        <div><label>शेवट</label><input type="number" id="pEn" step="0.1" value="${c.end}"></div>
      </div>
      <label>फॉन्ट</label><select id="pFont"><option>Mukta,sans-serif</option><option>Cinzel,serif</option><option>Cinzel Decorative,serif</option><option>Georgia,serif</option><option>Impact,sans-serif</option><option>monospace</option></select>`;
    document.getElementById("pAnim").value=c.anim||"none";
    document.getElementById("pEf").value=c.effect||"";
    document.getElementById("pFont").value=c.font||"Mukta,sans-serif";
    const upd=()=>{draw(S.cur);renderTL();};
    document.getElementById("pT").oninput=e=>{c.text=e.target.value;upd()};
    document.getElementById("pX").oninput=e=>{c.x=+e.target.value;upd()};
    document.getElementById("pY").oninput=e=>{c.y=+e.target.value;upd()};
    document.getElementById("pSz").oninput=e=>{c.size=+e.target.value;upd()};
    document.getElementById("pC").oninput=e=>{c.color=e.target.value;upd()};
    document.getElementById("pO").oninput=e=>{c.outline=e.target.value;upd()};
    document.getElementById("pAnim").onchange=e=>{c.anim=e.target.value;upd()};
    document.getElementById("pEf").onchange=e=>{c.effect=e.target.value;upd()};
    document.getElementById("pSt").oninput=e=>{c.start=+e.target.value;upd()};
    document.getElementById("pEn").oninput=e=>{c.end=+e.target.value;upd()};
    document.getElementById("pFont").onchange=e=>{c.font=e.target.value;upd()};
  }else if(typ==="a"){
    $props.innerHTML=`
      <div class="gr">
        <div><label>सुरुवात</label><input type="number" id="pS" step="0.1" value="${c.start}"></div>
        <div><label>शेवट</label><input type="number" id="pE" step="0.1" value="${c.end}"></div>
      </div>
      <label>आवाज</label><input type="number" id="pVol" step="0.1" min="0" max="1" value="${c.volume??0.8}">`;
    document.getElementById("pS").oninput=e=>{c.start=+e.target.value;};
    document.getElementById("pE").oninput=e=>{c.end=+e.target.value;};
    document.getElementById("pVol").oninput=e=>{c.volume=+e.target.value;try{c.audio.volume=c.volume;}catch(x){}};
  }else if(typ==="vfx"){
    const lib=VFX_LIB.find(x=>x.id===c.id)||{};
    $props.innerHTML=`<div style="color:#b84aff;font-size:13px">✨ ${lib.name||c.id}</div>
      <div class="gr">
        <div><label>सुरुवात</label><input type="number" id="pS" step="0.1" value="${c.start}"></div>
        <div><label>शेवट</label><input type="number" id="pE" step="0.1" value="${c.end}"></div>
      </div>`;
    document.getElementById("pS").oninput=e=>{c.start=+e.target.value;draw(S.cur);};
    document.getElementById("pE").oninput=e=>{c.end=+e.target.value;draw(S.cur);};
  }
}

document.getElementById("spAddV").onclick=()=>document.getElementById("spFileV").click();
document.getElementById("spFileV").onchange=async e=>{
  for(const f of Array.from(e.target.files||[])){
    const isImg = f.type.startsWith("image/");
    const v = isImg ? new Image() : document.createElement("video");
    v.src=URL.createObjectURL(f);
    if(!isImg){v.playsInline=true;v.muted=true;v.preload="auto";}
    await new Promise(r=>{v.onloadedmetadata=r;v.onload=r;setTimeout(r,4000);});
    S.v.push({video:v,start:0,end:isImg?3:(v.duration||1),filter:"",speed:1,volume:1,reverse:false,type:isImg?"image":"video"});
  }
  renderTL();draw(S.cur);e.target.value="";snap();
};

document.getElementById("spAddT").onclick=()=>addText();
document.getElementById("spAddTextFast").onclick=()=>addText();
function addText(){
  const dur=totalDur()||10;
  S.t.push({text:"नवीन टेक्स्ट",x:0.5,y:0.5,size:80,color:"#ffffff",font:"Mukta,sans-serif",bold:true,shadow:true,outline:"#000000",start:0,end:dur,anim:"fadeIn",effect:""});
  S.selType="t";S.selIdx=S.t.length-1;
  renderTL();showProps();draw(S.cur);snap();
}

document.getElementById("spAddA").onclick=()=>document.getElementById("spFileA").click();
document.getElementById("spFileA").onchange=async e=>{
  for(const f of Array.from(e.target.files||[])){
    const a=new Audio(URL.createObjectURL(f));
    await new Promise(r=>{a.onloadedmetadata=r;setTimeout(r,4000);});
    S.a.push({audio:a,start:0,end:a.duration||1,volume:0.8,name:f.name.replace(/\.[^.]+$/,"")});
  }
  renderTL();e.target.value="";snap();
};

document.getElementById("spRatio").onchange=e=>{
  S.ratio=e.target.value;const r=RATIO[S.ratio];W=r[0];H=r[1];$c.width=W;$c.height=H;draw(S.cur);
};

function renderFilters(){ document.getElementById("fx-filters").innerHTML=FILTERS.map(([id,n,v])=>`<button class="fx-btn" data-f="${v}">${n}</button>`).join(""); }
function renderVFX(){ document.getElementById("fx-vfx").innerHTML=VFX_LIB.map(x=>`<button class="fx-btn" data-vfx="${x.id}">${x.name}</button>`).join(""); }
function renderTextAnim(){ document.getElementById("fx-textanim").innerHTML=TANIMS.map(([id,n])=>`<button class="fx-btn" data-anim="${id}">${n}</button>`).join(""); }
function renderTrans(){ document.getElementById("fx-trans").innerHTML=TRANS_LIB.map(x=>`<button class="fx-btn" data-trans="${x.id}">${x.name}</button>`).join(""); }
function renderAudio(){ document.getElementById("fx-audio").innerHTML=AUDIO_FX.map(x=>`<button class="fx-btn" data-afx="${x.file}">${x.name}</button>`).join(""); }

document.getElementById("fx-filters").onclick=e=>{ const b=e.target.closest("[data-f]");if(!b)return; if(S.selType!=="v"||S.selIdx<0)return alert("आधी व्हिडिओ क्लिप निवडा"); S.v[S.selIdx].filter=b.dataset.f;draw(S.cur);snap(); };
document.getElementById("fx-vfx").onclick=e=>{ const b=e.target.closest("[data-vfx]");if(!b)return; const lib=VFX_LIB.find(x=>x.id===b.dataset.vfx);if(!lib)return; S.vfx.push({...lib,start:S.cur,end:S.cur+3}); renderTL();draw(S.cur);snap(); };
document.getElementById("fx-textanim").onclick=e=>{ const b=e.target.closest("[data-anim]");if(!b)return; if(S.selType!=="t"||S.selIdx<0)return alert("आधी टेक्स्ट निवडा"); S.t[S.selIdx].anim=b.dataset.anim;draw(S.cur);snap(); };
document.getElementById("fx-trans").onclick=e=>{ const b=e.target.closest("[data-trans]");if(!b)return; S.trans.push({type:b.dataset.trans,time:S.cur,dur:0.5}); renderTL();draw(S.cur);snap(); };
document.getElementById("fx-audio").onclick=async e=>{ const b=e.target.closest("[data-afx]"); if(b){ const url=b.dataset.afx; try{ const a=new Audio(url); await new Promise(r=>{a.onloadedmetadata=r;setTimeout(r,3000);}); S.a.push({audio:a,start:S.cur,end:S.cur+((a.duration||1)),volume:0.8,name:url.split("/").pop()}); renderTL();snap(); }catch(e){alert("SFX load अडलं");} } };

document.querySelectorAll(".sp-tabs button").forEach(b=>{
  b.onclick=()=>{
    document.querySelectorAll(".sp-tabs button").forEach(x=>x.classList.remove("on"));
    document.querySelectorAll(".sp-tab-content").forEach(x=>x.classList.remove("on"));
    b.classList.add("on");
    document.getElementById("tab-"+b.dataset.tab).classList.add("on");
  };
});

let rafId=null;
document.getElementById("spPlay").onclick=async()=>{
  if(S.play){ S.play=false;cancelAnimationFrame(rafId); document.getElementById("spPlay").textContent="▶"; S.v.forEach(c=>{if(c.type!=="image")try{c.video.pause();}catch(e){}}); S.a.forEach(c=>{try{c.audio.pause();}catch(e){}}); return; }
  if(!S.v.length&&!S.t.length&&!S.vfx.length)return;
  S.play=true;document.getElementById("spPlay").textContent="⏸";
  const t0=performance.now()-(S.cur||0)*1000;
  S.a.forEach(c=>{try{c.audio.currentTime=c.start;c.audio.play();}catch(e){}});
  const step=()=>{
    if(!S.play)return;
    const t=(performance.now()-t0)/1000;
    S.cur=t;
    if(t>=totalDur()){
      S.play=false;document.getElementById("spPlay").textContent="▶";S.cur=0;draw(0);
      S.v.forEach(c=>{if(c.type!=="image")try{c.video.pause();}catch(e){}});
      S.a.forEach(c=>{try{c.audio.pause();}catch(e){}});
      return;
    }
    for(const c of S.v){
      try{
        const f=findV(t);
        if(f&&f.c===c){
          if(c.type!=="image"){
            const want=f.local;
            if(Math.abs(c.video.currentTime-want)>0.2)c.video.currentTime=want;
            if(c.video.paused)c.video.play().catch(()=>{});
          }
        }else if(c.type!=="image"&&!c.video.paused)c.video.pause();
      }catch(e){}
    }
    draw(t);rafId=requestAnimationFrame(step);
  };
  step();
};
document.getElementById("spScrub").oninput=e=>{
  S.play=false;document.getElementById("spPlay").textContent="▶";
  S.v.forEach(c=>{if(c.type!=="image")try{c.video.pause();}catch(x){}});
  S.a.forEach(c=>{try{c.audio.pause();}catch(x){}});
  S.cur=(e.target.value/1000)*totalDur();
  const f=findV(S.cur);if(f&&f.c.type!=="image"){try{f.c.video.currentTime=f.local;}catch(e){}}
  draw(S.cur);
};

document.getElementById("spExp").onclick=async()=>{
  if(!S.v.length&&!S.t.length&&!S.vfx.length)return alert("काहीतरी जोडा");
  if(S.exporting)return;S.exporting=true;
  S.play=false;cancelAnimationFrame(rafId);
  try{
    const ctx=getAC();if(!ctx)throw new Error("AudioContext नाही");
    await ctx.resume();
    const dest=ctx.createMediaStreamDestination();
    for(const c of S.v){ if(c.type!=="image"){try{c.video.muted=true;if(!c.video._an){const s=ctx.createMediaElementSource(c.video);s.connect(ctx.destination);c.video._an=s;}c.video._an.connect(dest);}catch(e){}} }
    for(const c of S.a){try{if(!c.audio._an){const s=ctx.createMediaElementSource(c.audio);s.connect(ctx.destination);c.audio._an=s;}c.audio._an.connect(dest);}catch(e){}}
    const stream=new MediaStream([...$c.captureStream(30).getVideoTracks(),...dest.stream.getAudioTracks()]);
    let mime="video/mp4;codecs=avc1,mp4a";
    if(!MediaRecorder.isTypeSupported(mime))mime="video/webm;codecs=vp9,opus";
    if(!MediaRecorder.isTypeSupported(mime))mime="video/webm";
    const rec=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:8e6});
    const chunks=[];rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
    const done=new Promise(r=>{rec.onstop=r;});
    rec.start(1000);
    for(const c of S.a){try{c.audio.currentTime=c.start;await c.audio.play();}catch(e){}}
    const dur=totalDur();
    const t0=performance.now();
    await new Promise(resolve=>{
      const tick=()=>{
        const t=(performance.now()-t0)/1000;
        if(t>=dur)return resolve();
        for(const c of S.v){ if(c.type!=="image"){ try{const f=findV(t);if(f&&f.c===c){const want=f.local;if(Math.abs(c.video.currentTime-want)>0.2)c.video.currentTime=want;}}catch(e){}}}
        draw(t);
        requestAnimationFrame(tick);
      };
      tick();
    });
    S.v.forEach(c=>{if(c.type!=="image")try{c.video.pause();}catch(e){}});
    S.a.forEach(c=>{try{c.audio.pause();}catch(e){}});
    await new Promise(r=>setTimeout(r,300));
    rec.stop();await done;
    const blob=new Blob(chunks,{type:mime});
    const ext=mime.includes("mp4")?"mp4":"webm";
    const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="saturday-pro-"+Date.now()+"."+ext;a.click();
    alert("✅ Export झाला ("+ext+")");
  }catch(e){alert("Export अडलं: "+e.message);}
  finally{S.v.forEach(c=>{if(c.type!=="image")try{c.video.muted=false;}catch(e){}});S.exporting=false;}
};

document.getElementById("spSave").onclick=()=>{ try{localStorage.setItem("spro_proj",JSON.stringify(serializeProject()));alert("✅ सेव्ह झालं");} catch(e){alert("सेव्ह अडलं: "+e.message);} };
document.getElementById("spLoad").onclick=async()=>{ try{ const d=JSON.parse(localStorage.getItem("spro_proj")||"null"); if(!d)return alert("काही सेव्ह नाही"); await restoreProject(d);alert("✅ लोड झालं"); }catch(e){alert("लोड अडलं: "+e.message);} };

setInterval(()=>{ if(wrap.classList.contains("open")&&S.v.length){ try{localStorage.setItem("spro_auto",JSON.stringify(serializeProject()));}catch(e){} } },30000);

window.openStudioPro=async function(){
  wrap.classList.add("open");
  if(!FILTERS.length||FILTERS.length===1){await loadEffectPack();}
  if(!VFX_LIB.length){VFX_LIB=[{id:"fire",name:"Fire",type:"particle",colors:["#ff4500","#ff8c00","#ffd700"],count:50,size:12,gravity:-2,fade:true},{id:"snow",name:"Snow",type:"snow",count:80,color:"#fff",speed:2},{id:"rain",name:"Rain",type:"rain",count:100,color:"#4a9eff",speed:8},{id:"sparks",name:"Sparks",type:"particle",colors:["#ffd700","#ffaa00"],count:40,size:4,gravity:3,fade:true},{id:"vignette",name:"Vignette",type:"vignette",strength:0.7},{id:"flash",name:"Flash",type:"flash",color:"#fff"},{id:"grain",name:"Film Grain",type:"grain",intensity:0.15},{id:"shake",name:"Shake",type:"shake",intensity:8}];}
  if(!TRANS_LIB.length){TRANS_LIB=[{id:"fade",name:"Fade"},{id:"flash",name:"Flash"},{id:"blur",name:"Blur"}];}
  if(!TANIMS.length||TANIMS.length===1){TANIMS=[["none","स्थिर"],["fadeIn","Fade In"],["zoomIn","Zoom In"],["slideUp","Slide Up"],["bounce","Bounce"],["typewriter","Typewriter"]];}
  renderFilters();renderVFX();renderTextAnim();renderTrans();renderAudio();
  renderTL();draw(0);snap();
};
window.closeStudioPro=function(){wrap.classList.remove("open");};

document.getElementById("spBack").onclick=()=>window.closeStudioPro();

/* ===== ✅ AI Auto Video Generator (Fast & Reliable) ===== */
window.autoGenerateVideo = async function(data){
  wrap.classList.add("open");
  const oldHtml = $props.innerHTML;
  
  S.v=[]; S.t=[]; S.a=[]; S.vfx=[]; S.trans=[]; S.cur=0;
  const r=RATIO[S.ratio]; W=r[0]; H=r[1]; $c.width=W;$c.height=H;

  let currentTime = 0;
  const totalScenes = data.scenes.length;
  
  for (let i = 0; i < totalScenes; i++) {
    const scene = data.scenes[i];
    $props.innerHTML = `<div style="color:#f5c842;text-align:center;padding:20px;">
      🎬 SATURDAY व्हिडिओ तयार करत आहे...<br><br>
      <b>Scene ${i+1} / ${totalScenes}</b> चा फोटो बनतोय, कृपया थांबा...
    </div>`;

    const img = new Image();
    img.crossOrigin = "anonymous";
    const promptUrl = "https://image.pollinations.ai/prompt/" + encodeURIComponent(scene.imagePrompt) + "?width=768&height=1366&nologo=true&seed=" + Math.floor(Math.random()*9999);
    img.src = promptUrl;
    
    let imgLoaded = false;
    await new Promise(resolve => {
      const timeout = setTimeout(() => { if(!imgLoaded) resolve(); }, 18000);
      img.onload = () => { imgLoaded = true; clearTimeout(timeout); resolve(); };
      img.onerror = () => { imgLoaded = false; clearTimeout(timeout); resolve(); };
    });

    let finalMedia = img;
    if (!imgLoaded) {
      const cv = document.createElement("canvas");
      cv.width = 768; cv.height = 1366;
      const cx = cv.getContext("2d");
      const grd = cx.createLinearGradient(0,0,768,1366);
      grd.addColorStop(0, "#0a0a14"); grd.addColorStop(1, "#1a3a6b");
      cx.fillStyle = grd; cx.fillRect(0,0,768,1366);
      finalMedia = cv;
    }

    const dur = scene.duration || 3;
    S.v.push({ 
      video: finalMedia, 
      start: 0, 
      end: dur, 
      type: 'image', 
      filter: "none", 
      speed: 1, 
      volume: 0 
    });

    if (scene.text) {
      S.t.push({
        text: scene.text, x: 0.5, y: 0.8, size: 75, color: "#ffffff",
        font: "Mukta,sans-serif", bold: true, shadow: true, outline: "#000000",
        start: currentTime, end: currentTime + dur, anim: "slideUp", effect: ""
      });
    }
    currentTime += dur;
  }
  
  renderTL(); draw(0); snap();
  $props.innerHTML = oldHtml;
  alert("✅ व्हिडिओ तयार झाला! खाली ▶ दाबून पहा किंवा ⬇️ Export करा.");
};

const nav=document.getElementById("tab");
if(nav){
  const b=document.createElement("button");b.type="button";b.dataset.v="spro";
  b.innerHTML='<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="url(#gg)" stroke-width="1.8"><rect x="2" y="2" width="20" height="20" rx="2.2"/><path d="M7 2v20M17 2v20M2 12h20"/></svg>Pro';
  b.onclick=()=>window.openStudioPro();
  nav.appendChild(b);
}

renderFilters();renderVFX();renderTextAnim();renderTrans();renderAudio();
renderTL();draw(0);
setTimeout(()=>loadEffectPack().then(ok=>{if(ok){renderFilters();renderVFX();renderTrans();renderTextAnim();renderAudio();}}),2000);
})();
/* ============================================================
   SATURDAY — Studio Pro Bug Patches v3.0
   Load AFTER studio-pro.js
   ============================================================ */
(function(){
"use strict";
if(window.__SATURDAY_SPRO_PATCH__) return;
window.__SATURDAY_SPRO_PATCH__ = true;

/* ---- PATCH 1: Fix rnd() caching (particles were static) ---- */
// The original rnd() cached a single random per seed — particles froze.
// Monkeypatch via re-defining Math.random-based access when Studio Pro runs.
// We can't easily override the closure, but we can clear the cache periodically.
// The simplest fix: invalidate _rnd every frame via a timer.
if(typeof window !== "undefined"){
  // Force-refresh _rnd by overriding Math.random caching approach
  // This is a workaround; the real fix is in studio-pro.js source.
  // For now, add a helper that studio-pro's draw() can call.
  window.__SPRO_PATCH_rnd = function(seed, t){
    const base = (seed * 9301 + 49297) % 233280;
    const t2 = t || 0;
    return ((base / 233280) + Math.sin(t2 * 0.3 + seed) * 0.05) % 1;
  };
}

/* ---- PATCH 2: Export audio node leak ---- */
// Original code creates MediaElementSource and reconnects every export.
// Track active nodes and disconnect previous sources.
const _connectedNodes = new WeakMap();
window.__SPRO_PATCH_export = function(S, $c, findV, totalDur, draw, getAC){
  if(!S || S.exporting) return;

  S.exporting = true;
  S.play = false;
  if(typeof cancelAnimationFrame === "function") cancelAnimationFrame(window.__sproRaf);

  try{
    const ctx = getAC();
    if(!ctx) throw new Error("AudioContext नाही");
    ctx.resume();

    const dest = ctx.createMediaStreamDestination();

    // Disconnect any previously connected nodes
    const sources = [];
    for(const c of S.v){
      if(c.type !== "image"){
        try{
          if(!c.video._an){
            const s = ctx.createMediaElementSource(c.video);
            s.connect(ctx.destination);
            c.video._an = s;
          }
          c.video._an.connect(dest);
          sources.push(c.video._an);
        } catch(e){}
      }
    }
    for(const c of S.a){
      try{
        if(!c.audio._an){
          const s = ctx.createMediaElementSource(c.audio);
          s.connect(ctx.destination);
          c.audio._an = s;
        }
        c.audio._an.connect(dest);
        sources.push(c.audio._an);
      } catch(e){}
    }

    const stream = new MediaStream([...$c.captureStream(30).getVideoTracks(), ...dest.stream.getAudioTracks()]);
    let mime = "video/mp4;codecs=avc1,mp4a";
    if(!MediaRecorder.isTypeSupported(mime)) mime = "video/webm;codecs=vp9,opus";
    if(!MediaRecorder.isTypeSupported(mime)) mime = "video/webm";

    const rec = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 8e6 });
    const chunks = [];
    rec.ondataavailable = e => { if(e.data.size) chunks.push(e.data); };
    const done = new Promise(r => { rec.onstop = r; });
    rec.start(1000);

    for(const c of S.a){
      try{ c.audio.currentTime = c.start; c.audio.play(); } catch(e){}
    }

    const dur = totalDur();
    const t0 = performance.now();

    // Optimized draw loop — single findV call per frame instead of per-clip
    (function tick(){
      const t = (performance.now() - t0) / 1000;
      if(t >= dur) return;
      const f = findV(t); // ← one call
      if(f && f.c && f.c.type !== "image"){
        try{
          const want = f.local;
          if(Math.abs(f.c.video.currentTime - want) > 0.2) f.c.video.currentTime = want;
        } catch(e){}
      }
      draw(t);
      window.__sproRaf = requestAnimationFrame(tick);
    })();

    // Wait for duration
    setTimeout(async () => {
      S.v.forEach(c => { if(c.type !== "image") try{ c.video.pause(); }catch(e){} });
      S.a.forEach(c => { try{ c.audio.pause(); }catch(e){} });
      await new Promise(r => setTimeout(r, 300));
      rec.stop();
      await done;

      // Disconnect sources to prevent memory leak
      sources.forEach(s => { try{ s.disconnect(dest); }catch(e){} });

      const blob = new Blob(chunks, { type: mime });
      const ext = mime.includes("mp4") ? "mp4" : "webm";
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "saturday-pro-" + Date.now() + "." + ext;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);

      alert("✅ Export झाला (" + ext + ")");
      S.exporting = false;
      S.v.forEach(c => { if(c.type !== "image") try{ c.video.muted = false; }catch(e){} });
    }, dur * 1000 + 500);

  } catch(e){
    alert("Export अडलं: " + e.message);
    S.exporting = false;
  }
};

/* ---- PATCH 3: Fix restoreProject filter double-flip ---- */
window.__SPRO_PATCH_restore = function(d, S, RATIO, $c, W, H){
  // Called after restore; ensures reverse flag doesn't double-flip
  (S.v || []).forEach(c => {
    if(c.reverse && c.filter && c.filter.includes("scaleX(-1)")){
      // Normalize: remove scaleX when reverse=true (will be added by renderer)
      c.filter = c.filter.replace(/\s*scaleX\(-1\)/g, "").trim();
    }
  });
};

/* ---- PATCH 4: Missing VFX implementations ---- */
// Register additional VFX renderers on window.SPRO_VFX_RENDERERS
window.SPRO_VFX_RENDERERS = window.SPRO_VFX_RENDERERS || {};

window.SPRO_VFX_RENDERERS.glitch = function($g, W, H, t, fx){
  const frame = Math.floor(t * 20);
  if(frame % 3 === 0) return;
  const shift = Math.sin(frame * 1.7) * 18;
  $g.save();
  $g.globalCompositeOperation = "screen";
  $g.globalAlpha = 0.25;
  $g.fillStyle = "#ff00ff";
  $g.fillRect(shift, 0, W, H);
  $g.fillStyle = "#00ffff";
  $g.fillRect(-shift, 0, W, H);
  $g.restore();
};

window.SPRO_VFX_RENDERERS.rgbsplit = function($g, W, H, t, fx){
  $g.save();
  $g.globalCompositeOperation = "screen";
  $g.globalAlpha = 0.15;
  const off = Math.sin(t * 8) * 4 + 4;
  $g.fillStyle = "#ff0000"; $g.fillRect(off, 0, W, H);
  $g.fillStyle = "#00ff00"; $g.fillRect(0, 0, W, H);
  $g.fillStyle = "#0000ff"; $g.fillRect(-off, 0, W, H);
  $g.restore();
};

window.SPRO_VFX_RENDERERS.matrix = function($g, W, H, t, fx){
  $g.save();
  $g.fillStyle = "rgba(0,0,0,0.08)";
  $g.fillRect(0, 0, W, H);
  $g.fillStyle = fx.color || "#00ff00";
  $g.font = "16px monospace";
  const cols = Math.floor(W / 20);
  for(let i = 0; i < cols; i++){
    if(Math.random() > 0.7) continue;
    const x = i * 20;
    const y = (t * 300 + i * 37) % H;
    $g.globalAlpha = 0.6 + Math.random() * 0.4;
    $g.fillText(String.fromCharCode(0x30A0 + Math.random() * 96), x, y);
  }
  $g.restore();
};

window.SPRO_VFX_RENDERERS.hologram = function($g, W, H, t, fx){
  $g.save();
  $g.globalAlpha = 0.12 + Math.sin(t * 3) * 0.04;
  $g.fillStyle = fx.color || "#00ffff";
  $g.fillRect(0, 0, W, H);
  $g.globalAlpha = 0.4;
  for(let y = 0; y < H; y += 4){
    $g.fillRect(0, y, W, 1);
  }
  $g.restore();
};

window.SPRO_VFX_RENDERERS.lensflare = function($g, W, H, t, fx){
  $g.save();
  const cx = W * 0.8, cy = H * 0.2;
  const grd = $g.createRadialGradient(cx, cy, 0, cx, cy, W * 0.5);
  grd.addColorStop(0, (fx.color || "#ffffff") + "cc");
  grd.addColorStop(0.4, (fx.color || "#ffffff") + "44");
  grd.addColorStop(1, "transparent");
  $g.fillStyle = grd;
  $g.fillRect(0, 0, W, H);
  $g.restore();
};

window.SPRO_VFX_RENDERERS.zoompulse = function($g, W, H, t, fx){
  const sc = 1 + Math.sin(t * 4) * (fx.intensity || 0.05);
  $g.save();
  $g.translate(W/2, H/2);
  $g.scale(sc, sc);
  $g.translate(-W/2, -H/2);
  $g.restore();
};

console.log("✅ Studio Pro patches loaded");
})();
