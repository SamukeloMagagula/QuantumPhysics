import { lazy, Suspense } from 'react';
import type { SimulationId } from '../../types';
import GlassPanel from '../GlassPanel';
import SuperpositionSim from './SuperpositionSim';
import EntanglementSim from './EntanglementSim';
import BB84Sim from './BB84Sim';
import HashingSim from './HashingSim';

// Three.js + react-three-fiber/drei are heavy (~1MB) — lazy-load these so the rest of the app's
// initial bundle doesn't pay for it until a learner actually opens a 3D simulation.
const BlochSphereSim = lazy(() => import('./BlochSphereSim'));
const PolarizationSim = lazy(() => import('./PolarizationSim'));
const NeuralNetSim = lazy(() => import('./NeuralNetSim'));

const SIMULATIONS: Record<SimulationId, React.ComponentType> = {
  superposition: SuperpositionSim,
  entanglement: EntanglementSim,
  bb84: BB84Sim,
  hashing: HashingSim,
  'bloch-sphere': BlochSphereSim,
  polarization: PolarizationSim,
  'neural-net': NeuralNetSim,
};

const LABELS: Record<SimulationId, string> = {
  superposition: 'Interactive simulation',
  entanglement: 'Interactive simulation',
  bb84: 'Interactive simulation',
  hashing: 'Interactive simulation',
  'bloch-sphere': 'Interactive 3D simulation',
  polarization: 'Interactive 3D simulation',
  'neural-net': 'Interactive 3D simulation',
};

export default function SimulationBlock({ id }: { id: SimulationId }) {
  const Sim = SIMULATIONS[id];
  return (
    <GlassPanel className="p-5">
      <div className="label-mono mb-4">{LABELS[id]}</div>
      <Suspense fallback={<p className="text-sm text-ink-3">Loading 3D simulation…</p>}>
        <Sim />
      </Suspense>
    </GlassPanel>
  );
}
