import { useState } from 'react';

export default function SuperpositionSim() {
  const [bias, setBias] = useState(50);
  const [result, setResult] = useState<0 | 1 | null>(null);
  const [counts, setCounts] = useState({ zero: 0, one: 0 });
  const [spinKey, setSpinKey] = useState(0);

  const total = counts.zero + counts.one;
  const pctOne = total ? Math.round((counts.one / total) * 100) : 0;

  function handleMeasure() {
    const isOne = Math.random() * 100 < bias;
    const outcome: 0 | 1 = isOne ? 1 : 0;
    setResult(outcome);
    setCounts((c) => (isOne ? { ...c, one: c.one + 1 } : { ...c, zero: c.zero + 1 }));
    setSpinKey((k) => k + 1);
  }

  function handleReset() {
    setResult(null);
    setCounts({ zero: 0, one: 0 });
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
        <div
          key={spinKey}
          className={`relative flex h-28 w-28 items-center justify-center rounded-full border-2 text-3xl font-bold ${
            result === null ? 'animate-[spin_1.2s_linear_infinite] border-accent-2/50' : 'border-accent'
          }`}
          style={{
            background:
              result === null
                ? 'conic-gradient(from 0deg, rgba(94,234,212,0.35), rgba(129,140,248,0.35), rgba(94,234,212,0.35))'
                : 'radial-gradient(circle, rgba(94,234,212,0.25), transparent)',
          }}
        >
          {result === null ? (
            <span className="text-sm text-ink-3">{'0 + 1'}</span>
          ) : (
            <span className="text-ink-1">{result}</span>
          )}
        </div>

        <div className="flex flex-col gap-3">
          <label className="flex flex-col gap-1">
            <span className="label-mono">P(measure 1) = {bias}%</span>
            <input
              type="range"
              min={0}
              max={100}
              value={bias}
              onChange={(e) => setBias(Number(e.target.value))}
              className="range-field w-48"
            />
          </label>
          <div className="flex gap-3">
            <button type="button" className="btn-primary" onClick={handleMeasure}>
              Measure
            </button>
            <button type="button" className="btn-ghost" onClick={handleReset}>
              Reset
            </button>
          </div>
        </div>
      </div>

      {total > 0 && (
        <div className="flex flex-col gap-2">
          <span className="label-mono">
            {total} measurement{total === 1 ? '' : 's'} · {pctOne}% came out 1
          </span>
          <div className="flex h-6 w-full overflow-hidden rounded-lg bg-white/8">
            <div
              className="flex h-full items-center justify-center bg-accent-2/60 text-xs text-ink-1 transition-[width]"
              style={{ width: `${total ? (counts.zero / total) * 100 : 0}%` }}
            >
              {counts.zero > 0 && `0: ${counts.zero}`}
            </div>
            <div
              className="flex h-full items-center justify-center bg-accent/60 text-xs text-bg-base transition-[width]"
              style={{ width: `${total ? (counts.one / total) * 100 : 0}%` }}
            >
              {counts.one > 0 && `1: ${counts.one}`}
            </div>
          </div>
          <p className="text-xs text-ink-3">
            The more times you measure, the closer the split gets to the {bias}% you set — that
            percentage is what the qubit's amplitudes actually encode.
          </p>
        </div>
      )}
    </div>
  );
}
