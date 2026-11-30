// Curated subset of Microsoft Edge Read Aloud neural voices — not the full list Microsoft
// exposes, intentionally small so the frontend dropdown stays simple and every id here is
// validated server-side before being sent upstream.
export const VOICES = [
  { id: 'en-US-AriaNeural', label: 'Aria (US, female)' },
  { id: 'en-US-GuyNeural', label: 'Guy (US, male)' },
  { id: 'en-GB-SoniaNeural', label: 'Sonia (UK, female)' },
  { id: 'en-US-JennyNeural', label: 'Jenny (US, female)' },
];

export const VOICE_IDS = new Set(VOICES.map((v) => v.id));

export const DEFAULT_VOICE = VOICES[0].id;
