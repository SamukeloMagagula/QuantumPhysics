import type { ContentBlock, Module } from '../types';

export type TtsVoice = { id: string; label: string };

const VOICE_STORAGE_KEY = 'qp_tts_voice_v1';

let voicesPromise: Promise<{ voices: TtsVoice[]; defaultVoice: string }> | null = null;

export function getVoices() {
  if (!voicesPromise) {
    voicesPromise = fetch('/api/tts/voices')
      .then((res) => {
        if (!res.ok) throw new Error('failed to load voices');
        return res.json();
      })
      .catch((err) => {
        voicesPromise = null;
        throw err;
      });
  }
  return voicesPromise;
}

export function getSavedVoice(): string | undefined {
  return localStorage.getItem(VOICE_STORAGE_KEY) ?? undefined;
}

export function saveVoice(voiceId: string) {
  localStorage.setItem(VOICE_STORAGE_KEY, voiceId);
}

export async function synthesize(text: string, voice: string, rate = 1): Promise<string> {
  const res = await fetch('/api/tts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, voice, rate }),
  });
  if (!res.ok) {
    const body = await res.json().catch(() => null);
    throw new Error(body?.error ?? 'voice service is unavailable right now');
  }
  const blob = await res.blob();
  return URL.createObjectURL(blob);
}

function blockToSpeech(block: ContentBlock): string {
  switch (block.type) {
    case 'heading':
      return block.text;
    case 'paragraph':
      return block.text;
    case 'list':
      return block.items.join('. ');
    case 'callout':
      return block.text;
    case 'code':
      return 'There is a code example here, best viewed on screen.';
    default:
      return '';
  }
}

export function flattenModuleText(mod: Module): string {
  const parts = [mod.title, mod.summary, ...mod.content.map(blockToSpeech)];
  return parts.filter(Boolean).join('. ');
}
