/* ============================================================
   SATURDAY — Module 2: Autonomous Project Agent v1.0
   Plan · Generate Files · Live Preview · ZIP Download · Deploy Guide
   ============================================================ */
(function(){
"use strict";
if(window.__SAT_PROJECT_AGENT__) return;
window.__SAT_PROJECT_AGENT__ = true;

/* ---------- Helpers ---------- */
const getKey = () => {
  try{
    const raw = localStorage.getItem("key");
    return raw ? JSON.parse(raw) : "";
  }catch(e){ return ""; }
};
const getModel = () => {
  try{
    const raw = localStorage.getItem("model");
    return raw ? JSON.parse(raw) : "gemini-2.0-flash";
  }catch(e){ return "gemini-2.0-flash"; }
};
const esc = s => String(s || "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");

/* ---------- Current Project State ---------- */
let currentProject = null; // { name, plan, files, guide }
let isGenerating = false;

/* ---------- CSS Injection ---------- */
const CSS = `
#projModal{position:fixed;inset:0;z-index:99990;background:#070a14;display:none;flex-direction:column;color:#f4f4f5;font-family:"Mukta","Inter",sans-serif}
#projModal.open{display:flex}
.pj-top{display:flex;align-items:center;gap:8px;padding:12px 14px;background:#0d1224;border-bottom:1px solid rgba(255,255,255,.14);flex-wrap:wrap}
.pj-top h3{font-size:15px;font-weight:800;flex:1;margin:0;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.pj-btn{padding:8px 12px;border-radius:10px;border:1px solid rgba(255,255,255,.2);background:rgba(255,255,255,.08);color:#fff;font-family:inherit;font-size:12.5px;font-weight:700;cursor:pointer}
.pj-btn.pri{background:#38bdf8;color:#041018;border:0}
.pj-btn.suc{background:#10b981;color:#042018;border:0}
.pj-tabs{display:flex;gap:4px;padding:8px 12px;background:#090e1c;border-bottom:1px solid rgba(255,255,255,.1);overflow-x:auto}
.pj-tabs button{padding:7px 12px;border-radius:8px;border:1px solid rgba(255,255,255,.15);background:transparent;color:#94a3b8;font-family:inherit;font-size:12px;font-weight:700;cursor:pointer;white-space:nowrap}
.pj-tabs button.on{background:#38bdf8;color:#041018;border-color:transparent}
.pj-body{flex:1;display:flex;min-height:0;position:relative}
.pj-pane{display:none;flex:1;min-height:0;overflow:auto;padding:14px}
.pj-pane.on{display:block}
.pj-pane.preview{padding:0;background:#000}
#pjFrame{width:100%;height:100%;border:0;background:#fff}
.pj-file-item{display:flex;justify-content:space-between;align-items:center;padding:10px 12px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);border-radius:10px;margin-bottom:8px;cursor:pointer}
.pj-file-item b{color:#7dd3fc;font-size:13px}
.pj-code{background:#0b1020;border:1px solid rgba(255,255,255,.15);border-radius:12px;padding:12px;font-family:ui-monospace,monospace;font-size:12px;white-space:pre;overflow:auto;max-height:68vh;color:#e2e8f0}
.pj-step{padding:10px 12px;background:rgba(56,189,248,.1);border-left:3px solid #38bdf8;border-radius:8px;margin-bottom:8px;font-size:13.5px;line-height:1.5}
.pj-loading{padding:30px 20px;text-align:center;font-size:15px;color:#94a3b8}
.pj-spinner{width:38px;height:38px;border:3px solid rgba(255,255,255,.15);border-top-color:#38bdf8;border-radius:50%;margin:0 auto 14px;animation:pjSpin 1s linear infinite}
@keyframes pjSpin{to{transform:rotate(360deg)}}
`;

function injectCSS(){
  if(document.getElementById("pjCss")) return;
  const s = document.createElement("style");
  s.id = "pjCss";
  s.textContent = CSS;
  document.head.appendChild(s);
}

/* ---------- Modal HTML ---------- */
function injectModal(){
  if(document.getElementById("projModal")) return;
  const m = document.createElement("div");
  m.id = "projModal";
  m.innerHTML = `
    <div class="pj-top">
      <h3 id="pjTitle">🚀 Project Workspace</h3>
      <button class="pj-btn suc" id="pjZip">⬇️ ZIP Download</button>
      <button class="pj-btn" id="pjRefine">✏️ सुधारणा करा</button>
      <button class="pj-btn" id="pjClose">✕ बंद</button>
    </div>
    <div class="pj-tabs">
      <button data-pjtab="preview" class="on">👁️ Live Preview</button>
      <button data-pjtab="files">📁 Files</button>
      <button data-pjtab="code">💻 Code</button>
      <button data-pjtab="plan">📋 Plan</button>
      <button data-pjtab="deploy">🚀 Deploy Guide</button>
    </div>
    <div class="pj-body">
      <div class="pj-pane preview on" id="pjPanePreview">
        <iframe id="pjFrame" sandbox="allow-scripts allow-modals allow-forms allow-popups allow-same-origin"></iframe>
      </div>
      <div class="pj-pane" id="pjPaneFiles"></div>
      <div class="pj-pane" id="pjPaneCode"></div>
      <div class="pj-pane" id="pjPanePlan"></div>
      <div class="pj-pane" id="pjPaneDeploy"></div>
    </div>
  `;
  document.body.appendChild(m);

  m.querySelectorAll(".pj-tabs button").forEach(btn => {
    btn.onclick = () => {
      m.querySelectorAll(".pj-tabs button").forEach(x => x.classList.remove("on"));
      m.querySelectorAll(".pj-pane").forEach(x => x.classList.remove("on"));
      btn.classList.add("on");
      const pane = document.getElementById("pjPane" + btn.dataset.pjtab.charAt(0).toUpperCase() + btn.dataset.pjtab.slice(1));
      if(pane) pane.classList.add("on");
    };
  });

  document.getElementById("pjClose").onclick = () => m.classList.remove("open");
  document.getElementById("pjZip").onclick = downloadZip;
  document.getElementById("pjRefine").onclick = promptRefine;
}

/* ---------- JSZip Loader ---------- */
function loadJSZip(){
  return new Promise((resolve, reject) => {
    if(window.JSZip) return resolve(window.JSZip);
    const s = document.createElement("script");
    s.src = "https://cdnjs.cloudflare.com/ajax/libs/jszip/3.10.1/jszip.min.js";
    s.onload = () => resolve(window.JSZip);
    s.onerror = () => reject(new Error("JSZip load failed"));
    document.head.appendChild(s);
  });
}

/* ---------- Bundle HTML for iframe preview ---------- */
function bundleForPreview(files){
  if(!files || !files.length) return "<h2 style='padding:20px'>No files</h2>";
  let htmlFile = files.find(f => /index\.html?$/i.test(f.path)) || files.find(f => /\.html?$/i.test(f.path));
  if(!htmlFile) return `<pre style="padding:20px">${esc(files.map(f => f.path + "\n" + f.content).join("\n\n"))}</pre>`;

  let html = htmlFile.content;

  // Inline local CSS
  files.forEach(f => {
    if(/\.css$/i.test(f.path)){
      const name = f.path.split("/").pop();
      const re = new RegExp(`<link[^>]+href=["'](?:\\.?\\/)?${name}["'][^>]*>`, "gi");
      html = html.replace(re, `<style>\n${f.content}\n</style>`);
    }
  });

  // Inline local JS
  files.forEach(f => {
    if(/\.js$/i.test(f.path)){
      const name = f.path.split("/").pop();
      const re = new RegExp(`<script[^>]+src=["'](?:\\.?\\/)?${name}["'][^>]*>\\s*</script>`, "gi");
      html = html.replace(re, `<script>\n${f.content}\n</script>`);
    }
  });

  return html;
}

/* ---------- Render Workspace ---------- */
function renderWorkspace(project){
  currentProject = project;
  injectModal();
  document.getElementById("projModal").classList.add("open");
  document.getElementById("pjTitle").textContent = "🚀 " + (project.projectName || "SATURDAY Project");

  // Preview
  const previewHtml = bundleForPreview(project.files || []);
  const iframe = document.getElementById("pjFrame");
  iframe.srcdoc = previewHtml;

  // Files list
  const filesPane = document.getElementById("pjPaneFiles");
  filesPane.innerHTML = `
    <div style="font-size:13px;color:#94a3b8;margin-bottom:10px">एकूण ${project.files.length} फाइल्स — क्लिक करून कोड पहा</div>
    ${project.files.map((f, i) => `
      <div class="pj-file-item" data-fi="${i}">
        <b>📄 ${esc(f.path)}</b>
        <span style="font-size:11.5px;color:#94a3b8">${(f.content || "").length} chars</span>
      </div>
    `).join("")}
  `;
  filesPane.querySelectorAll(".pj-file-item").forEach(el => {
    el.onclick = () => showFileCode(+el.dataset.fi);
  });

  // Show first file by default in code pane
  if(project.files && project.files.length){
    showFileCode(0);
  }

  // Plan
  const planPane = document.getElementById("pjPanePlan");
  planPane.innerHTML = `
    <h4 style="margin-bottom:10px;color:#7dd3fc">📋 प्रोजेक्ट प्लॅन</h4>
    ${(project.plan || []).map((step, i) => `<div class="pj-step"><b>Step ${i+1}:</b> ${esc(step)}</div>`).join("")}
  `;

  // Deploy Guide
  const deployPane = document.getElementById("pjPaneDeploy");
  deployPane.innerHTML = `
    <h4 style="margin-bottom:10px;color:#10b981">🚀 वेबसाइट लाईव्ह कशी करायची (Step-by-Step)</h4>
    ${(project.guide || []).map((step, i) => `<div class="pj-step" style="border-left-color:#10b981;background:rgba(16,185,129,.1)"><b>Step ${i+1}:</b> ${esc(step)}</div>`).join("")}
    <div class="pj-step" style="margin-top:14px;border-left-color:#f59e0b;background:rgba(245,158,11,.1)">
      💡 <b>सोपा मार्ग:</b> वरील <b>⬇️ ZIP Download</b> दाबा → <b>app.netlify.com/drop</b> उघडा → ZIP फाइल ड्रॅग करा → 10 सेकंदात तुमची वेबसाइट लाईव्ह!
    </div>
  `;
}

function showFileCode(index){
  if(!currentProject || !currentProject.files[index]) return;
  const f = currentProject.files[index];
  const codePane = document.getElementById("pjPaneCode");
  codePane.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
      <b style="color:#7dd3fc;font-size:14px">📄 ${esc(f.path)}</b>
      <button class="pj-btn" id="pjCopyCode">📋 Copy</button>
    </div>
    <pre class="pj-code">${esc(f.content)}</pre>
  `;
  document.getElementById("pjCopyCode").onclick = async () => {
    try{
      await navigator.clipboard.writeText(f.content);
      document.getElementById("pjCopyCode").textContent = "✅ Copied!";
      setTimeout(() => {
        const b = document.getElementById("pjCopyCode");
        if(b) b.textContent = "📋 Copy";
      }, 1500);
    }catch(e){}
  };
}

/* ---------- Download ZIP ---------- */
async function downloadZip(){
  if(!currentProject || !currentProject.files || !currentProject.files.length){
    return alert("आधी प्रोजेक्ट तयार करा.");
  }
  try{
    const JSZip = await loadJSZip();
    const zip = new JSZip();
    currentProject.files.forEach(f => {
      zip.file(f.path, f.content || "");
    });
    // Add README
    zip.file("README.md", `# ${currentProject.projectName}\n\n${(currentProject.plan||[]).map((s,i)=>`${i+1}. ${s}`).join("\n")}\n\nBuilt by SATURDAY AI`);
    const blob = await zip.generateAsync({ type: "blob" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = (currentProject.projectName || "saturday-project").replace(/[^a-zA-Z0-9-_]/g, "_") + ".zip";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 3000);
  }catch(e){
    alert("ZIP download failed: " + e.message);
  }
}

/* ---------- Gemini Agent Prompt ---------- */
function buildAgentPrompt(userRequest, existingProject){
  const today = new Date().toLocaleDateString("mr-IN");
  let base = `तू SATURDAY AI आहेस — एक एक्सपर्ट फुल-स्टॅक डेव्हलपर आणि UI/UX डिझायनर.
युजरची रिक्वेस्ट: "${userRequest}"

तू एक संपूर्ण, चालणारा, प्रोफेशनल वेब प्रोजेक्ट तयार करायचा आहे.

**कठोर नियम:**
1. फक्त शुद्ध JSON परत कर (markdown ```json नको):
{
  "projectName": "प्रोजेक्टचं छोटं नाव",
  "plan": ["Step 1...", "Step 2...", "Step 3..."],
  "guide": ["Vercel/Netlify वर deploy करण्याची step 1...", "step 2..."],
  "files": [
    { "path": "index.html", "content": "<!DOCTYPE html>..." },
    { "path": "style.css", "content": "..." },
    { "path": "app.js", "content": "..." }
  ]
}
2. सर्व कोड **पूर्ण आणि चालणारा** असावा (कोणतेही placeholders नको).
3. UI आधुनिक, responsive, mobile-friendly आणि सुंदर असावा (clean CSS, gradients, cards, animations).
4. सर्व फंक्शनॅलिटी JavaScript मध्ये काम करावी (localStorage वापर जेणेकरून डेटा सेव्ह राहील).
5. Marathi किंवा English UI ठेव (युजरच्या भाषेनुसार).
6. मुख्य फाइल नेहमी "index.html" असावी जी "style.css" आणि "app.js" ला लिंक करते.
7. एका प्रोजेक्टमध्ये जास्तीत जास्त 4-5 फाइल्स ठेव (token limit साठी) पण पूर्ण कार्यक्षम.
8. plan आणि guide मराठीत लिही.`;

  if(existingProject){
    base += `\n\n**सध्याचा प्रोजेक्ट (यात बदल करायचा आहे):**
Project Name: ${existingProject.projectName}
Files: ${existingProject.files.map(f=>f.path).join(", ")}
`;
  }
  return base;
}

/* ---------- Call Gemini (JSON mode) ---------- */
async function callAgentGemini(prompt){
  const key = getKey();
  if(!key) throw new Error("आधी सेटिंग्जमध्ये Gemini API Key टाका.");

  const models = [getModel(), "gemini-2.5-flash", "gemini-2.0-flash", "gemini-1.5-flash"];
  const uniqueModels = [...new Set(models)];
  let lastErr = null;

  for(const model of uniqueModels){
    try{
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(key)}`;
      const body = {
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 8192,
          responseMimeType: "application/json"
        }
      };
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });
      const j = await res.json();
      if(!res.ok){
        const msg = j.error?.message || ("HTTP " + res.status);
        lastErr = new Error(msg);
        if(/high demand|overloaded|503|429|quota/i.test(msg)) continue;
        throw lastErr;
      }
      const text = j.candidates?.[0]?.content?.parts?.map(p => p.text || "").join("") || "";
      if(!text.trim()) throw new Error("Empty response");
      return text;
    }catch(e){
      lastErr = e;
    }
  }
  throw lastErr || new Error("सर्व मॉडेल्स फेल");
}

/* ---------- Parse JSON safely ---------- */
function parseProjectJSON(raw){
  let s = String(raw || "").trim();
  // Strip markdown fences if present
  s = s.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "").trim();
  // Find first { and last }
  const start = s.indexOf("{");
  const end = s.lastIndexOf("}");
  if(start >= 0 && end > start) s = s.slice(start, end + 1);
  const obj = JSON.parse(s);
  if(!obj.files || !Array.isArray(obj.files) || !obj.files.length){
    throw new Error("प्रोजेक्टमध्ये फाइल्स नाहीत");
  }
  obj.projectName = obj.projectName || "Saturday Project";
  obj.plan = Array.isArray(obj.plan) ? obj.plan : [];
  obj.guide = Array.isArray(obj.guide) ? obj.guide : ["ZIP डाउनलोड करा", "app.netlify.com/drop वर टाका", "लाईव्ह URL मिळेल"];
  return obj;
}

/* ---------- Main: Generate Project ---------- */
async function generateProject(userRequest, existingProject){
  if(isGenerating) return;
  isGenerating = true;

  // Show loading modal
  injectModal();
  const m = document.getElementById("projModal");
  m.classList.add("open");
  document.getElementById("pjTitle").textContent = "⚙️ प्रोजेक्ट तयार करत आहे...";
  const previewPane = document.getElementById("pjPanePreview");
  previewPane.innerHTML = `<div class="pj-loading"><div class="pj-spinner"></div><b>SATURDAY तुमचा प्रोजेक्ट बनवत आहे...</b><br><br><span style="font-size:13px">Plan → Files → Code → Preview<br>कृपया 20-40 सेकंद थांबा</span></div>`;

  try{
    const prompt = buildAgentPrompt(userRequest, existingProject);
    const raw = await callAgentGemini(prompt);
    const project = parseProjectJSON(raw);
    previewPane.innerHTML = `<iframe id="pjFrame" sandbox="allow-scripts allow-modals allow-forms allow-popups allow-same-origin" style="width:100%;height:100%;border:0;background:#fff"></iframe>`;
    renderWorkspace(project);

    const msg = `✅ प्रोजेक्ट तयार! "${project.projectName}" — ${project.files.length} फाइल्स. Live Preview, Code, ZIP Download आणि Deploy Guide तयार आहे.`;
    if(window.addMsg) window.addMsg("a", msg);
    if(window.SAT_SPEAK) window.SAT_SPEAK(`प्रोजेक्ट तयार झाला आहे. ${project.projectName}. Live preview बघा किंवा ZIP डाउनलोड करा.`);
  }catch(e){
    previewPane.innerHTML = `<div class="pj-loading" style="color:#f87171"><b>त्रुटी:</b> ${esc(e.message)}</div>`;
    if(window.addMsg) window.addMsg("a", "प्रोजेक्ट तयार करताना त्रुटी: " + e.message);
  }finally{
    isGenerating = false;
  }
}

/* ---------- Refine Existing Project ---------- */
async function promptRefine(){
  if(!currentProject){ return alert("आधी प्रोजेक्ट तयार करा."); }
  const instruction = window.prompt("काय बदल करायचा आहे? (उदा. 'लॉगिन पेज ॲड कर' किंवा 'रंग निळा कर')");
  if(!instruction || !instruction.trim()) return;
  const req = `सध्याचा प्रोजेक्ट "${currentProject.projectName}" आहे. मध्ये खालील बदल कर: ${instruction}`;
  await generateProject(req, currentProject);
}

/* ---------- Intercept Chat Messages ---------- */
function isProjectRequest(text){
  const t = String(text || "").toLowerCase();
  if(/(प्रोजेक्ट|project|वेबसाइट|website|वेब ?ॲप|web ?app|बनवून दे|तयार कर|create|build|develop)/i.test(t)){
    // Exclude simple questions like "project म्हणजे काय?"
    if(/(काय आहे|म्हणजे|meaning|explain)/i.test(t)) return false;
    return true;
  }
  return false;
}

function hookSendMessage(){
  if(!window.sendMessage) return;
  if(window.sendMessage.__pjHooked) return;

  const original = window.sendMessage;
  const wrapped = async function(){
    const ta = document.getElementById("in");
    const text = ta ? ta.value.trim() : "";

    if(text && isProjectRequest(text)){
      ta.value = "";
      if(window.addMsg) window.addMsg("u", text);
      await generateProject(text, null);
      return;
    }
    return original.apply(this, arguments);
  };
  wrapped.__pjHooked = true;
  window.sendMessage = wrapped;
}

/* ---------- Add Dashboard Quick Button + Chip ---------- */
function injectProjectButton(){
  // Header button
  const header = document.querySelector("header");
  if(header && !document.getElementById("projHeaderBtn")){
    const btn = document.createElement("button");
    btn.id = "projHeaderBtn";
    btn.className = "ib";
    btn.type = "button";
    btn.title = "Project Agent";
    btn.textContent = "🚀";
    btn.onclick = () => {
      if(currentProject){
        document.getElementById("projModal").classList.add("open");
      } else {
        const req = window.prompt("कोणता प्रोजेक्ट बनवायचा? (उदा. ऑनलाइन ऑर्डर वेबसाइट)");
        if(req && req.trim()) generateProject(req.trim(), null);
      }
    };
    header.appendChild(btn);
  }

  // Chip
  const chips = document.getElementById("chips");
  if(chips && !document.getElementById("projChip")){
    const b = document.createElement("button");
    b.id = "projChip";
    b.type = "button";
    b.textContent = "🚀 प्रोजेक्ट बनवा";
    b.onclick = () => {
      const ta = document.getElementById("in");
      if(ta){
        ta.value = "माझ्यासाठी एक ";
        ta.focus();
      }
    };
    chips.insertBefore(b, chips.firstChild);
  }
}

/* ---------- Public API ---------- */
window.SAT_PROJECT = {
  generate: generateProject,
  open: () => {
    if(currentProject) document.getElementById("projModal").classList.add("open");
    else {
      const req = prompt("कोणता प्रोजेक्ट बनवायचा?");
      if(req) generateProject(req, null);
    }
  },
  zip: downloadZip,
  refine: promptRefine,
  current: () => currentProject
};

/* ---------- Boot ---------- */
function boot(){
  injectCSS();
  injectModal();
  injectProjectButton();
  setTimeout(hookSendMessage, 1200);
  console.log("[PROJECT-AGENT v1.0] Ready. Say: 'मला ऑनलाइन ऑर्डर वेबसाइट बनवून दे'");
}
if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
else boot();

})();
