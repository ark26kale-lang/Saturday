/* ============================================================
   SATURDAY — Studio Pro (Multi-track Editor)
   CapCut जवळपास ५०%. Offline. VPN नको. GitHub extendable.
   ============================================================ */
(function(){
"use strict";
if(window.__SATURDAY_STUDIOPRO__)return;
window.__SATURDAY_STUDIOPRO__=true;

const RATIO={"9:16":[1080,1920],"1:1":[1080,1080],"16:9":[1920,1080]};
const S={
  v:[], t:[], a:[],       // video, text, audio tracks
  cur:0, dur:0, play:false,
  ratio:"9:16", exporting:false, sel:-1
};
let AC=null; const getAC=()=>{if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)();}catch(e){}}return AC;};

/* ---------- CSS ---------- */
const css=`
#spro{position:fixed;inset:0;background:#0a0a14;display:none;flex-direction:column;z-index:20;color:#e8e8f0;font-family:Mukta,system-ui,sans-serif}
#spro.open{display:flex}
.sp-bar{display:flex;gap:6px;padding:8px;background:linear-gradient(180deg,#1a1a2e,#0f0f1a);border-bottom:1px solid #f5c84255;flex-wrap:wrap;align-items:center}
.sp-bar button,.sp-bar select,.sp-bar input{background:#0a0a14;color:#e8e8f0;border:1px solid #4a9eff88;border-radius:10px;padding:6px 10px;font-size:12px;font-family:inherit;box-shadow:inset 0 1px 0 #ffffff22,0 2px 6px #000a}
.sp-bar .pri{background:linear-gradient(135deg,#f5c842,#4a9eff);border:0;font-weight:800;color:#0a0a14}
.sp-bar .sv{background:linear-gradient(135deg,#4a9eff,#3a7ecc);border:0;color:#fff}
.sp-cv{flex:1;display:flex;align-items:center;justify-content:center;background:#000;position:relative;min-height:0;overflow:hidden}
#spro-canvas{max-width:100%;max-height:100%;background:#000;display:block}
.sp-transport{display:flex;align-items:center;gap:8px;padding:6px 12px;background:#0f0f1a;border-top:1px solid #f5c84233;border-bottom:1px solid #f5c84233}
.sp-transport button{background:#1a1a2e;color:#e8e8f0;border:1px solid #4a9eff88;border-radius:8px;padding:6px 10px;font-size:16px;cursor:pointer}
.sp-transport button.pri{background:linear-gradient(135deg,#4a9eff,#3a7ecc);color:#fff}
.sp-transport input[type=range]{flex:1;accent-color:#f5c842}
.sp-transport span{font:12px/1 ui-monospace,monospace;color:#9cc6ff;min-width:70px;text-align:right}
.sp-tl{background:#050510;border-top:1px solid #f5c84255;height:170px;overflow-y:auto;overflow-x:hidden}
.sp-trk{display:flex;align-items:center;border-bottom:1px solid #22224a;min-height:50px;padding:4px 6px;gap:4px}
.sp-lbl{flex:none;width:44px;font-size:10.5px;color:#8888b8;text-align:center;line-height:1.2}
.sp-trk video,.sp-trk audio{display:none}
.sp-clp{flex:none;min-width:60px;height:40px;background:linear-gradient(180deg,#2a2a4e,#1a1a3e);border:1px solid #4a9eff88;border-radius:6px;position:relative;font-size:10px;color:#e8e8f0;display:flex;align-items:center;justify-content:center;cursor:pointer;overflow:hidden;padding:2px 4px;box-shadow:inset 0 1px 0 #ffffff22}
.sp-clp.sel{border-color:#f5c842;box-shadow:0 0 12px #f5c84288}
.sp-clp.t{border-color:#ff8a1f;background:linear-gradient(180deg,#3e2a1e,#2a1810)}
.sp-clp.a{border-color:#4ad08a;background:linear-gradient(180deg,#1a3e2a,#0a2a1a)}
.sp-clp .x{position:absolute;top:1px;right:1px;background:#000c;border:0;color:#ff7777;font-size:10px;border-radius:50%;width:14px;height:14px;padding:0;line-height:1;cursor:pointer}
.sp-props{padding:8px;background:#0a0a14;border-top:1px solid #f5c84255;font-size:12px;max-height:200px;overflow-y:auto;color:#dcecff}
.sp-props label{display:block;color:#8888b8;font-size:10.5px;margin-top:6px}
.sp-props input,.sp-props select,.sp-props textarea{width:100%;background:#05050f;color:#fff;border:1px solid #4a9eff88;border-radius:6px;padding:5px 7px;font-size:12px;font-family:inherit;margin-top:2px}
.sp-props .gr{display:grid;grid-template-columns:1fr 1fr;gap:6px}
.sp-props .gr3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px}
.sp-props button{padding:6px 10px;border-radius:6px;border:1px solid #4a9eff88;background:#1a1a2e;color:#e8e8f0;font-family:inherit;cursor:pointer;margin-top:4px}
.sp-props .pri{background:linear-gradient(135deg,#f5c842,#4a9eff);border:0;color:#0a0a14;font-weight:700}
`;

/* ---------- HTML ---------- */
const html=`
<div class="sp-bar">
  <button id="spBack">← बंद</button>
  <button id="spAddV">➕ व्हिडिओ</button>
  <input type="file" id="spFileV" accept="video/*" multiple hidden>
  <button id="spAddT">🔤 टेक्स्ट</button>
  <button id="spAddA">🎵 ऑडिओ</button>
  <input type="file" id="spFileA" accept="audio/*" multiple hidden>
  <select id="spRatio"><option value="9:16">9:16</option><option value="1:1">1:1</option><option value="16:9">16:9</option></select>
  <button class="sv" id="spSave">💾 सेव्ह</button>
  <button class="sv" id="spLoad">📂 लोड</button>
  <button class="pri" id="spExp">⬇️ Export</button>
</div>
<div class="sp-cv"><canvas id="spro-canvas"></canvas></div>
<div class="sp-transport">
  <button id="spPlay" class="pri">▶</button>
  <input type="range" id="spScrub" min="0" max="1000" value="0">
  <span id="spTime">0.0 / 0.0</span>
</div>
<div class="sp-tl" id="spTL"></div>
<div class="sp-props" id="spProps">क्लिप जोडा किंवा निवडा.</div>
`;

/* ---------- Mount ---------- */
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
const wrap=document.createElement("div");wrap.id="spro";wrap.innerHTML=html;document.body.appendChild(wrap);

const $c=document.getElementById("spro-canvas"), $g=$c.getContext("2d");
const $tl=document.getElementById("spTL"), $props=document.getElementById("spProps");
const R=RATIO[S.ratio];

/* ---------- Filters (20) ---------- */
const FILTERS=[
  ["none","— काही नाही —",""],
  ["तेजस्वी","तेजस्वी","brightness(1.15) contrast(1.08)"],
  ["रंगीत","रंगीत","saturate(1.5)"],
  ["गडद रंग","गडद रंग","saturate(2) contrast(1.1)"],
  ["काळा-पांढरा","काळा-पांढरा","grayscale(1)"],
  ["जुनं","जुनं","sepia(0.75)"],
  ["सिनेमॅटिक","सिनेमॅटिक","contrast(1.35) brightness(0.92) saturate(0.9)"],
  ["थंड","थंड","hue-rotate(180deg) saturate(1.2)"],
  ["उबदार","उबदार","hue-rotate(-20deg) saturate(1.3) brightness(1.05)"],
  ["धूसर","धूसर","blur(3px)"],
  ["उलटे","उलटे","invert(1)"],
  ["हाय-कंट्रास्ट","हाय-कंट्रास्ट","contrast(1.6)"],
  ["लो-कंट्रास्ट","लो-कंट्रास्ट","contrast(0.7) brightness(1.1)"],
  ["प्रीमियम","प्रीमियम","brightness(1.12) saturate(1.25) contrast(1.1)"],
  ["निळा टोन","निळा टोन","hue-rotate(160deg) saturate(1.4) brightness(0.95)"],
  ["गुलाबी","गुलाबी","hue-rotate(-40deg) saturate(1.5)"],
  ["हिरवा","हिरवा","hue-rotate(90deg) saturate(1.4)"],
  ["गडद","गडद","brightness(0.65) contrast(1.2)"],
  ["व्हिंटेज","व्हिंटेज","sepia(0.4) saturate(1.4) brightness(1.05) contrast(0.95)"],
  ["नाइट","नाइट","brightness(0.55) saturate(0.8) hue-rotate(180deg)"]
];

/* ---------- Text animations ---------- */
const TANIMS=[
  ["none","स्थिर"],
  ["fade","फेड इन"],
  ["slideUp","वर सरक"],
  ["slideDown","खाली सरक"],
  ["slideL","डावीकडून"],
  ["slideR","उजवीकडून"],
  ["zoom","झूम"],
  ["typewriter","टाइपरायटर"],
  ["bounce","बाउंस"],
  ["rotate","फिरक"],
  ["pulse","धडधड"]
];

/* ---------- Render ---------- */
function drawVideoContain(v){
  const vw=v.videoWidth||9,vh=v.videoHeight||16;
  if(!vw||!vh)return;
  const sc=Math.min($c.width/vw,$c.height/vh),dw=vw*sc,dh=vh*sc;
  $g.drawImage(v,($c.width-dw)/2,($c.height-dh)/2,dw,dh);
}
function findV(t){
  let acc=0;
  for(const c of S.v){const d=(c.end-c.start);if(t<acc+d)return{c,local:c.start+(t-acc)};acc+=d;}
  return null;
}
function findA(t){
  let acc=0;
  for(const c of S.a){const d=(c.end-c.start);if(t<acc+d)return{c,local:c.start+(t-acc)};acc+=d;}
  return null;
}
function totalDur(){return Math.max(...[S.v,S.a].map(x=>x.reduce((s,c)=>s+(c.end-c.start),0)),0);}
function activeTexts(t){return S.t.filter(tx=>t>=tx.start&&t<=tx.end);}

function drawText(tx,t){
  const local=t-tx.start, dur=tx.end-tx.start;
  let alpha=1,ox=0,oy=0,sc=1,rot=0;
  switch(tx.anim){
    case"fade": alpha=Math.min(1,local*4); break;
    case"slideUp": oy=(1-Math.min(1,local*3))*60; alpha=Math.min(1,local*4); break;
    case"slideDown": oy=-(1-Math.min(1,local*3))*60; alpha=Math.min(1,local*4); break;
    case"slideL": ox=-(1-Math.min(1,local*3))*$c.width; break;
    case"slideR": ox=(1-Math.min(1,local*3))*$c.width; break;
    case"zoom": sc=Math.min(1,local*3); alpha=Math.min(1,local*3); break;
    case"bounce": oy=Math.abs(Math.sin(local*6))*15; break;
    case"rotate": rot=Math.min(1,local*2)*Math.PI; break;
    case"pulse": sc=1+Math.sin(local*6)*0.08; break;
  }
  let text=tx.text;
  if(tx.anim==="typewriter"){const chars=Math.floor(Math.min(1,local*3)*text.length);text=text.slice(0,chars);}
  $g.save();
  $g.globalAlpha=alpha;
  $g.translate($c.width*tx.x+ox,$c.height*tx.y+oy);
  if(rot)$g.rotate(rot);
  $g.scale(sc,sc);
  $g.font=(tx.bold?"bold ":"")+tx.size+"px "+(tx.font||"Mukta,sans-serif");
  $g.textAlign="center";$g.textBaseline="middle";
  if(tx.shadow){$g.shadowColor="#000";$g.shadowBlur=8;$g.shadowOffsetX=2;$g.shadowOffsetY=2;}
  if(tx.outline&&tx.outline!=="#000000"){$g.strokeStyle=tx.outline;$g.lineWidth=Math.max(2,tx.size/25);$g.strokeText(text,0,0);}
  $g.fillStyle=tx.color;$g.fillText(text,0,0);
  $g.restore();
}

function draw(t){
  $g.fillStyle="#000";$g.fillRect(0,0,$c.width,$c.height);
  const f=findV(t);
  if(f){
    const v=f.c.video;
    if(v.readyState>=2){try{$g.filter=f.c.filter||"none";drawVideoContain(v);$g.filter="none";}catch(e){}}
  }
  for(const tx of activeTexts(t))drawText(tx,t);
  document.getElementById("spTime").textContent=t.toFixed(1)+" / "+totalDur().toFixed(1);
  document.getElementById("spScrub").value=totalDur()?Math.min(1000,t/totalDur()*1000):0;
}

/* ---------- Timeline UI ---------- */
function renderTL(){
  $tl.innerHTML="";
  ["v","t","a"].forEach(typ=>{
    const row=document.createElement("div");row.className="sp-trk";
    const lbl=document.createElement("div");lbl.className="sp-lbl";
    lbl.textContent=typ==="v"?"🎬 व्हिडिओ":typ==="t"?"🔤 टेक्स्ट":"🎵 ऑडिओ";
    row.appendChild(lbl);
    (S[typ]||[]).forEach((c,i)=>{
      const d=document.createElement("div");
      d.className="sp-clp "+(typ==="t"?"t":typ==="a"?"a":"")+(S.sel===typ+i?" sel":"");
      const dur=(c.end-c.start).toFixed(1);
      d.innerHTML="<span>"+(typ==="t"?c.text.slice(0,8):typ==="v"?(i+1)+". "+dur+"s":(c.name||"music").slice(0,8))+"</span>";
      const x=document.createElement("button");x.className="x";x.textContent="✕";x.type="button";
      x.onclick=ev=>{ev.stopPropagation();S[typ].splice(i,1);S.sel=-1;renderTL();showProps();draw(S.cur);};
      d.appendChild(x);
      d.onclick=()=>{S.sel=typ+i;S.selType=typ;S.selIdx=i;renderTL();showProps();};
      row.appendChild(d);
    });
    $tl.appendChild(row);
  });
}

/* ---------- Properties ---------- */
function showProps(){
  if(S.sel<0){$props.innerHTML="क्लिप जोडा किंवा निवडा.";return;}
  const typ=S.selType, c=S[S.selType][S.selIdx]; if(!c){$props.innerHTML="—";return;}
  if(typ==="v"){
    const dur=c.video.duration||1;
    $props.innerHTML=`
      <div class="gr">
        <div><label>Trim सुरुवात (s)</label><input type="number" id="pS" step="0.1" min="0" max="${dur}" value="${c.start.toFixed(2)}"></div>
        <div><label>Trim शेवट (s)</label><input type="number" id="pE" step="0.1" min="0" max="${dur}" value="${c.end.toFixed(2)}"></div>
      </div>
      <label>फिल्टर</label>
      <select id="pF">${FILTERS.map(([l,n,v])=>`<option value="${v}">${n}</option>`).join("")}</select>
      <div class="gr">
        <div><label>स्पीड (0.25x-4x)</label><input type="number" id="pSp" step="0.25" min="0.25" max="4" value="${c.speed||1}"></div>
        <div><label>आवाज (0-1)</label><input type="number" id="pVol" step="0.1" min="0" max="1" value="${c.volume??1}"></div>
      </div>
      <div class="gr"><button id="pSplit">✂️ विभाजन</button><button id="pDup">📋 डुप्लिकेट</button></div>`;
    document.getElementById("pF").value=c.filter||"";
    document.getElementById("pF").onchange=e=>{c.filter=e.target.value;draw(S.cur);};
    document.getElementById("pS").oninput=e=>{c.start=Math.max(0,Math.min(+e.target.value,c.end-0.1));draw(S.cur);renderTL();};
    document.getElementById("pE").oninput=e=>{c.end=Math.min(dur,Math.max(+e.target.value,c.start+0.1));draw(S.cur);renderTL();};
    document.getElementById("pSp").oninput=e=>{c.speed=Math.max(0.25,Math.min(4,+e.target.value||1));try{c.video.playbackRate=c.speed;}catch(x){}};
    document.getElementById("pVol").oninput=e=>{c.volume=Math.max(0,Math.min(1,+e.target.value));try{c.video.volume=c.volume;}catch(x){}};
    document.getElementById("pSplit").onclick=()=>{
      if(S.cur<=c.start||S.cur>=c.end)return alert("प्लेहेड क्लिपच्या आत ठेवा");
      const mid=S.cur-c.start+c.start;
      const second={...c,video:c.video,start:mid,end:c.end};
      c.end=mid;
      S.v.splice(S.selIdx+1,0,second);
      renderTL();draw(S.cur);
    };
    document.getElementById("pDup").onclick=()=>{
      const clone={...c,video:document.createElement("video")};
      clone.video.src=c.video.src;clone.video.load();
      S.v.splice(S.selIdx+1,0,clone);
      renderTL();
    };
  } else if(typ==="t"){
    $props.innerHTML=`
      <label>मजकूर</label><input id="pT" value="${c.text.replace(/"/g,"&quot;")}">
      <div class="gr3">
        <div><label>X (0-1)</label><input type="number" id="pX" step="0.05" min="0" max="1" value="${c.x}"></div>
        <div><label>Y (0-1)</label><input type="number" id="pY" step="0.05" min="0" max="1" value="${c.y}"></div>
        <div><label>साईज</label><input type="number" id="pSz" value="${c.size}"></div>
      </div>
      <div class="gr3">
        <div><label>रंग</label><input type="color" id="pC" value="${c.color}"></div>
        <div><label>आउटलाइन</label><input type="color" id="pO" value="${c.outline}"></div>
        <div><label>एनिमेशन</label><select id="pA">${TANIMS.map(([v,n])=>`<option value="${v}">${n}</option>`).join("")}</select></div>
      </div>
      <label>फॉन्ट</label><select id="pFont"><option>Mukta,sans-serif</option><option>Cinzel,serif</option><option>Cinzel Decorative,serif</option><option>Georgia,serif</option><option>Impact,sans-serif</option><option>Arial,sans-serif</option><option>monospace</option></select>
      <div class="gr"><label>सुरुवात</label><input type="number" id="pSt" step="0.1" value="${c.start}"><label>शेवट</label><input type="number" id="pEn" step="0.1" value="${c.end}"></div>`;
    document.getElementById("pA").value=c.anim||"none";
    document.getElementById("pFont").value=c.font||"Mukta,sans-serif";
    ["T","X","Y","Sz","C","O","St","En"].forEach(k=>{
      const el=document.getElementById("p"+k); if(!el)return;
      el.oninput=()=>{
        if(k==="T")c.text=el.value;
        else if(k==="X"||k==="Y")c[k.toLowerCase()]=+el.value;
        else if(k==="Sz")c.size=+el.value;
        else if(k==="C")c.color=el.value;
        else if(k==="O")c.outline=el.value;
        else if(k==="St")c.start=+el.value;
        else if(k==="En")c.end=+el.value;
        else if(k==="A")c.anim=el.value;
        else if(k==="Font")c.font=el.value;
        draw(S.cur);renderTL();
      };
    });
    document.getElementById("pA").onchange=()=>{c.anim=document.getElementById("pA").value;};
    document.getElementById("pFont").onchange=()=>{c.font=document.getElementById("pFont").value;};
  } else if(typ==="a"){
    $props.innerHTML=`
      <div class="gr">
        <div><label>Trim सुरुवात</label><input type="number" id="pS" step="0.1" value="${c.start}"></div>
        <div><label>Trim शेवट</label><input type="number" id="pE" step="0.1" value="${c.end}"></div>
      </div>
      <label>आवाज (0-1)</label><input type="number" id="pVol" step="0.1" min="0" max="1" value="${c.volume??0.8}">`;
    document.getElementById("pS").oninput=e=>{c.start=+e.target.value;};
    document.getElementById("pE").oninput=e=>{c.end=+e.target.value;};
    document.getElementById("pVol").oninput=e=>{c.volume=+e.target.value;try{c.audio.volume=c.volume;}catch(x){}};
  }
}

/* ---------- Add media ---------- */
document.getElementById("spAddV").onclick=()=>document.getElementById("spFileV").click();
document.getElementById("spFileV").onchange=async e=>{
  const files=Array.from(e.target.files||[]);
  for(const f of files){
    const v=document.createElement("video");v.src=URL.createObjectURL(f);v.playsInline=true;v.preload="auto";v.muted=true;
    await new Promise(r=>{v.onloadedmetadata=r;setTimeout(r,4000);});
    S.v.push({video:v,start:0,end:v.duration||1,filter:"",speed:1,volume:1});
  }
  renderTL();draw(S.cur);e.target.value="";
};

document.getElementById("spAddT").onclick=()=>{
  const dur=totalDur()||10;
  S.t.push({text:"नवीन टेक्स्ट",x:.5,y:.5,size:80,color:"#ffffff",font:"Mukta,sans-serif",bold:true,shadow:true,outline:"#000000",start:0,end:dur,anim:"fade"});
  S.sel="t"+ (S.t.length-1);S.selType="t";S.selIdx=S.t.length-1;
  renderTL();showProps();draw(S.cur);
};

document.getElementById("spAddA").onclick=()=>document.getElementById("spFileA").click();
document.getElementById("spFileA").onchange=async e=>{
  const files=Array.from(e.target.files||[]);
  for(const f of files){
    const a=new Audio(URL.createObjectURL(f));
    await new Promise(r=>{a.onloadedmetadata=r;setTimeout(r,4000);});
    S.a.push({audio:a,start:0,end:a.duration||1,volume:0.8,name:f.name.replace(/\.[^.]+$/,"")});
  }
  renderTL();e.target.value="";
};

document.getElementById("spRatio").onchange=e=>{S.ratio=e.target.value;const wh=RATIO[S.ratio];$c.width=wh[0];$c.height=wh[1];draw(S.cur);};

/* ---------- Playback ---------- */
let rafId=null;
document.getElementById("spPlay").onclick=async()=>{
  if(S.play){S.play=false;cancelAnimationFrame(rafId);document.getElementById("spPlay").textContent="▶";S.v.forEach(c=>{try{c.video.pause();}catch(e){}});S.a.forEach(c=>{try{c.audio.pause();}catch(e){}});return;}
  if(!S.v.length&&!S.t.length)return;
  S.play=true;document.getElementById("spPlay").textContent="⏸";
  const startTime=S.cur||0;
  const t0=performance.now()-startTime*1000;
  // start audio
  for(const c of S.a){try{c.audio.currentTime=c.start;c.audio.play();}catch(e){}}
  const step=()=>{
    if(!S.play)return;
    const t=(performance.now()-t0)/1000;
    S.cur=t;
    if(t>=totalDur()){S.play=false;document.getElementById("spPlay").textContent="▶";S.cur=0;draw(0);S.v.forEach(c=>{try{c.video.pause();}catch(e){}});S.a.forEach(c=>{try{c.audio.pause();}catch(e){}});return;}
    // video sync
    for(const c of S.v){try{const f=findV(t);if(f&&f.c===c){const want=f.local;if(Math.abs(c.video.currentTime-want)>0.15)c.video.currentTime=want;if(c.video.paused)c.video.play().catch(()=>{});}else if(!c.video.paused)c.video.pause();}catch(e){}}
    draw(t);rafId=requestAnimationFrame(step);
  };
  step();
};
document.getElementById("spScrub").oninput=e=>{
  S.play=false;document.getElementById("spPlay").textContent="▶";
  S.v.forEach(c=>{try{c.video.pause();}catch(x){}});S.a.forEach(c=>{try{c.audio.pause();}catch(x){}});
  S.cur=(e.target.value/1000)*totalDur();
  // seek videos
  const f=findV(S.cur);if(f){try{f.c.video.currentTime=f.local;}catch(e){}}
  draw(S.cur);
};

/* ---------- Export ---------- */
document.getElementById("spExp").onclick=async()=>{
  if(!S.v.length&&!S.t.length)return alert("काहीतरी जोडा");
  if(S.exporting)return;S.exporting=true;
  S.play=false;cancelAnimationFrame(rafId);
  try{
    const wh=RATIO[S.ratio];$c.width=wh[0];$c.height=wh[1];
    const ctx=getAC();if(!ctx)throw new Error("AudioContext नाही");
    await ctx.resume();
    const dest=ctx.createMediaStreamDestination();
    // mute videos, route audio through ctx
    for(const c of S.v){try{c.video.muted=true;if(!c.video._an){const src=ctx.createMediaElementSource(c.video);src.connect(ctx.destination);c.video._an=src;}c.video._an.connect(dest);}catch(e){}}
    for(const c of S.a){try{if(!c.audio._an){const src=ctx.createMediaElementSource(c.audio);src.connect(ctx.destination);c.audio._an=src;}c.audio._an.connect(dest);}catch(e){}}
    const cs=$c.captureStream(30);
    const stream=new MediaStream([...cs.getVideoTracks(),...dest.stream.getAudioTracks()]);
    let mime="video/mp4;codecs=avc1,mp4a";
    if(!MediaRecorder.isTypeSupported(mime))mime="video/webm;codecs=vp9,opus";
    if(!MediaRecorder.isTypeSupported(mime))mime="video/webm";
    const rec=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:8e6});
    const chunks=[];
    rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
    const done=new Promise(r=>{rec.onstop=r;});
    rec.start(1000);
    // play through
    for(const c of S.a){try{c.audio.currentTime=c.start;await c.audio.play();}catch(e){}}
    const dur=totalDur();
    const t0=performance.now();
    for(const c of S.v){try{c.video.currentTime=c.start;await c.video.play();}catch(e){}}
    const loop=()=>{
      const t=(performance.now()-t0)/1000;
      if(t>=dur)return Promise.resolve();
      for(const c of S.v){try{const f=findV(t);if(f&&f.c===c){const want=f.local;if(Math.abs(c.video.currentTime-want)>0.1)c.video.currentTime=want;}}catch(e){}}
      draw(t);
      return new Promise(r=>requestAnimationFrame(()=>r(loop()))).then(x=>x||loop());
    };
    await new Promise(resolve=>{
      const tick=()=>{
        const t=(performance.now()-t0)/1000;
        if(t>=dur){resolve();return;}
        for(const c of S.v){try{const f=findV(t);if(f&&f.c===c){const want=f.local;if(Math.abs(c.video.currentTime-want)>0.15)c.video.currentTime=want;}}catch(e){}}
        draw(t);
        requestAnimationFrame(tick);
      };
      tick();
    });
    S.v.forEach(c=>{try{c.video.pause();}catch(e){}});S.a.forEach(c=>{try{c.audio.pause();}catch(e){}});
    await new Promise(r=>setTimeout(r,300));
    rec.stop();await done;
    const blob=new Blob(chunks,{type:mime});
    const ext=mime.includes("mp4")?"mp4":"webm";
    const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="saturday-pro-"+Date.now()+"."+ext;a.click();
    alert("✅ Export झाला ("+ext+")");
  }catch(e){alert("Export अडला: "+e.message);}
  finally{
    S.v.forEach(c=>{try{c.video.muted=false;}catch(e){}});
    S.exporting=false;
  }
};

/* ---------- Save/Load project ---------- */
document.getElementById("spSave").onclick=()=>{
  const data={ratio:S.ratio, v:S.v.map(c=>({src:c.video.src,start:c.start,end:c.end,filter:c.filter,speed:c.speed,volume:c.volume})), t:S.t, a:S.a.map(c=>({src:c.audio.src,start:c.start,end:c.end,volume:c.volume,name:c.name}))};
  try{localStorage.setItem("spro_proj",JSON.stringify(data));alert("✅ प्रोजेक्ट सेव्ह झाला");}catch(e){alert("सेव्ह अडलं: "+e.message);}
};
document.getElementById("spLoad").onclick=async()=>{
  try{
    const data=JSON.parse(localStorage.getItem("spro_proj")||"null");if(!data)return alert("काही सेव्ह नाही");
    S.v=[];S.t=data.t||[];S.a=[];S.ratio=data.ratio||"9:16";
    for(const cv of data.v||[]){const v=document.createElement("video");v.src=cv.src;v.playsInline=true;v.muted=true;v.preload="auto";await new Promise(r=>{v.onloadedmetadata=r;setTimeout(r,3000);});S.v.push({video:v,start:cv.start,end:cv.end,filter:cv.filter,speed:cv.speed||1,volume:cv.volume??1});}
    for(const ca of data.a||[]){const a=new Audio(ca.src);await new Promise(r=>{a.onloadedmetadata=r;setTimeout(r,3000);});S.a.push({audio:a,start:ca.start,end:ca.end,volume:ca.volume??0.8,name:ca.name});}
    const wh=RATIO[S.ratio];$c.width=wh[0];$c.height=wh[1];
    renderTL();draw(0);alert("✅ लोड झालं");
  }catch(e){alert("लोड अडलं: "+e.message);}
};

/* ---------- Open/Close ---------- */
window.openStudioPro=function(){
  wrap.classList.add("open");
  const wh=RATIO[S.ratio];$c.width=wh[0];$c.height=wh[1];
  renderTL();draw(0);
};
window.closeStudioPro=function(){wrap.classList.remove("open");};

document.getElementById("spBack").onclick=()=>window.closeStudioPro();

/* ---------- Nav button ---------- */
const nav=document.getElementById("tab");
if(nav){
  const b=document.createElement("button");
  b.type="button";b.dataset.v="spro";
  b.innerHTML='<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="url(#gg)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="2.2"/><path d="M7 2v20M17 2v20M2 12h20"/></svg>Pro';
  b.onclick=()=>window.openStudioPro();
  nav.appendChild(b);
}

/* init */
const wh=RATIO[S.ratio];$c.width=wh[0];$c.height=wh[1];
renderTL();draw(0);
})();
