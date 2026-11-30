import { NavLink } from 'react-router-dom';
import type { Module } from '../types';
import { getProgress } from '../lib/progress';

type ModuleSidebarProps = {
  courseId: string;
  modules: Module[];
  variant?: 'list' | 'pills';
};

export default function ModuleSidebar({ courseId, modules, variant = 'list' }: ModuleSidebarProps) {
  const progress = getProgress();

  if (variant === 'pills') {
    return (
      <nav className="flex gap-2 overflow-x-auto pb-1">
        {modules.map((mod, i) => {
          const passed = progress.modules[mod.id]?.passed;
          return (
            <NavLink
              key={mod.id}
              to={`/courses/${courseId}/modules/${mod.id}`}
              className={({ isActive }) =>
                `flex shrink-0 items-center gap-2 rounded-full border px-3 py-1.5 text-xs transition-colors ${
                  isActive ? 'border-accent/50 bg-black/8 text-ink-1' : 'border-black/10 text-ink-3 hover:border-black/25'
                }`
              }
            >
              <span
                className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
                  passed ? 'bg-ok/20 text-ok' : 'bg-black/8 text-ink-3'
                }`}
              >
                {passed ? '✓' : i + 1}
              </span>
              <span className="whitespace-nowrap">{mod.title}</span>
            </NavLink>
          );
        })}
      </nav>
    );
  }

  return (
    <nav className="flex flex-col gap-1">
      {modules.map((mod, i) => {
        const passed = progress.modules[mod.id]?.passed;
        return (
          <NavLink
            key={mod.id}
            to={`/courses/${courseId}/modules/${mod.id}`}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors ${
                isActive ? 'bg-black/8' : 'hover:bg-black/5'
              }`
            }
          >
            <span
              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                passed ? 'bg-ok/20 text-ok' : 'bg-black/8 text-ink-3'
              }`}
            >
              {passed ? '✓' : i + 1}
            </span>
            <span className="text-sm text-ink-2">{mod.title}</span>
          </NavLink>
        );
      })}
    </nav>
  );
}
