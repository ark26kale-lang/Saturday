/* SATURDAY आवाज दुरुस्ती: बंद पडलेल्या Edge TTS ऐवजी Gemini आवाज आणि ब्राउझर फॉलबॅक */
(function(){
  try{
    if(typeof Spk==="undefined"||typeof gem==="undefined"){console.warn("voice-fix: Spk/gem सापडलं नाही");return}
    const DEF="Speak in fluent, authentic standard Maharashtrian Marathi with perfect native pronunciation, like an educated young Maharashtrian woman aged 18 to 24 with a deep, warm, rich, clear voice. Sound like a confident, friendly, premium professional presenter talking personally to one listener: natural human rhythm, smooth conversational flow, soft natural breathing, realistic pauses, emphasis and pitch variation, never robotic, no artificial stretching of words, minimal English mixing. Adapt emotion to the content: warm for greetings, energetic and persuasive for offers, calm and reassuring when helping, clear and confident when explaining, heartfelt when thanking. Read aloud only the transcript after the colon and never read these instructions";
    
    /* १) Gemini आवाज */
    gbuf=async function(t){
      try {
        if(!window.audioCtx) window.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        if(window.audioCtx.state === "suspended") await window.audioCtx.resume();

        const vn=(typeof S!=="undefined"&&S.voice&&/^[A-Za-z]+$/.test(S.voice))?S.voice:"Sulafat";
        // TTS मॉडेल चेक (जर चुकीचं असेल तर डिफॉल्ट वापरा)
        let ttsModel = (typeof S!=="undefined" && S.tts) ? S.tts : "gemini-2.5-flash-preview-tts";
        if(!ttsModel.includes("tts")) ttsModel = "gemini-2.5-flash-preview-tts";

        const cfg=l=>({contents:[{parts:[{text:((S&&S.style)||DEF)+":\n\n"+t}]}],generationConfig:{responseModalities:["AUDIO"],speechConfig:{...(l?{languageCode:"mr-IN"}:{}),voiceConfig:{prebuiltVoiceConfig:{voiceName:vn}}}}});
        
        const j=await gem(ttsModel,cfg(true));
        const inlineData = j.candidates?.[0]?.content?.parts?.find(p=>p.inlineData);
        if(!inlineData) throw new Error("Audio data not found");

        const b=atob(inlineData.inlineData.data), n=b.length>>1, buf=window.audioCtx.createBuffer(1,n,24000), ch=buf.getChannelData(0);
        for(let i=0;i<n;i++){let v=b.charCodeAt(2*i)|(b.charCodeAt(2*i+1)<<8);if(v>32767)v-=65536;ch[i]=v/32768}
        return buf;
      } catch(e) {
        console.warn("Gemini TTS failed, using browser fallback:", e);
        throw e; // फेल झालं तर खाली ब्राउझर आवाज वापरेल
      }
    };

    /* २) कमी विनंत्या: वाक्य-वाक्याने नाही, मोठ्या तुकड्यांत */
    splitChunks=function(t){
      const r=[];const m=t.length>300&&t.match(/^[\s\S]{40,260}?[।.!?\n]/);if(m){r.push(m[0].trim());t=t.slice(m[0].length)}
      let c="";for(const s of(t.match(/[^।.!?\n]+[।.!?\n]?/g)||[t])){if(c&&(c+s).length>1300){r.push(c.trim());c=s}else c+=s}
      if(c.trim())r.push(c.trim());return r;
    };
    
    const orig=Spk.add.bind(Spk),origReset=Spk.reset.bind(Spk);let pend="",tm=null,firstDone=false,frc=false;
    const flush=()=>{clearTimeout(tm);if(!pend)return;const s=pend;pend="";firstDone=true;const f=frc;frc=false;orig(s,f)};
    Spk.add=function(t,f){
      if(typeof voiceOn!=="undefined"&&!voiceOn&&!f)return;
      t=String(t).replace(/\*\*/g,"").replace(/[#*_`]/g,"").trim();if(t.length<2)return;
      pend+=(pend?" ":"")+t;frc=frc||!!f;clearTimeout(tm);
      if(f||pend.length>=(firstDone?500:25))flush();else tm=setTimeout(flush,1800);
    };
    Spk.reset=function(){pend="";clearTimeout(tm);firstDone=false;frc=false;origReset()};
  }catch(e){console.warn("voice-fix",e)}
})();
