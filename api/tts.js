import { EdgeTTS } from 'edge-tts-universal';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();

  const { text, voice = 'mr-IN-AarohiNeural' } = req.query;
  if (!text) return res.status(400).json({ error: 'text required' });

  try {
    const tts = new EdgeTTS(text, voice);
    const audio = await tts.synthesize();
    const buf = Buffer.isBuffer(audio) ? audio : Buffer.from(audio);
    res.setHeader('Content-Type', 'audio/mpeg');
    res.setHeader('Content-Length', buf.length);
    return res.status(200).send(buf);
  } catch (error) {
    console.error('TTS Error:', error);
    return res.status(500).json({ error: 'TTS failed', detail: error.message });
  }
}
