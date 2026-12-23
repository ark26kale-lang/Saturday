/* ============================================================
   SATURDAY — Gemini Fallback + Voice Force Fix v3.2
   Load AFTER voice-engine.js
   ============================================================ */
(function(){
"use strict";

/* 1) व्हॉइस फोर्स ऑन + बटण स्टेट ठीक करा */
try{
  voiceOn = true;
  LS("voice", true);
  var vb = document.getElementById("vb");
  if(vb) vb.classList.add("on");
}catch(e){}

/* 2) मॉडेल फॉलबॅक चेन (लोड असलेलं मॉडेल वगळून पुढचं वापरेल) */
const MODEL_CHAIN = [
  "gemini-2.0-flash",
  "gemini-1.5-flash",
  "gemini-1.5-flash-8b",
  "gemini-2.5-flash",
  "gemini-2.0-flash-lite"
];

function isOverloadError(msg){
  const s = String(msg || "").toLowerCase();
  return /high demand|overloaded|unavailable|503|429|resource exhausted|temporar|try again later|quota/i.test(s);
}

/* 3) रॉबस्ट gem() — रिट्राय + मॉडेल बदल */
async function gemSafe(body, preferredModel){
  if(!key) throw new Error("आधी सेटिंग्जमध्ये Gemini API Key टाका.");
  const models = [];
  if(preferredModel) models.push(preferredModel);
  for(const m of MODEL_CHAIN){ if(!models.includes(m)) models.push(m); }

  let lastErr = null;

  for(let i = 0; i < models.length; i++){
    const model = models[i];
    for(let attempt = 0; attempt < 2; attempt++){
      try{
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(key)}`;
        const res = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body)
        });
        const j = await res.json();

        if(res.ok){
          if(i > 0){
            try{ MODEL = model; LS("model", model); window.MODEL = model; }catch(e){}
          }
          return j;
        }

        const msg = j.error?.message || ("HTTP " + res.status);
        lastErr = new Error(msg);

        if(isOverloadError(msg)){
          break; // पुढच्या मॉडेलवर लगेच जा
        }
        throw lastErr;

      }catch(err){
        lastErr = err;
        const msg = err.message || "";
        if(isOverloadError(msg) || /fetch|network|failed/i.test(msg)){
          // पुढच्या प्रयत्नाकडे / मॉडेलकडे
        } else {
          throw err;
        }
      }

      await new Promise(r => setTimeout(r, 500 + attempt * 500));
    }
  }

  throw lastErr || new Error("सर्व मॉडेल्स अपडेट होऊ शकले नाहीत.");
}

/* 4) sendMessage नवीन आवृत्ती (फॉलबॅक + व्हॉइस) */
async function sendMessageSafe(){
  if(busy) return;
  const ta = document.getElementById("in");
  const text = ta.value.trim();
  if(!text) return;

  ta.value = "";
  if(typeof autoResize === "function") autoResize(ta);
  addMsg("u", text);
  hist.push({ role: "user", text });
  LS("hist", hist);

  if(!key){
    addErr("आधी सेटिंग्जमध्ये Gemini API Key टाका.");
    return;
  }

  busy = true;
  const loadDiv = addMsg("a", "… विचार करत आहे…");

  try{
    const contents = hist
      .filter(m => m && typeof m.text === "string" && m.text.trim().length > 0)
      .slice(-16)
      .map(m => ({
        role: (m.role === "user" || m.role === "u") ? "user" : "model",
        parts: [{ text: String(m.text).trim() }]
      }));

    if(!contents.length) throw new Error("पाठवण्यासाठी काही मजकूर नाही.");

    const body = {
      systemInstruction: { parts: [{ text: SYS() }] },
      contents
    };
    if(typeof FUNCS !== "undefined" && FUNCS.length){
      body.tools = [{ functionDeclarations: FUNCS }];
    }

    let reply = "";
    let loop = 0;

    while(loop < 3){
      loop++;
      const j = await gemSafe(body, MODEL);
      const cand = j.candidates?.[0];
      const parts = cand?.content?.parts || [];

      const fc = parts.find(p => p.functionCall);
      if(fc){
        const { name: fnName, args } = fc.functionCall;
        let fnResult = { error: "unknown tool" };
        if(typeof TOOLS !== "undefined" && TOOLS[fnName]){
          try{ fnResult = await TOOLS[fnName](args || {}); }
          catch(e){ fnResult = { error: e.message }; }
        }
        contents.push({ role: "model", parts: [{ functionCall: fc.functionCall }] });
        contents.push({
          role: "user",
          parts: [{ functionResponse: { name: fnName, response: fnResult } }]
        });
        body.contents = contents;
        continue;
      }

      reply = parts.map(p => p.text || "").join("").trim();
      break;
    }

    if(!reply) reply = "मला उत्तर सापडलं नाही.";
    loadDiv.innerHTML = mdLite(reply);
    hist.push({ role: "model", text: reply });
    LS("hist", hist);

    /* ✅ व्हॉइस नक्की चालू करा */
    try{
      voiceOn = true;
      if(window.Spk && Spk.push) Spk.push(reply);
      else if(window.SAT_SPEAK) window.SAT_SPEAK(reply);
    }catch(e){}

  }catch(e){
    const msg = e.message || "त्रुटी";
    const friendly = /high demand|overloaded|unavailable|503|429|quota/i.test(msg)
      ? "सध्या AI सर्व्हरवर जास्त लोड आहे. कृपया १० सेकंद थांबून पुन्हा प्रयत्न करा."
      : "त्रुटी: " + msg;

    loadDiv.innerHTML = `<span class="err">${esc(friendly)}</span>`;

    /* ✅ एरर असली तरी आवाजात सांगा */
    try{
      voiceOn = true;
      if(window.Spk && Spk.push) Spk.push(friendly);
      else if(window.SAT_SPEAK) window.SAT_SPEAK(friendly);
    }catch(x){}

  }finally{
    busy = false;
  }
}

/* Override global functions */
window.gem = gemSafe;
window.sendMessage = sendMessageSafe;

/* फॉर्म आणि Enter की नवीन फंक्शनकडे वळवा */
try{
  const f = document.getElementById("f");
  if(f){
    f.addEventListener("submit", function(e){
      e.preventDefault();
      e.stopImmediatePropagation();
      sendMessageSafe();
    }, true);
  }
  const ta = document.getElementById("in");
  if(ta){
    ta.addEventListener("keydown", function(e){
      if(e.key === "Enter" && !e.shiftKey){
        e.preventDefault();
        e.stopImmediatePropagation();
        sendMessageSafe();
      }
    }, true);
  }
}catch(e){}

console.log("✅ SATURDAY Gemini fallback + voice fix loaded");
})();
