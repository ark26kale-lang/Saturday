/* SATURDAY Voice System - Edge TTS with Smart Fallback */
(function(){
  try{
    if(typeof Spk==="undefined"||typeof gem==="undefined"){console.warn("voice-fix: Spk/gem सापडलं नाही");return}
    
    // ⚠️ तुमची Vercel लिंक इथे टाका (शेवटी /api/tts नको)
    const VERCEL_URL = "https://aivora-ai-smart.vercel.app"; 

    gbuf = async function(t){
      try {
        const voice = (typeof S !== "undefined" && S.voice) ? S.voice : "mr-IN-AarohiNeural";
        const url = `${VERCEL_URL}/api/tts?text=${encodeURIComponent(t)}&voice=${voice}`;
        
        // ४ सेकंदात सर्व्हरने उत्तर दिलं नाही तर फेल करा (जेणेकरून ब्राउझर आवाज लवकर येईल)
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 4000);
        
        const response = await fetch(url, { signal: controller.signal });
        clearTimeout(timeoutId);
        
        if (!response.ok) throw new Error("TTS Server Error: " + response.status);
        
        const arrayBuffer = await response.arrayBuffer();
        if (arrayBuffer.byteLength === 0) throw new Error("Empty audio response");
        
        if (!window.audioCtx) window.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        return await window.audioCtx.decodeAudioData(arrayBuffer);
        
      } catch (e) {
        console.warn("Edge TTS failed, switching to Browser Voice:", e);
        throw e; // फेल झालं तर index.html मधील ब्राउझर आवाज वापरला जाईल
      }
    };

    // 🔓 ब्राउझरचा आवाज ब्लॉक करण्याचा कोड काढून टाकला आहे.
    // जर Edge TTS फेल झालं, तर ब्राउझरचा आवाज (जो आता आपण थोडा बदलला आहे) वाजेल.
    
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
          
          // Google Assistant सारखा न वाटावा म्हणून वेग आणि पिच बदलली
          utterance.rate = 1.1; 
          utterance.pitch = 1.2; 

          const voices = speechSynthesis.getVoices();
          const marathiVoice = voices.find(v => v.lang.includes('mr'));
          const hindiVoice = voices.find(v => v.lang.includes('hi'));
          
          if (marathiVoice) utterance.voice = marathiVoice;
          else if (hindiVoice) utterance.voice = hindiVoice;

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
          origRun.call(this); // Edge TTS चा आवाज वाजवा
        }
      };
      pump();
    };
    
  }catch(e){console.warn("voice-fix",e)}
})();
