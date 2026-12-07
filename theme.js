/* ============================================================
   SATURDAY — Monochromatic 3D Theme Pack
   4 थीम: blue, gold, silver, red — प्रत्येक एकरंगी + 3D depth
   स्वतंत्र फाइल. index.html मध्ये फक्त एक ओळ जोडायची.
   ============================================================ */
(function(){
"use strict";
if(window.__SATURDAY_THEME__)return;
window.__SATURDAY_THEME__=true;

const css=`
/* ============ 3D MONOCHROMATIC THEMES ============ */
body[data-theme]{
  --card-grad:linear-gradient(160deg,var(--card-hi) 0%,var(--card) 45%,var(--card-lo) 100%);
  --btn-grad:linear-gradient(180deg,var(--accent2) 0%,var(--accent) 45%,var(--accent-dark) 100%);
  --sh-1:0 1px 2px var(--sh-c1);
  --sh-2:0 3px 10px var(--sh-c1);
  --sh-3:0 8px 22px var(--sh-c2);
  --sh-4:0 14px 40px var(--sh-c2);
  --inset-hi:inset 0 1px 0 var(--hi-c);
  --inset-lo:inset 0 -1px 0 var(--dark-c);
  --inset-duo:inset 0 1px 0 var(--hi-c),inset 0 -1px 0 var(--dark-c);
  background:
    radial-gradient(900px 520px at 85% -8%,var(--accent-glow),transparent),
    radial-gradient(700px 420px at -10% 105%,var(--accent-glow),transparent),
    var(--bg) !important;
  color:var(--txt);
}

/* ===== BLUE — Midnight Sapphire ===== */
body[data-theme="blue"]{
  --bg:#081422; --bg2:#0f2544; --card:#1a3a6b;
  --card-hi:#2c5590; --card-lo:#0d1f3d;
  --accent:#4a9eff; --accent2:#a8d5ff; --accent-dark:#2560c4;
  --accent-glow:rgba(74,158,255,0.22);
  --hi-c:rgba(168,213,255,0.28);
  --dark-c:rgba(0,8,20,0.60);
  --sh-c1:rgba(0,8,20,0.70);
  --sh-c2:rgba(0,8,20,0.90);
  --txt:#e6f2ff; --mut:#7a9cc8;
  --h1-grad:linear-gradient(90deg,#a8d5ff,#4a9eff 45%,#e6f2ff);
  --blue:#4a9eff; --sky:#a8d5ff; --org:#4a9eff; --gold:#a8d5ff;
}

/* ===== GOLD — Desert Sun ===== */
body[data-theme="gold"]{
  --bg:#140e05; --bg2:#2a2010; --card:#3d2e15;
  --card-hi:#5c4420; --card-lo:#1e1508;
  --accent:#f5c842; --accent2:#ffe8a3; --accent-dark:#b8912a;
  --accent-glow:rgba(245,200,66,0.22);
  --hi-c:rgba(255,232,163,0.32);
  --dark-c:rgba(10,8,4,0.65);
  --sh-c1:rgba(10,8,4,0.75);
  --sh-c2:rgba(10,8,4,0.90);
  --txt:#fff5d6; --mut:#b8a070;
  --h1-grad:linear-gradient(90deg,#ffe8a3,#f5c842 45%,#fff5d6);
  --blue:#f5c842; --sky:#ffe8a3; --org:#f5c842; --gold:#ffe8a3;
}

/* ===== SILVER — Platinum ===== */
body[data-theme="silver"]{
  --bg:#101014; --bg2:#1e1e24; --card:#2c2c34;
  --card-hi:#42424e; --card-lo:#1a1a20;
  --accent:#d4d4dc; --accent2:#f0f0f5; --accent-dark:#8a8a96;
  --accent-glow:rgba(212,212,220,0.20);
  --hi-c:rgba(240,240,245,0.38);
  --dark-c:rgba(6,6,8,0.65);
  --sh-c1:rgba(6,6,8,0.75);
  --sh-c2:rgba(6,6,8,0.90);
  --txt:#f0f0f5; --mut:#9a9aa8;
  --h1-grad:linear-gradient(90deg,#f0f0f5,#d4d4dc 45%,#ffffff);
  --blue:#d4d4dc; --sky:#f0f0f5; --org:#d4d4dc; --gold:#f0f0f5;
}

/* ===== RED SUNSET — Crimson Dusk ===== */
body[data-theme="red"]{
  --bg:#140505; --bg2:#2a0d0d; --card:#3d1818;
  --card-hi:#5c2424; --card-lo:#1e0a0a;
  --accent:#ff5757; --accent2:#ffb3a3; --accent-dark:#c22828;
  --accent-glow:rgba(255,87,87,0.22);
  --hi-c:rgba(255,179,163,0.30);
  --dark-c:rgba(10,3,3,0.65);
  --sh-c1:rgba(10,3,3,0.75);
  --sh-c2:rgba(10,3,3,0.90);
  --txt:#ffe8e0; --mut:#b88a80;
  --h1-grad:linear-gradient(90deg,#ffb3a3,#ff5757 45%,#ffe8e0);
  --blue:#ff5757; --sky:#ffb3a3; --org:#ff5757; --gold:#ffb3a3;
}

/* ===== Header — 3D embossed ===== */
body[data-theme] header{
  background:var(--card-grad) !important;
  box-shadow:var(--sh-3), var(--inset-duo) !important;
}
body[data-theme] header::after{
  background:linear-gradient(90deg,transparent,var(--accent),var(--accent2),transparent) !important;
}
body[data-theme] h1{
  background:var(--h1-grad) !important;
  -webkit-background-clip:text !important;
  background-clip:text !important;
  color:transparent !important;
  text-shadow:0 1px 0 var(--hi-c), 0 3px 10px var(--accent-glow) !important;
  filter:drop-shadow(0 2px 4px var(--sh-c1)) !important;
}
body[data-theme] .sub{color:var(--mut) !important}

/* ===== Orb — floating sphere ===== */
body[data-theme] .orb{
  background:radial-gradient(circle at 35% 30%,var(--accent2) 0%,var(--accent) 42%,var(--bg2) 92%) !important;
  box-shadow:
    inset 0 3px 8px rgba(255,255,255,0.45),
    inset 0 -4px 8px rgba(0,0,0,0.55),
    0 5px 16px var(--sh-c2),
    0 0 28px var(--accent-glow) !important;
}

/* ===== Buttons — 3D press ===== */
body[data-theme] .ib,
body[data-theme] .chips button,
body[data-theme] .row button,
body[data-theme] .att{
  background:var(--card-grad) !important;
  border:1px solid var(--hi-c) !important;
  box-shadow:var(--sh-2), var(--inset-duo) !important;
  transition:transform .12s ease,box-shadow .12s ease !important;
  color:var(--txt) !important;
}
body[data-theme] .mic,
body[data-theme] .go,
body[data-theme] .row .pri,
body[data-theme] .fs button{
  background:var(--btn-grad) !important;
  color:#fff !important;
  border:1px solid var(--hi-c) !important;
  box-shadow:
    0 4px 14px var(--sh-c2),
    0 0 22px var(--accent-glow),
    inset 0 2px 2px rgba(255,255,255,0.35),
    inset 0 -2px 3px rgba(0,0,0,0.35) !important;
  transition:transform .12s ease,box-shadow .12s ease !important;
}
body[data-theme] .ib:active,
body[data-theme] .chips button:active,
body[data-theme] .row button:active,
body[data-theme] .att:active,
body[data-theme] .mic:active,
body[data-theme] .go:active,
body[data-theme] .fs button:active,
body[data-theme] .card:active,
body[data-theme] nav button:active{
  transform:translateY(2px) scale(0.98);
  box-shadow:var(--sh-1), var(--inset-hi) !important;
}

/* ===== Cards — raised 3D panels ===== */
body[data-theme] .card,
body[data-theme] .tl,
body[data-theme] .pc,
body[data-theme] .a{
  background:var(--card-grad) !important;
  border:1px solid var(--hi-c) !important;
  box-shadow:var(--sh-3), var(--inset-duo) !important;
}
body[data-theme] .card::before,
body[data-theme] .card::after{
  color:var(--accent2) !important;
  text-shadow:0 0 8px var(--accent-glow) !important;
}
body[data-theme] .card b{color:var(--txt) !important}
body[data-theme] .card em{
  background:var(--card-lo) !important;
  color:var(--accent2) !important;
  border:1px solid var(--hi-c) !important;
  box-shadow:inset 0 1px 0 var(--hi-c) !important;
}
body[data-theme] .pc b,
body[data-theme] .tl b,
body[data-theme] .dh h2{color:var(--accent2) !important}
body[data-theme] .tl u{color:var(--accent2) !important}
body[data-theme] .pc p{color:var(--txt) !important}

/* ===== Chat messages ===== */
body[data-theme] .u{
  background:var(--btn-grad) !important;
  box-shadow:var(--sh-2), var(--inset-hi) !important;
  color:#fff !important;
}
body[data-theme] .a{
  border-left:3px solid var(--accent) !important;
}
body[data-theme] .a b{color:var(--accent2) !important}
body[data-theme] .a .sp,
body[data-theme] .sp{
  border-color:var(--accent) !important;
  color:var(--accent2) !important;
}

/* ===== Form + inputs — inset depth ===== */
body[data-theme] form{
  background:rgba(0,0,0,0.88) !important;
  border-top:1px solid var(--hi-c) !important;
  box-shadow:0 -2px 0 var(--hi-c) inset,0 -8px 24px var(--sh-c2) !important;
}
body[data-theme] textarea,
body[data-theme] .sheet input,
body[data-theme] .sheet textarea,
body[data-theme] .fs input{
  background:var(--bg) !important;
  border:1px solid var(--dark-c) !important;
  box-shadow:inset 0 2px 6px var(--sh-c1),inset 0 -1px 0 var(--hi-c) !important;
  color:var(--txt) !important;
}
body[data-theme] textarea:focus,
body[data-theme] .sheet input:focus{
  border-color:var(--accent) !important;
  box-shadow:inset 0 2px 6px var(--sh-c1),0 0 0 3px var(--accent-glow) !important;
}

/* ===== Nav — floating bottom bar ===== */
body[data-theme] nav{
  background:rgba(0,0,0,0.92) !important;
  border-top:1px solid var(--hi-c) !important;
  box-shadow:0 -2px 0 var(--hi-c) inset,0 -8px 24px var(--sh-c2) !important;
}
body[data-theme] nav button{color:var(--mut) !important}
body[data-theme] nav button.on{
  color:var(--accent2) !important;
  text-shadow:0 0 10px var(--accent-glow) !important;
}

/* ===== Settings sheet — raised panel ===== */
body[data-theme] .sheet{
  background:var(--card-grad) !important;
  border-top:2px solid var(--accent) !important;
  box-shadow:0 -12px 40px var(--sh-c2) !important;
}
body[data-theme] .sheet h2{color:var(--accent2) !important}
body[data-theme] .sheet label{color:var(--mut) !important}

/* ===== Dashboard orb2 + wave + logo ===== */
body[data-theme] .orb2{
  background:radial-gradient(circle at 38% 32%,
    #fff 0 7%,
    var(--accent2) 18%,
    var(--accent) 38%,
    var(--accent-dark) 62%,
    var(--bg2) 86%,
    var(--bg) 100%) !important;
  box-shadow:
    0 0 30px var(--accent-glow),
    0 0 64px var(--accent-glow),
    inset 0 0 28px rgba(255,255,255,0.35) !important;
}
body[data-theme] .orb2::before{border-color:var(--accent2) !important}
body[data-theme] .wave i{
  background:linear-gradient(180deg,var(--accent2),var(--accent)) !important;
}
body[data-theme] .logo{filter:drop-shadow(0 0 14px var(--accent-glow)) !important}
body[data-theme] .hello b{
  background:var(--h1-grad) !important;
  -webkit-background-clip:text !important;
  background-clip:text !important;
  color:transparent !important;
}
body[data-theme] .stat{
  color:var(--accent2) !important;
  text-shadow:0 0 10px var(--accent-glow) !important;
}

/* ===== Attach + misc ===== */
body[data-theme] .ap{color:var(--accent2) !important;background:rgba(0,0,0,0.92) !important}
body[data-theme] .ap button{color:var(--accent) !important}
body[data-theme] #hsum{color:var(--accent2) !important}
body[data-theme] #hlist{color:var(--mut) !important}

/* ===== Stars — hue-shift ===== */
body[data-theme] #stars{opacity:0.45;filter:saturate(0.8)}
body[data-theme="silver"] #stars{filter:grayscale(1) brightness(1.15)}
body[data-theme="blue"] #stars{filter:hue-rotate(180deg) saturate(0.9)}
body[data-theme="red"] #stars{filter:hue-rotate(-70deg) saturate(1.1)}
body[data-theme="gold"] #stars{filter:hue-rotate(-15deg) saturate(1.1)}

/* ===== Theme picker buttons ===== */
.theme-picker{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:6px 0 4px}
.th-btn{
  position:relative;
  height:58px;
  border-radius:16px;
  border:2px solid transparent;
  cursor:pointer;
  padding:0;
  overflow:hidden;
  box-shadow:
    inset 0 2px 4px rgba(255,255,255,0.3),
    inset 0 -3px 6px rgba(0,0,0,0.45),
    0 4px 10px rgba(0,0,0,0.55);
  transition:transform .12s ease,box-shadow .12s ease;
}
.th-btn:active{transform:translateY(2px) scale(0.96)}
.th-btn.th-blue{background:radial-gradient(circle at 30% 25%,#a8d5ff,#4a9eff 55%,#0a1628)}
.th-btn.th-gold{background:radial-gradient(circle at 30% 25%,#ffe8a3,#f5c842 55%,#140e05)}
.th-btn.th-silver{background:radial-gradient(circle at 30% 25%,#f0f0f5,#d4d4dc 55%,#101014)}
.th-btn.th-red{background:radial-gradient(circle at 30% 25%,#ffb3a3,#ff5757 55%,#140505)}
.th-btn.on{
  border-color:#fff;
  box-shadow:
    0 0 0 3px rgba(255,255,255,0.35),
    inset 0 2px 4px rgba(255,255,255,0.4),
    inset 0 -3px 6px rgba(0,0,0,0.45),
    0 6px 16px rgba(0,0,0,0.7);
}
.th-btn::after{
  content:attr(data-label);
  position:absolute;
  bottom:3px;left:0;right:0;
  text-align:center;
  font-size:9.5px;
  font-weight:700;
  color:#fff;
  text-shadow:0 1px 2px #000,0 0 6px #000;
  letter-spacing:0.02em;
}
`;

const styleEl=document.createElement("style");
styleEl.textContent=css;
document.head.appendChild(styleEl);

/* ---- theme state ---- */
const KEY="theme3d";
const getTheme=()=>{try{return localStorage.getItem(KEY)||"blue"}catch(e){return "blue"}};
function applyTheme(t){
  document.body.dataset.theme=t;
  try{localStorage.setItem(KEY,t)}catch(e){}
  document.querySelectorAll(".th-btn").forEach(b=>{
    b.classList.toggle("on",b.dataset.th===t);
  });
}

/* ---- inject picker into settings sheet ---- */
function injectPicker(){
  const sheet=document.querySelector("#set .sheet");
  if(!sheet){return setTimeout(injectPicker,200);}
  const h2=sheet.querySelector("h2");
  if(!h2){return setTimeout(injectPicker,200);}
  if(sheet.querySelector(".theme-picker"))return;
  const wrap=document.createElement("div");
  wrap.innerHTML=
    '<label>🎨 थीम — Monochromatic 3D</label>'+
    '<div class="theme-picker">'+
      '<button type="button" class="th-btn th-blue" data-th="blue" data-label="BLUE"></button>'+
      '<button type="button" class="th-btn th-gold" data-th="gold" data-label="GOLD"></button>'+
      '<button type="button" class="th-btn th-silver" data-th="silver" data-label="SILVER"></button>'+
      '<button type="button" class="th-btn th-red" data-th="red" data-label="RED"></button>'+
    '</div>';
  h2.parentNode.insertBefore(wrap,h2.nextSibling);
  applyTheme(getTheme());
}

/* ---- click handler ---- */
document.addEventListener("click",e=>{
  const b=e.target.closest(".th-btn");
  if(b&&b.dataset.th){applyTheme(b.dataset.th);}
},{passive:true});

/* ---- boot ---- */
applyTheme(getTheme());
if(document.readyState==="loading"){
  document.addEventListener("DOMContentLoaded",injectPicker);
}else{
  injectPicker();
}
})();
