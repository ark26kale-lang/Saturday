/* SATURDAY Voice System - Puter.js (Premium ElevenLabs Voice) */
(function(){
  try{
    if(typeof Spk==="undefined"||typeof gem==="undefined"){console.warn("voice-fix: Spk/gem सापडलं नाही");return}
    
    // Puter.js द्वारे प्रीमियम आवाज
    gbuf = async function(t){
      try {
        if(typeof puter === "undefined") throw new Error("Puter.js लोड झालं नाही. index.html मध्ये स्क्रिप्ट टाका.");
        
        const voice = (typeof S !== "undefined" && S.voice) ? S.voice : "21m00Tcm4TlvDq8ikWAM"; // प्रीमियम स्त्री आवाज
        
        // Puter AI TTS कॉल करा
        const audio = await puter.ai.txt2speech(t, {
            provider: 'elevenlabs',
            language: 'mr-IN',
            voice: voice
        });
        
        if(!audio || !audio.src) throw new Error("आवाज तयार झाला नाही");
        
        // ऑडिओ डिकोड करून Spk इंजिनला द्या
        const response = await fetch(audio.src);
        const arrayBuffer = await response.arrayBuffer();
        if (!window.audioCtx) window.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        return await window.audioCtx.decodeAudioData(arrayBuffer);
        
      } catch(e) {
        console.warn("Puter TTS फेल झालं, ब्राउझर आवाज वापरतोय", e);
        throw e; // फेल झालं तर खाली ब्राउझरचा आवाज वापरेल (पण तोही Google सारखा वाटणार नाही)
      }
    };

    // जर Puter फेल झालं तर ब्राउझरचा आवाज (थोडा वेगळा करण्यासाठी)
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
          utterance.rate = 0.95; 
          utterance.pitch = 1.1; 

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
          origRun.call(this); // Puter ने दिलेला आवाज वाजवा
        }
      };
      pump();
    };
    
  }catch(e){console.warn("voice-fix",e)}
})();
