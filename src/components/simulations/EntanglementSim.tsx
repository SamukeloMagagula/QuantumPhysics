import { useState } from 'react';

type Spin = '↑' | '↓' | null;

export default function EntanglementSim() {
  const [spinA, setSpinA] = useState<Spin>(null);
  const [spinB, setSpinB] = useState<Spin>(null);
  const [pulse, setPulse] = useState(0);

  function handleMeasure() {
    const a: Spin = Math.random() < 0.5 ? '↑' : '↓';
    const b: Spin = a === '↑' ? '↓' : '↑';
    setSpinA(a);
    setSpinB(b);
    setPulse((p) => p + 1);
  }

  function handleReset() {
    setSpinA(null);
    setSpinB(null);
  }

  return (
    <div className="flex flex-col items-center gap-5">
      <div className="flex items-center gap-6">
        <Particle label="A" spin={spinA} />
        <div key={pulse} className="relative h-px w-16 bg-white/10">
          {spinA !== null && (
            <div className="absolute inset-0 animate-[pulseline_0.6s_ease-out] bg-accent" />
          )}
        </div>
        <Particle label="B" spin={spinB} />
      </div>

      <div className="flex gap-3">
        <button type="button" className="btn-primary" onClick={handleMeasure}>
          Measure A
        </button>
        <button type="button" className="btn-ghost" onClick={handleReset}>
          New entangled pair
        </button>
      </div>

      {spinA !== null && (
        <p className="max-w-md text-center text-xs text-ink-3">
          The instant A was measured as {spinA}, B became {spinB} — but nothing was sent between
          them faster than light. Bob only learns this correlation once Alice tells him her result
          through an ordinary channel.
        </p>
      )}

      <style>{`
        @keyframes pulseline {
          from { transform: scaleX(0); transform-origin: left; opacity: 1; }
          to { transform: scaleX(1); transform-origin: left; opacity: 0.4; }
        }
      `}</style>
    </div>
  );
}

function Particle({ label, spin }: { label: string; spin: Spin }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div
        className={`flex h-20 w-20 items-center justify-center rounded-full border-2 text-2xl font-bold ${
          spin === null ? 'border-accent-2/40 text-ink-3' : 'border-accent text-ink-1'
        }`}
        style={{
          background: spin === null ? 'rgba(129,140,248,0.08)' : 'rgba(94,234,212,0.15)',
        }}
      >
        {spin ?? '?'}
      </div>
      <span className="label-mono">Particle {label}</span>
    </div>
  );
}
