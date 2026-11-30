// Curated subset of Microsoft Edge Read Aloud neural voices — not the full list Microsoft
// exposes, intentionally small so the frontend dropdown stays simple and every id here is
// validated server-side before being sent upstream.
export const VOICES = [
  { id: 'en-US-AriaNeural', label: 'Aria (US, female)' },
  { id: 'en-US-GuyNeural', label: 'Guy (US, male)' },
  { id: 'en-US-JennyNeural', label: 'Jenny (US, female)' },
  { id: 'en-US-ChristopherNeural', label: 'Christopher (US, male)' },
  { id: 'en-US-AnaNeural', label: 'Ana (US, female, younger-sounding)' },
  { id: 'en-GB-SoniaNeural', label: 'Sonia (UK, female)' },
  { id: 'en-GB-RyanNeural', label: 'Ryan (UK, male)' },
  { id: 'en-AU-NatashaNeural', label: 'Natasha (Australian, female)' },
];

export const VOICE_IDS = new Set(VOICES.map((v) => v.id));

export const DEFAULT_VOICE = VOICES[0].id;
