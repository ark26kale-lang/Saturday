const { MsEdgeTTS, OUTPUT_FORMAT } = require("msedge-tts");

module.exports = async (req, res) => {
  // CORS परवानगी द्या
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();

  // मजकूर आणि आवाज घ्या
  const text = req.query.text || (req.body && req.body.text);
  const voice = req.query.voice || "mr-IN-AarohiNeural";

  if (!text) return res.status(400).json({ error: "मजकूर द्या" });

  try {
    const tts = new MsEdgeTTS();
    // आवाज सेट करा
    await tts.setMetadata(voice, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
    
    // आवाज तयार करा
    const readable = tts.toStream(text);
    const chunks = [];
    
    readable.on("data", (chunk) => chunks.push(chunk));
    readable.on("end", () => {
      const buffer = Buffer.concat(chunks);
      res.setHeader('Content-Type', 'audio/mpeg');
      res.send(buffer);
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
