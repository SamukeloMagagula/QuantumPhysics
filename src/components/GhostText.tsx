export default function GhostText({ text, className = '' }: { text: string; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`ghost-text absolute ${className}`}
      style={{ fontSize: 'clamp(5.5rem, 18vw, 13rem)' }}
    >
      {text}
    </span>
  );
}
