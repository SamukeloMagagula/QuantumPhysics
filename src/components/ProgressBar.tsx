type ProgressBarProps = {
  completed: number;
  total: number;
  accent?: 'teal' | 'indigo';
};

export default function ProgressBar({ completed, total, accent = 'teal' }: ProgressBarProps) {
  const pct = total === 0 ? 0 : Math.round((completed / total) * 100);
  const gradient =
    accent === 'teal' ? 'from-accent to-[#89f1d7]' : 'from-accent-2 to-[#a5b4fc]';
  return (
    <div>
      <div className="mb-1 flex items-center justify-between">
        <span className="label-mono">{completed} / {total} modules</span>
        <span className="label-mono">{pct}%</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-white/8">
        <div
          className={`h-full rounded-full bg-gradient-to-r ${gradient} transition-all duration-500`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
