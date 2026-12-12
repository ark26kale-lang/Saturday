/* SATURDAY Voice System - Smart Fallback with 4 Styles */
(function(){
  try{
    if(typeof Spk==="undefined"||typeof gem==="undefined"){console.warn("voice-fix: Spk/gem सापडलं नाही");return}
    
    // Edge TTS साठी (जर तुमचा Vercel सर्व्हर चालू असेल तर)
    const VERCEL_URL = "https://aivora-ai-smart.vercel.app"; 

    gbuf = async function(t){
      try {
        const voice = (typeof S !== "undefined" && S.voice) ? S.voice : "mr-IN-AarohiNeural";
        const url = `${VERCEL_URL}/api/tts?text=${encodeURIComponent(t)}&voice=${voice}`;
        
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 2000); // २ सेकंदात सर्व्हर फेल झाला तर ब्राउझर आवाज
        
        const response = await fetch(url, { signal: controller.signal });
        clearTimeout(timeoutId);
        
        if (!response.ok) throw new Error("TTS Server Error");
        const arrayBuffer = await response.arrayBuffer();
        if (arrayBuffer.byteLength === 0) throw new Error("Empty audio");
        
        if (!window.audioCtx) window.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        return await window.audioCtx.decodeAudioData(arrayBuffer);
      } catch (e) {
        throw e; 
      }
    };

    // ब्राउझर आवाज (फॉलबॅक) - ४ प्रोफेशनल स्टाईल्ससह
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
          
          const style = (typeof S !== "undefined" && S.voiceStyle) ? S.voiceStyle : "dipali";
          if (style === "dipali") { utterance.rate = 0.95; utterance.pitch = 1.1; } // प्रीमियम स्त्री
          else if (style === "swathi") { utterance.rate = 1.05; utterance.pitch = 1.3; } // तरुण स्त्री
          else if (style === "karan") { utterance.rate = 0.9; utterance.pitch = 0.9; } // प्रीमियम पुरुष
          else if (style === "chhava") { utterance.rate = 0.85; utterance.pitch = 0.7; } // खोल पुरुष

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
          origRun.call(this);
        }
      };
      pump();
    };
  }catch(e){console.warn("voice-fix",e)}
})();
