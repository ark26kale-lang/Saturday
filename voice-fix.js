/* SATURDAY Voice System - Edge TTS (Unlimited & Premium) */
(function(){
  try{
    if(typeof Spk==="undefined"||typeof gem==="undefined"){console.warn("voice-fix: Spk/gem सापडलं नाही");return}
    
    // ⚠️ इथे तुमची Vercel ची लिंक टाका (शेवटी /api/tts असू देऊ नका, फक्त मूळ लिंक)
    const VERCEL_URL = "https://YOUR_VERCEL_LINK.vercel.app"; 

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
