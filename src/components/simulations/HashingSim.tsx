import { useEffect, useState } from 'react';

async function sha256Hex(text: string): Promise<string> {
  const data = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

function flipLastChar(text: string): string {
  if (!text) return 'x';
  const chars = [...text];
  const last = chars[chars.length - 1];
  chars[chars.length - 1] = last === 'a' ? 'b' : 'a';
  return chars.join('');
}

export default function HashingSim() {
  const [text, setText] = useState('quantum academy');
  const [hashA, setHashA] = useState('');
  const [hashB, setHashB] = useState('');

  useEffect(() => {
    let cancelled = false;
    Promise.all([sha256Hex(text), sha256Hex(flipLastChar(text))]).then(([a, b]) => {
      if (!cancelled) {
        setHashA(a);
        setHashB(b);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [text]);

  const diffCount = hashA && hashB ? [...hashA].filter((c, i) => c !== hashB[i]).length : 0;

  return (
    <div className="flex flex-col gap-4">
      <label className="flex flex-col gap-1.5">
        <span className="label-mono">Type something to hash (real SHA-256, computed in your browser)</span>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 font-mono text-sm text-ink-1 outline-none focus:border-accent/50"
        />
      </label>

      <HashRow label="Your text" hash={hashA} />
      <HashRow label={`Last character changed ("${flipLastChar(text)}")`} hash={hashB} compareTo={hashA} />

      {hashA && hashB && (
        <p className="text-xs text-ink-3">
          Changing a single character flipped{' '}
          <span className="font-semibold text-accent">
            {diffCount} of {hashA.length}
          </span>{' '}
          hex characters ({Math.round((diffCount / hashA.length) * 100)}%) — that's the avalanche
          effect. There's no way to go backward from either hash to recover the original text.
        </p>
      )}
    </div>
  );
}

function HashRow({ label, hash, compareTo }: { label: string; hash: string; compareTo?: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="label-mono">{label}</span>
      <div className="flex flex-wrap gap-[2px] rounded-xl border border-white/8 bg-bg-sunken p-2 font-mono text-xs">
        {hash
          ? [...hash].map((char, i) => (
              <span
                key={i}
                className={`flex h-5 w-5 items-center justify-center rounded ${
                  compareTo && compareTo[i] !== char ? 'bg-danger/30 text-ink-1' : 'text-ink-3'
                }`}
              >
                {char}
              </span>
            ))
          : <span className="text-ink-4">hashing…</span>}
      </div>
    </div>
  );
}
