import { useEffect, useRef, useState } from 'react';
import type { Module } from '../types';
import { flattenModuleText, getSavedVoice, getVoices, saveVoice, synthesize, type TtsVoice } from '../lib/tts';
import GlassPanel from './GlassPanel';

type Status = 'idle' | 'loading' | 'playing' | 'paused' | 'error';

export default function ListenBar({ mod }: { mod: Module }) {
  const [voices, setVoices] = useState<TtsVoice[]>([]);
  const [voice, setVoice] = useState<string>('');
  const [status, setStatus] = useState<Status>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const urlRef = useRef<string | null>(null);

  useEffect(() => {
    getVoices()
      .then(({ voices, defaultVoice }) => {
        setVoices(voices);
        setVoice(getSavedVoice() ?? defaultVoice);
      })
      .catch(() => setStatus('error'));

    return () => {
      audioRef.current?.pause();
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mod.id]);

  async function handlePlay() {
    if (status === 'paused' && audioRef.current) {
      audioRef.current.play();
      setStatus('playing');
      return;
    }

    setStatus('loading');
    setErrorMessage('');
    try {
      if (urlRef.current) {
        URL.revokeObjectURL(urlRef.current);
        urlRef.current = null;
      }
      const text = flattenModuleText(mod);
      const url = await synthesize(text, voice);
      urlRef.current = url;
      const audio = new Audio(url);
      audioRef.current = audio;
      audio.ontimeupdate = () => setProgress(audio.duration ? audio.currentTime / audio.duration : 0);
      audio.onended = () => setStatus('idle');
      audio.play();
      setStatus('playing');
    } catch (err) {
      setErrorMessage(err instanceof Error ? err.message : 'voice service is unavailable right now');
      setStatus('error');
    }
  }

  function handlePause() {
    audioRef.current?.pause();
    setStatus('paused');
  }

  function handleStop() {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setProgress(0);
    setStatus('idle');
  }

  function handleVoiceChange(next: string) {
    setVoice(next);
    saveVoice(next);
    if (status !== 'idle') handleStop();
  }

  return (
    <GlassPanel className="flex flex-wrap items-center gap-4 p-4">
      <div className="flex items-center gap-2">
        {status === 'playing' ? (
          <button type="button" className="btn-ghost" onClick={handlePause}>
            {'⏸'} Pause
          </button>
        ) : (
          <button type="button" className="btn-primary" disabled={status === 'loading' || !voice} onClick={handlePlay}>
            {status === 'loading' ? 'Loading…' : '▶ Listen to this lesson'}
          </button>
        )}
        {status !== 'idle' && (
          <button type="button" className="btn-ghost" onClick={handleStop}>
            {'⏹'} Stop
          </button>
        )}
      </div>

      <div className="h-1.5 min-w-[80px] flex-1 overflow-hidden rounded-full bg-black/8">
        <div className="h-full rounded-full bg-accent transition-[width]" style={{ width: `${progress * 100}%` }} />
      </div>

      <label className="flex items-center gap-2">
        <span className="label-mono">Voice</span>
        <select
          value={voice}
          onChange={(e) => handleVoiceChange(e.target.value)}
          className="select-field rounded-lg border border-black/10 bg-black/5 px-2 py-1.5 text-sm text-ink-1 outline-none focus:border-accent/50"
        >
          {voices.map((v) => (
            <option key={v.id} value={v.id} className="bg-bg-raise">
              {v.label}
            </option>
          ))}
        </select>
      </label>

      {status === 'error' && (
        <p className="w-full text-sm text-danger">
          {errorMessage || 'Voice service unavailable right now'} — try again, or just read the lesson below.
        </p>
      )}
    </GlassPanel>
  );
}
