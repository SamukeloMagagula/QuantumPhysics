import { useMemo, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Line, OrbitControls } from '@react-three/drei';

const INK_3 = '#7a7a74';
const INK_1 = '#141414';
const ACCENT = '#a9c200';
const DANGER = '#e6453c';

const LENGTH = 3;
const AMPLITUDE = 0.8;

function wavePoints(angleDeg: number, upTo = LENGTH): [number, number, number][] {
  const angle = (angleDeg * Math.PI) / 180;
  const pts: [number, number, number][] = [];
  for (let i = 0; i <= 60; i++) {
    const z = (i / 60) * upTo - LENGTH / 2;
    const s = Math.sin((z + LENGTH / 2) * Math.PI * 1.5) * AMPLITUDE;
    pts.push([Math.cos(angle) * s, Math.sin(angle) * s, z]);
  }
  return pts;
}

function filterAxes(basis: '+' | 'x'): [number, number] {
  return basis === '+' ? [0, 90] : [45, 135];
}

function PolarizationScene({
  photonAngle,
  basis,
  result,
}: {
  photonAngle: number;
  basis: '+' | 'x';
  result: { passed: boolean; outAngle: number } | null;
}) {
  const incomingWave = useMemo(
    () => wavePoints(photonAngle, result ? LENGTH / 2 : LENGTH),
    [photonAngle, result],
  );
  const outgoingWave = useMemo(() => {
    if (!result || !result.passed) return null;
    const angle = (result.outAngle * Math.PI) / 180;
    const pts: [number, number, number][] = [];
    for (let i = 0; i <= 30; i++) {
      const z = (i / 30) * (LENGTH / 2) + 0;
      const s = Math.sin((z + LENGTH / 2) * Math.PI * 1.5) * AMPLITUDE;
      pts.push([Math.cos(angle) * s, Math.sin(angle) * s, z]);
    }
    return pts;
  }, [result]);

  const axes = filterAxes(basis);

  return (
    <>
      <ambientLight intensity={0.9} />
      <directionalLight position={[3, 3, 3]} intensity={0.5} />

      <Line points={[[0, 0, -LENGTH / 2 - 0.3], [0, 0, LENGTH / 2 + 0.3]]} color={INK_3} lineWidth={1} />

      <Line points={incomingWave} color={result && !result.passed ? DANGER : ACCENT} lineWidth={2.5} />
      {outgoingWave && <Line points={outgoingWave} color={ACCENT} lineWidth={2.5} />}

      <group position={[0, 0, 0]}>
        <mesh>
          <planeGeometry args={[1.8, 1.8]} />
          <meshBasicMaterial color={INK_3} transparent opacity={0.08} side={2} />
        </mesh>
        {axes.map((a, i) => {
          const rad = (a * Math.PI) / 180;
          return (
            <Line
              key={i}
              points={[
                [-Math.cos(rad) * 0.85, -Math.sin(rad) * 0.85, 0],
                [Math.cos(rad) * 0.85, Math.sin(rad) * 0.85, 0],
              ]}
              color={INK_1}
              lineWidth={2}
            />
          );
        })}
      </group>

      <OrbitControls enablePan={false} enableZoom={false} />
    </>
  );
}

export default function PolarizationSim() {
  const [photonAngle, setPhotonAngle] = useState(30);
  const [basis, setBasis] = useState<'+' | 'x'>('+');
  const [result, setResult] = useState<{ passed: boolean; outAngle: number } | null>(null);

  function handleSend() {
    const axes = filterAxes(basis);
    const diffs = axes.map((a) => {
      const raw = Math.abs(photonAngle - a);
      return Math.min(raw, 180 - raw);
    });
    const nearestIndex = diffs[0] <= diffs[1] ? 0 : 1;
    const delta = diffs[nearestIndex];
    const passProbability = Math.cos((delta * Math.PI) / 180) ** 2;
    const passed = Math.random() < passProbability;
    setResult({ passed, outAngle: axes[nearestIndex] });
  }

  function handleReset() {
    setResult(null);
  }

  return (
    <div className="flex flex-col gap-4">
      <p className="text-xs text-ink-3">
        A photon's polarization is the direction its electric field oscillates as it travels. A
        filter set to a basis only reliably passes light aligned to its own axes — anything in
        between passes or blocks probabilistically (Malus's law), and if it passes, it comes out
        snapped to the filter's axis. This is the physical mechanism behind BB84: measuring in the
        wrong basis scrambles the result.
      </p>

      <div className="h-72 w-full overflow-hidden rounded-xl border border-black/8 bg-bg-sunken sm:h-96">
        <Canvas camera={{ position: [2.6, 1.8, 2.6], fov: 45 }}>
          <PolarizationScene photonAngle={photonAngle} basis={basis} result={result} />
        </Canvas>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:gap-6">
        <label className="flex flex-1 flex-col gap-1">
          <span className="label-mono">Photon polarization — {photonAngle}°</span>
          <input
            type="range"
            min={0}
            max={179}
            value={photonAngle}
            disabled={result !== null}
            onChange={(e) => setPhotonAngle(Number(e.target.value))}
            className="range-field"
          />
        </label>

        <label className="flex items-center gap-2 text-sm text-ink-2">
          <span className="label-mono">Filter basis</span>
          <select
            value={basis}
            disabled={result !== null}
            onChange={(e) => setBasis(e.target.value as '+' | 'x')}
            className="select-field rounded-lg border border-black/10 bg-black/5 px-2 py-1.5 text-sm text-ink-1 outline-none focus:border-accent/50"
          >
            <option value="+">+ (0° / 90°)</option>
            <option value="x">x (45° / 135°)</option>
          </select>
        </label>
      </div>

      <div className="flex items-center gap-3">
        {result === null ? (
          <button type="button" className="btn-primary" onClick={handleSend}>
            Send photon through filter
          </button>
        ) : (
          <>
            <p className="text-sm font-semibold text-ink-1">
              {result.passed ? `Passed — snapped to ${result.outAngle}°` : 'Blocked'}
            </p>
            <button type="button" className="btn-ghost" onClick={handleReset}>
              Reset
            </button>
          </>
        )}
      </div>
    </div>
  );
}
