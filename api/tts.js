import { UniversalEdgeTTS } from 'edge-tts-universal';

export default async function handler(req, res) {
  // CORS परवानगी
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const text = req.query.text;
  const voice = req.query.voice || "mr-IN-AarohiNeural";

  if (!text) {
    return res.status(400).json({ error: "मजकूर द्या" });
  }

  try {
    // नवीन आणि विश्वासार्ह पॅकेज वापरा
    const tts = new UniversalEdgeTTS(text, voice);
    const result = await tts.synthesize();
    
    // ऑडिओ बफर परत पाठवा
    res.setHeader('Content-Type', 'audio/mpeg');
    return res.send(result.audio);
    
  } catch (error) {
    console.error("TTS Error:", error);
    return res.status(500).json({ error: error.message });
  }
}
