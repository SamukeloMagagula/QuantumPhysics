import { NavLink } from 'react-router-dom';
import type { Module } from '../types';
import { getProgress } from '../lib/progress';

type ModuleSidebarProps = {
  courseId: string;
  modules: Module[];
};

export default function ModuleSidebar({ courseId, modules }: ModuleSidebarProps) {
  const progress = getProgress();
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
                isActive ? 'bg-white/8' : 'hover:bg-white/5'
              }`
            }
          >
            <span
              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                passed ? 'bg-ok/20 text-ok' : 'bg-white/8 text-ink-3'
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
