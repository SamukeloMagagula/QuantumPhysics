import type { ContentBlock } from '../types';
import SimulationBlock from './simulations/SimulationBlock';

const calloutStyles: Record<string, string> = {
  tip: 'border-accent/30 bg-accent/5 text-ink-1',
  warning: 'border-warn/30 bg-warn/5 text-ink-1',
  fact: 'border-accent-2/30 bg-accent-2/5 text-ink-1',
};

const calloutLabels: Record<string, string> = {
  tip: 'Tip',
  warning: 'Watch out',
  fact: 'Did you know',
};

export default function ContentRenderer({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <div className="flex flex-col gap-4">
      {blocks.map((block, i) => {
        switch (block.type) {
          case 'heading':
            return (
              <h2 key={i} className="font-display mt-4 text-2xl first:mt-0">
                {block.text}
              </h2>
            );
          case 'paragraph':
            return (
              <p key={i} className="leading-relaxed text-ink-2">
                {block.text}
              </p>
            );
          case 'list':
            return (
              <ul key={i} className="flex flex-col gap-2 pl-1">
                {block.items.map((item, j) => (
                  <li key={j} className="flex gap-3 leading-relaxed text-ink-2">
                    <span className="mt-1 text-accent">{'◆'}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            );
          case 'callout':
            return (
              <div key={i} className={`rounded-xl border p-4 ${calloutStyles[block.variant]}`}>
                <div className="label-mono mb-1">{calloutLabels[block.variant]}</div>
                <p className="leading-relaxed">{block.text}</p>
              </div>
            );
          case 'code':
            return (
              <pre key={i} className="overflow-x-auto rounded-xl border border-black/8 bg-bg-sunken p-4 font-mono text-sm text-ink-2">
                <code>{block.code}</code>
              </pre>
            );
          case 'simulation':
            return <SimulationBlock key={i} id={block.id} />;
          default:
            return null;
        }
      })}
    </div>
  );
}
