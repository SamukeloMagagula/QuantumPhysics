import type { SimulationId } from '../../types';
import GlassPanel from '../GlassPanel';
import SuperpositionSim from './SuperpositionSim';
import EntanglementSim from './EntanglementSim';
import BB84Sim from './BB84Sim';
import HashingSim from './HashingSim';

const SIMULATIONS: Record<SimulationId, React.ComponentType> = {
  superposition: SuperpositionSim,
  entanglement: EntanglementSim,
  bb84: BB84Sim,
  hashing: HashingSim,
};

export default function SimulationBlock({ id }: { id: SimulationId }) {
  const Sim = SIMULATIONS[id];
  return (
    <GlassPanel className="p-5">
      <div className="label-mono mb-4">Interactive simulation</div>
      <Sim />
    </GlassPanel>
  );
}
