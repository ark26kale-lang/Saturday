/* SATURDAY आवाज दुरुस्ती: बंद पडलेल्या Edge TTS ऐवजी Gemini आवाज. index.html मध्ये studio-pro.js च्या खाली:
   <script src="voice-fix.js" defer></script> */
(function(){
  try{
    if(typeof Spk==="undefined"||typeof gem==="undefined"){console.warn("voice-fix: Spk/gem सापडलं नाही");return}
    const DEF="Speak in fluent, authentic standard Maharashtrian Marathi with perfect native pronunciation, like an educated young Maharashtrian woman aged 18 to 24 with a deep, warm, rich, clear voice. Sound like a confident, friendly, premium professional presenter talking personally to one listener: natural human rhythm, smooth conversational flow, soft natural breathing, realistic pauses, emphasis and pitch variation, never robotic, no artificial stretching of words, minimal English mixing. Adapt emotion to the content: warm for greetings, energetic and persuasive for offers, calm and reassuring when helping, clear and confident when explaining, heartfelt when thanking. Read aloud only the transcript after the colon and never read these instructions";
    /* १) Gemini आवाज */
    gbuf=async function(t){
      const vn=(typeof S!=="undefined"&&S.voice&&/^[A-Za-z]+$/.test(S.voice))?S.voice:"Sulafat";
      const cfg=l=>({contents:[{parts:[{text:((S&&S.style)||DEF)+":\n\n"+t}]}],generationConfig:{responseModalities:["AUDIO"],speechConfig:{...(l?{languageCode:"mr-IN"}:{}),voiceConfig:{prebuiltVoiceConfig:{voiceName:vn}}}}});
      const ms=[(S&&S.tts)||"gemini-3.1-flash-tts-preview","gemini-2.5-flash-preview-tts"];let er;
      for(let a=0;a<3;a++){
        for(const M of ms)for(const l of[true,false]){
          try{const j=await gem(M,cfg(l));const b=atob(j.candidates[0].content.parts.find(p=>p.inlineData).inlineData.data),n=b.length>>1,buf=audioCtx.createBuffer(1,n,24000),ch=buf.getChannelData(0);
            for(let i=0;i<n;i++){let v=b.charCodeAt(2*i)|(b.charCodeAt(2*i+1)<<8);if(v>32767)v-=65536;ch[i]=v/32768}return buf}
          catch(e){er=e;if(/quota|429|exhaust|rate/i.test(String(e.message)))break}
        }
        await new Promise(r=>setTimeout(r,2000*(a+1)));
      }
      throw er;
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
    /* ३) रोबो आवाज बंद: Gemini आवाज जमला नाही तर शांत राहा */
    if("speechSynthesis" in window){
      speechSynthesis.speak=function(u){const st=document.querySelector("#stat");if(st)st.textContent="SATURDAY // आवाज तयार झाला नाही, 🔊 पुन्हा दाबा";
        setTimeout(()=>{try{u.onend&&u.onend({});u.onended&&u.onended({})}catch(e){}},0)};
    }
