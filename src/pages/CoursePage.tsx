import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { getCourse, getCourseModules } from '../data/courses';
import GlassPanel from '../components/GlassPanel';
import ProgressBar from '../components/ProgressBar';
import ModuleSidebar from '../components/ModuleSidebar';
import CertificateModal from '../components/CertificateModal';
import { areAllModulesPassed, getProgress, isCourseCertIssued, markCourseCertIssued } from '../lib/progress';

export default function CoursePage() {
  const { courseId = '' } = useParams();
  const course = getCourse(courseId);
  const [showCert, setShowCert] = useState(false);
  const [, forceRender] = useState(0);

  if (!course) return <Navigate to="/" replace />;

  const modules = getCourseModules(courseId);
  const progress = getProgress();
  const completed = modules.filter((m) => progress.modules[m.id]?.passed).length;
  const allPassed = areAllModulesPassed(course.moduleIds);
  const certIssued = isCourseCertIssued(courseId);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-3">
        <Link to="/" className="label-mono text-ink-3 hover:text-ink-1">
          {'←'} All courses
        </Link>
        <div className="flex items-center gap-3">
          <span className="label-mono rounded-full border border-black/15 px-2.5 py-1 text-ink-1">{course.icon}</span>
          <h1 className="font-display text-3xl">{course.title}</h1>
        </div>
        <p className="max-w-2xl text-ink-3">{course.tagline}</p>
        <div className="max-w-md">
          <ProgressBar completed={completed} total={modules.length} accent={course.accent} />
        </div>
      </div>

      {allPassed && (
        <GlassPanel className="flex flex-wrap items-center justify-between gap-4 border-ok/30 p-5">
          <div>
            <p className="font-medium text-ink-1">You've completed every module in this course.</p>
            <p className="text-sm text-ink-3">Claim your course completion certificate.</p>
          </div>
          <button type="button" className="btn-primary" onClick={() => setShowCert(true)}>
            {certIssued ? 'View certificate' : 'Get certificate'}
          </button>
        </GlassPanel>
      )}

      <div className="grid gap-6 md:grid-cols-[280px_1fr]">
        <GlassPanel className="p-3">
          <ModuleSidebar courseId={courseId} modules={modules} />
        </GlassPanel>
        <div className="flex flex-col gap-4">
          {modules.map((mod, i) => {
            const passed = progress.modules[mod.id]?.passed;
            return (
              <Link key={mod.id} to={`/courses/${courseId}/modules/${mod.id}`}>
                <GlassPanel hoverable className="flex items-center gap-4 p-5">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-bold ${
                      passed ? 'bg-ok/20 text-ok' : 'bg-black/8 text-ink-3'
                    }`}
                  >
                    {passed ? '✓' : i + 1}
                  </span>
                  <div className="flex-1">
                    <h3 className="font-medium text-ink-1">{mod.title}</h3>
                    <p className="text-sm text-ink-3">{mod.summary}</p>
                  </div>
                  <span className="label-mono shrink-0">{mod.estMinutes} min</span>
                </GlassPanel>
              </Link>
            );
          })}
        </div>
      </div>

      {showCert && (
        <CertificateModal
          kind="course"
          title={course.title}
          subtitle="PhantomQ Research Hub course completion"
          onClose={() => setShowCert(false)}
          onIssued={() => {
            markCourseCertIssued(courseId);
            forceRender((n) => n + 1);
          }}
        />
      )}
    </div>
  );
}
