import { useEffect, useMemo, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Line, OrbitControls } from '@react-three/drei';

const INK_3 = '#c2c1ba';
const ACCENT = '#a9c200';
const INK_1 = '#141414';

const LAYER_SIZES = [4, 6, 6, 3];
const LAYER_GAP = 1.8;
const NODE_GAP = 0.5;

type Node = { pos: [number, number, number]; layer: number };

function buildNodes(): Node[][] {
  return LAYER_SIZES.map((count, layer) => {
    const cols = Math.ceil(Math.sqrt(count));
    const rows = Math.ceil(count / cols);
    const x = (layer - (LAYER_SIZES.length - 1) / 2) * LAYER_GAP;
    const nodes: Node[] = [];
    for (let i = 0; i < count; i++) {
      const row = Math.floor(i / cols);
      const col = i % cols;
      const y = (row - (rows - 1) / 2) * NODE_GAP;
      const z = (col - (cols - 1) / 2) * NODE_GAP;
      nodes.push({ pos: [x, y, z], layer });
    }
    return nodes;
  });
}

function NetworkScene({ activeLayer }: { activeLayer: number }) {
  const layers = useMemo(buildNodes, []);

  const edges = useMemo(() => {
    const lines: { from: Node; to: Node; toLayer: number }[] = [];
    for (let l = 0; l < layers.length - 1; l++) {
      for (const from of layers[l]) {
        for (const to of layers[l + 1]) {
          lines.push({ from, to, toLayer: l + 1 });
        }
      }
    }
    return lines;
  }, [layers]);

  return (
    <>
      <ambientLight intensity={1} />
      <directionalLight position={[3, 3, 3]} intensity={0.4} />

      {edges.map((edge, i) => (
        <Line
          key={i}
          points={[edge.from.pos, edge.to.pos]}
          color={edge.toLayer <= activeLayer ? ACCENT : INK_3}
          lineWidth={edge.toLayer <= activeLayer ? 1.5 : 0.75}
          transparent
          opacity={edge.toLayer <= activeLayer ? 0.9 : 0.3}
        />
      ))}

      {layers.map((nodes, l) =>
        nodes.map((node, i) => (
          <mesh key={`${l}-${i}`} position={node.pos}>
            <sphereGeometry args={[0.1, 16, 16]} />
            <meshBasicMaterial color={l <= activeLayer ? ACCENT : INK_1} />
          </mesh>
        )),
      )}

      <OrbitControls enablePan={false} enableZoom={false} />
    </>
  );
}

export default function NeuralNetSim() {
  const [activeLayer, setActiveLayer] = useState(-1);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return;
    if (activeLayer >= LAYER_SIZES.length - 1) {
      setRunning(false);
      return;
    }
    const timer = setTimeout(() => setActiveLayer((l) => l + 1), 500);
    return () => clearTimeout(timer);
  }, [running, activeLayer]);

  function handleRun() {
    setActiveLayer(-1);
    setRunning(true);
    setTimeout(() => setActiveLayer(0), 50);
  }

  function handleReset() {
    setRunning(false);
    setActiveLayer(-1);
  }

  const labels = ['Input', 'Hidden 1', 'Hidden 2', 'Output'];

  return (
    <div className="flex flex-col gap-4">
      <p className="text-xs text-ink-3">
        Drag to rotate and see the network's actual depth — each layer's neurons sit in a small 3D
        grid, not a flat line. Press run to watch a forward pass: data flows left to right, one
        layer lighting up after the next, exactly like the "layers of simple units" described above.
      </p>

      <div className="h-72 w-full overflow-hidden rounded-xl border border-black/8 bg-bg-sunken sm:h-96">
        <Canvas camera={{ position: [4, 3, 5], fov: 45 }}>
          <NetworkScene activeLayer={activeLayer} />
        </Canvas>
      </div>

      <div className="flex flex-wrap gap-3 text-xs text-ink-3">
        {labels.map((label, i) => (
          <span key={label} className={`label-mono rounded-full border px-2.5 py-1 ${i <= activeLayer ? 'border-accent text-ink-1' : 'border-black/10'}`}>
            {label} ({LAYER_SIZES[i]})
          </span>
        ))}
      </div>

      <div className="flex items-center gap-3">
        <button type="button" className="btn-primary" disabled={running} onClick={handleRun}>
          Run forward pass
        </button>
        <button type="button" className="btn-ghost" onClick={handleReset}>
          Reset
        </button>
      </div>
    </div>
  );
}
