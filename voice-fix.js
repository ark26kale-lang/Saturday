/* SATURDAY Voice System - Edge TTS (Free & Unlimited) */
(function(){
  try{
    if(typeof Spk==="undefined"||typeof gem==="undefined"){console.warn("voice-fix: Spk/gem सापडलं नाही");return}
    
    // तुमची Vercel लिंक (खाली दिलेल्या स्टेपनुसार अपडेट करा)
    const VERCEL_URL = "https://aivora-ai-smart.vercel.app"; 

    gbuf = async function(t){
      try {
        // S.voice मधून आवाजाचे नाव घ्या (उदा. mr-IN-AarohiNeural)
        const voice = (typeof S !== "undefined" && S.voice) ? S.voice : "mr-IN-AarohiNeural";
        const url = `${VERCEL_URL}/api/tts?text=${encodeURIComponent(t)}&voice=${voice}`;
        
        const response = await fetch(url);
        if (!response.ok) throw new Error("TTS Server Error: " + response.status);
        
        const arrayBuffer = await response.arrayBuffer();
        if (arrayBuffer.byteLength === 0) throw new Error("Empty audio response");
        
        if (!window.audioCtx) window.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        return await window.audioCtx.decodeAudioData(arrayBuffer);
        
      } catch (e) {
        console.error("Edge TTS failed:", e);
        throw e; // ब्राउझरचा आवाज वाजवणार नाही, फक्त एरर देईल
      }
    };

    // ब्राउझरचा Google Assistant आवाज ब्लॉक करा
    if("speechSynthesis" in window){
      speechSynthesis.cancel();
      speechSynthesis.speak = function(){ /* ब्लॉक */ };
    }
    
  }catch(e){console.warn("voice-fix",e)}
})();
