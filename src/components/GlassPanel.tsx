import type { ReactNode } from 'react';

type GlassPanelProps = {
  children: ReactNode;
  className?: string;
  hoverable?: boolean;
};

export default function GlassPanel({ children, className = '', hoverable = false }: GlassPanelProps) {
  return <div className={`glass-panel ${hoverable ? 'glass-card' : ''} ${className}`}>{children}</div>;
}
