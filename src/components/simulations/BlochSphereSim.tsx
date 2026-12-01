import { useMemo, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Line, OrbitControls } from '@react-three/drei';

const INK_3 = '#7a7a74';
const INK_1 = '#141414';
const ACCENT = '#a9c200';

function toVector(thetaDeg: number, phiDeg: number): [number, number, number] {
  const theta = (thetaDeg * Math.PI) / 180;
  const phi = (phiDeg * Math.PI) / 180;
  return [Math.sin(theta) * Math.cos(phi), Math.cos(theta), Math.sin(theta) * Math.sin(phi)];
}

function Axis({ from, to }: { from: [number, number, number]; to: [number, number, number] }) {
  return <Line points={[from, to]} color={INK_3} lineWidth={1} />;
}

function BlochScene({ theta, phi }: { theta: number; phi: number }) {
  const tip = useMemo(() => toVector(theta, phi), [theta, phi]);
  const circlePoints = useMemo(() => {
    const pts: [number, number, number][] = [];
    for (let i = 0; i <= 64; i++) {
      const a = (i / 64) * Math.PI * 2;
      pts.push([Math.cos(a), 0, Math.sin(a)]);
    }
    return pts;
  }, []);

  return (
    <>
      <ambientLight intensity={0.9} />
      <directionalLight position={[3, 3, 3]} intensity={0.5} />

      <mesh>
        <sphereGeometry args={[1, 32, 20]} />
        <meshBasicMaterial color={INK_3} wireframe transparent opacity={0.35} />
      </mesh>

      <Axis from={[-1.3, 0, 0]} to={[1.3, 0, 0]} />
      <Axis from={[0, -1.3, 0]} to={[0, 1.3, 0]} />
      <Axis from={[0, 0, -1.3]} to={[0, 0, 1.3]} />
      <Line points={circlePoints} color={INK_3} lineWidth={1} />

      <mesh position={[0, 1, 0]}>
        <sphereGeometry args={[0.035, 12, 12]} />
        <meshBasicMaterial color={INK_1} />
      </mesh>
      <mesh position={[0, -1, 0]}>
        <sphereGeometry args={[0.035, 12, 12]} />
        <meshBasicMaterial color={INK_1} />
      </mesh>

      <Line points={[[0, 0, 0], tip]} color={ACCENT} lineWidth={3} />
      <mesh position={tip}>
        <sphereGeometry args={[0.055, 16, 16]} />
        <meshBasicMaterial color={ACCENT} />
      </mesh>

      <OrbitControls enablePan={false} enableZoom={false} />
    </>
  );
}

export default function BlochSphereSim() {
  const [theta, setTheta] = useState(90);
  const [phi, setPhi] = useState(0);
  const [measured, setMeasured] = useState<0 | 1 | null>(null);

  const pZero = Math.cos((theta * Math.PI) / 360) ** 2;
  const displayTheta = measured === 0 ? 0 : measured === 1 ? 180 : theta;

  function handleMeasure() {
    const outcome: 0 | 1 = Math.random() < pZero ? 0 : 1;
    setMeasured(outcome);
  }

  function handleReset() {
    setMeasured(null);
  }

  return (
    <div className="flex flex-col gap-4">
      <p className="text-xs text-ink-3">
        Drag to rotate. The angle θ sets how likely the qubit is to measure as |0⟩ vs |1⟩; the phase
        φ rotates the state around the equator without changing those odds — a real property of
        qubits a 2D view can't show.
      </p>

      <div className="h-72 w-full overflow-hidden rounded-xl border border-black/8 bg-bg-sunken sm:h-96">
        <Canvas camera={{ position: [2.4, 1.8, 2.4], fov: 45 }}>
          <BlochScene theta={displayTheta} phi={phi} />
        </Canvas>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:gap-6">
        <label className="flex flex-1 flex-col gap-1">
          <span className="label-mono">θ (superposition angle) — {Math.round(theta)}°</span>
          <input
            type="range"
            min={0}
            max={180}
            value={theta}
            disabled={measured !== null}
            onChange={(e) => setTheta(Number(e.target.value))}
            className="range-field"
          />
        </label>
        <label className="flex flex-1 flex-col gap-1">
          <span className="label-mono">φ (phase) — {Math.round(phi)}°</span>
          <input
            type="range"
            min={0}
            max={360}
            value={phi}
            disabled={measured !== null}
            onChange={(e) => setPhi(Number(e.target.value))}
            className="range-field"
          />
        </label>
      </div>

      <p className="label-mono">P(|0⟩) = {Math.round(pZero * 100)}% · P(|1⟩) = {Math.round((1 - pZero) * 100)}%</p>

      <div className="flex items-center gap-3">
        {measured === null ? (
          <button type="button" className="btn-primary" onClick={handleMeasure}>
            Measure
          </button>
        ) : (
          <>
            <p className="text-sm font-semibold text-ink-1">Measured: |{measured}⟩</p>
            <button type="button" className="btn-ghost" onClick={handleReset}>
              Reset
            </button>
          </>
        )}
      </div>
    </div>
  );
}
