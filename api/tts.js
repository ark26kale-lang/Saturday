import { EdgeTTS } from 'edge-tts-universal';

export default async function handler(req, res) {
  // CORS सेटिंग्ज
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Cache-Control', 'public, max-age=3600');

  if (req.method === 'OPTIONS') return res.status(200).end();

  const { text, voice = 'mr-IN-AarohiNeural' } = req.query;
  if (!text || text.length > 1000) {
    return res.status(400).json({ error: 'text parameter is required (max 1000 chars)' });
  }

  try {
    const tts = new EdgeTTS(text, voice);
    const audio = await tts.synthesize();
    const buf = Buffer.isBuffer(audio) ? audio : Buffer.from(audio);

    res.setHeader('Content-Type', 'audio/mpeg');
    res.setHeader('Content-Length', buf.length);
    return res.status(200).send(buf);
  } catch (error) {
    console.error('TTS Error:', error);
    return res.status(500).json({ error: 'TTS synthesis failed', details: error.message });
  }
}
