import express from 'express';
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { MsEdgeTTS, OUTPUT_FORMAT } from 'msedge-tts';
import { VOICES, VOICE_IDS, DEFAULT_VOICE } from './voices.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CACHE_DIR = path.join(__dirname, 'cache');
const PORT = Number(process.env.TTS_PORT) || 8787;
const MAX_TEXT_LENGTH = 6000;

await mkdir(CACHE_DIR, { recursive: true });

const app = express();
app.use(express.json({ limit: '64kb' }));

// Edge's "Read Aloud" SSML template interpolates the input directly, with no escaping of its
// own — see https://github.com/Migushthe2nd/MsEdgeTTS#write-to-stream. Anything reaching
// toStream() must be escaped here first.
function escapeForSsml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function cacheKeyFor(text, voice, rate) {
  return createHash('sha256').update(`${voice}::${rate}::${text}`).digest('hex');
}

app.get('/api/tts/voices', (_req, res) => {
  res.json({ voices: VOICES, defaultVoice: DEFAULT_VOICE });
});

app.post('/api/tts', async (req, res) => {
  const { text, voice = DEFAULT_VOICE, rate = 1 } = req.body ?? {};

  if (typeof text !== 'string' || !text.trim()) {
    return res.status(400).json({ error: 'text is required' });
  }
  if (text.length > MAX_TEXT_LENGTH) {
    return res.status(400).json({ error: `text must be under ${MAX_TEXT_LENGTH} characters` });
  }
  if (!VOICE_IDS.has(voice)) {
    return res.status(400).json({ error: 'unknown voice' });
  }
  const rateNum = Number(rate);
  if (!Number.isFinite(rateNum) || rateNum < 0.5 || rateNum > 2) {
    return res.status(400).json({ error: 'rate must be between 0.5 and 2' });
  }

  const cacheKey = cacheKeyFor(text, voice, rateNum);
  const cachePath = path.join(CACHE_DIR, `${cacheKey}.mp3`);

  try {
    const cached = await readFile(cachePath).catch(() => null);
    if (cached) {
      res.set('Content-Type', 'audio/mpeg');
      res.set('Cache-Control', 'public, max-age=31536000, immutable');
      return res.send(cached);
    }

    const tts = new MsEdgeTTS({ connectionTimeoutMs: 10000, synthesisTimeoutMs: 30000 });
    await tts.setMetadata(voice, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
    const { audioStream } = tts.toStream(escapeForSsml(text), { rate: rateNum });

    const chunks = [];
    audioStream.on('data', (chunk) => chunks.push(chunk));
    audioStream.on('error', (err) => {
      console.error('[tts] synthesis error:', err.message);
      if (!res.headersSent) {
        res.status(502).json({ error: 'voice service is unavailable right now' });
      }
    });
    audioStream.on('close', async () => {
      if (res.headersSent) return;
      const buffer = Buffer.concat(chunks);
      await writeFile(cachePath, buffer).catch((err) => {
        console.error('[tts] failed to write cache file:', err.message);
      });
      res.set('Content-Type', 'audio/mpeg');
      res.set('Cache-Control', 'public, max-age=31536000, immutable');
      res.send(buffer);
    });
  } catch (err) {
    console.error('[tts] request failed:', err.message);
    if (!res.headersSent) {
      res.status(502).json({ error: 'voice service is unavailable right now' });
    }
  }
});

app.listen(PORT, () => {
  console.log(`[tts] server listening on http://localhost:${PORT}`);
});
