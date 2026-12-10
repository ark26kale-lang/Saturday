/* SATURDAY Voice System - Edge TTS (Unlimited & Premium) */
(function(){
  try{
    if(typeof Spk==="undefined"||typeof gem==="undefined"){console.warn("voice-fix: Spk/gem सापडलं नाही");return}
    
    // ⚠️ इथे तुमची Vercel ची लिंक टाका (शेवटी /api/tts असू देऊ नका, फक्त मूळ लिंक)
    const VERCEL_URL = "https://aivora-ai-swart.vercel.app"; 

    gbuf = async function(t){
      try {
        const voice = (typeof S !== "undefined" && S.voice) ? S.voice : "mr-IN-AarohiNeural";
        
        // सर्व्हरला कॉल करा
        const url = `${VERCEL_URL}/api/tts?text=${encodeURIComponent(t)}&voice=${voice}`;
        const response = await fetch(url);
        
        if (!response.ok) throw new Error("Edge TTS Server Error");
        
        const arrayBuffer = await response.arrayBuffer();
        if (!window.audioCtx) window.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        
        // आवाज डिकोड करून परत द्या
        return await window.audioCtx.decodeAudioData(arrayBuffer);
        
      } catch (e) {
        console.warn("Edge TTS failed, using browser fallback", e);
        throw e; // फेल झालं तर ब्राउझरचा आवाज वापरेल (पण आता तो फेल होणार नाही)
      }
    };
    
  }catch(e){console.warn("voice-fix",e)}
})();
/* SATURDAY Voice System - Free & Reliable */
(function(){
  try{
    if(typeof Spk==="undefined"||typeof gem==="undefined"){console.warn("voice-fix: Spk/gem सापडलं नाही");return}
    
    // १. जर युजरने ElevenLabs ची key दिली असेल तर तो आवाज वापरा
    const useEleven = S.elevenKey && S.elevenVoice;
    
    gbuf = async function(t){
      if (useEleven) {
        try {
          const url = `https://api.elevenlabs.io/v1/text-to-speech/${S.elevenVoice}`;
          const res = await fetch(url, {
            method: "POST",
            headers: { "Accept": "audio/mpeg", "Content-Type": "application/json", "xi-api-key": S.elevenKey },
            body: JSON.stringify({ text: t, model_id: "eleven_multilingual_v2", voice_settings: { stability: 0.5, similarity_boost: 0.75 } })
          });
          if(!res.ok) throw new Error("ElevenLabs Error");
          const arrayBuffer = await res.arrayBuffer();
          if(!window.audioCtx) window.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
          return await window.audioCtx.decodeAudioData(arrayBuffer);
        } catch(e) { console.warn("ElevenLabs fail, falling back to browser TTS"); }
      }

      // २. ब्राउझरचा मूळ आवाज (Free & Unlimited)
      throw new Error("Use Browser TTS");
    };

    // जर Gemini/ElevenLabs फेल झालं तर ब्राउझरचा आवाज वापरण्यासाठी
    const origRun = Spk.run;
    Spk.run = function() {
      const id = spkId;
      if (!audioCtx) return;
      const pump = () => {
        if (id !== spkId) return;
        if (this.q.length === 0) { document.querySelector("#orb").classList.remove("talk"); return; }
        
        const item = this.q[0];
        if (item.status === "browser") {
          this.q.shift();
          const utterance = new SpeechSynthesisUtterance(item.t);
          utterance.lang = 'mr-IN';
          utterance.rate = 1.0;
          utterance.pitch = 1.0;
          
          const voices = speechSynthesis.getVoices();
          const marathiVoice = voices.find(v => v.lang.includes('mr') || v.lang.includes('hi'));
          if (marathiVoice) utterance.voice = marathiVoice;
          
          utterance.onstart = () => document.querySelector("#orb").classList.add("talk");
          utterance.onended = () => {
            if (id === spkId) {
              if (this.q.length === 0 && !this.generating) document.querySelector("#orb").classList.remove("talk");
              pump();
            }
          };
          utterance.onerror = () => { pump(); };
          speechSynthesis.speak(utterance);
          this.genNext();
        } else {
          origRun.call(this); // जर Gemini ने आवाज दिला असेल तर तो वाजवा
        }
      };
      pump();
    };

    // जुना कोड जो आवाज ब्लॉक करत होता तो काढून टाकला आहे
    if("speechSynthesis" in window){
      // आता ब्राउझरचा आवाज व्यवस्थित चालेल
    }

    // आवाज लगेच सुरू होण्यासाठी
    splitChunks = function(t){
      const r=[];
      let c="";
      for(const s of(t.match(/[^।.!?\n]+[।.!?\n]?/g)||[t])){
        if(c&&(c+s).length>200){r.push(c.trim());c=s}else c+=s
      }
      if(c.trim())r.push(c.trim());
      return r;
    };
    
  }catch(e){console.warn("voice-fix",e)}
})();
/* SATURDAY Voice System - Free & Reliable */
(function(){
  try{
    if(typeof Spk==="undefined"||typeof gem==="undefined"){console.warn("voice-fix: Spk/gem सापडलं नाही");return}
    
    // जर युजरने ElevenLabs ची key दिली असेल तर तो आवाज वापरा
    const useEleven = typeof S !== "undefined" && S.elevenKey && S.elevenVoice;
    
    gbuf = async function(t){
      if (useEleven) {
        try {
          const url = `https://api.elevenlabs.io/v1/text-to-speech/${S.elevenVoice}`;
          const res = await fetch(url, {
            method: "POST",
            headers: { "Accept": "audio/mpeg", "Content-Type": "application/json", "xi-api-key": S.elevenKey },
            body: JSON.stringify({ text: t, model_id: "eleven_multilingual_v2", voice_settings: { stability: 0.5, similarity_boost: 0.75 } })
          });
          if(!res.ok) throw new Error("ElevenLabs Error");
          const arrayBuffer = await res.arrayBuffer();
          if(!window.audioCtx) window.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
          return await window.audioCtx.decodeAudioData(arrayBuffer);
        } catch(e) { console.warn("ElevenLabs fail, falling back to browser TTS"); }
      }

      // ब्राउझरचा मूळ आवाज (Free & Unlimited) वापरण्यासाठी एरर टाका
      throw new Error("Use Browser TTS");
    };
    
  }catch(e){console.warn("voice-fix",e)}
})();
