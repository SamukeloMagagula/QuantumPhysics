import type { ReactNode } from 'react';

type GlassPanelProps = {
  children: ReactNode;
  className?: string;
  hoverable?: boolean;
  tone?: 'default' | 'accent';
};

export default function GlassPanel({ children, className = '', hoverable = false, tone = 'default' }: GlassPanelProps) {
  return (
    <div data-tone={tone} className={`glass-panel ${hoverable ? 'glass-card' : ''} ${className}`}>
      {children}
    </div>
  );
}
