import { Link } from 'react-router-dom';
import type { Course } from '../types';
import GlassPanel from './GlassPanel';
import ProgressBar from './ProgressBar';
import { getCourseModules } from '../data/courses';
import { getProgress } from '../lib/progress';

export default function CourseCard({ course }: { course: Course }) {
  const modules = getCourseModules(course.id);
  const progress = getProgress();
  const completed = modules.filter((m) => progress.modules[m.id]?.passed).length;

  return (
    <Link to={`/courses/${course.id}`} className="block">
      <GlassPanel hoverable className="flex h-full flex-col gap-4 p-6">
        <div className="flex items-center gap-3">
          <span className="label-mono rounded-full border border-black/15 px-2.5 py-1 text-ink-1">{course.icon}</span>
          <h3 className="font-display text-xl">{course.title}</h3>
        </div>
        <p className="flex-1 text-sm text-ink-3">{course.tagline}</p>
        <div className="label-mono">{modules.length} modules</div>
        <ProgressBar completed={completed} total={modules.length} accent={course.accent} />
      </GlassPanel>
    </Link>
  );
}
