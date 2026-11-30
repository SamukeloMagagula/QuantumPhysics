import { useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { findCourseForModule, getCourse, getCourseModules, getModule } from '../data/courses';
import GlassPanel from '../components/GlassPanel';
import ModuleSidebar from '../components/ModuleSidebar';
import ContentRenderer from '../components/ContentRenderer';
import VideoEmbed from '../components/VideoEmbed';
import ListenBar from '../components/ListenBar';
import QuizRunner from '../components/QuizRunner';
import CertificateModal from '../components/CertificateModal';
import { getModuleProgress, markCertIssued } from '../lib/progress';

export default function ModulePage() {
  const { courseId = '', moduleId = '' } = useParams();
  const course = getCourse(courseId);
  const mod = getModule(moduleId);
  const [showCert, setShowCert] = useState(false);
  const [justPassed, setJustPassed] = useState(false);

  if (!course || !mod || findCourseForModule(moduleId)?.id !== courseId) {
    return <Navigate to="/" replace />;
  }

  const modules = getCourseModules(courseId);
  const index = modules.findIndex((m) => m.id === moduleId);
  const next = modules[index + 1];
  const progressEntry = getModuleProgress(moduleId);
  const passed = progressEntry?.passed || justPassed;
  const certIssued = progressEntry?.certIssued ?? false;

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <Link to={`/courses/${courseId}`} className="label-mono text-ink-3 hover:text-ink-1">
          {'←'} {course.title}
        </Link>
        <h1 className="font-display text-3xl">{mod.title}</h1>
        <p className="text-ink-3">{mod.summary}</p>
        <span className="label-mono">{mod.estMinutes} min read</span>
      </div>

      <ListenBar mod={mod} />

      <div className="md:hidden">
        <ModuleSidebar courseId={courseId} modules={modules} variant="pills" />
      </div>

      <div className="grid gap-6 md:grid-cols-[280px_1fr]">
        <GlassPanel className="hidden p-3 md:block">
          <ModuleSidebar courseId={courseId} modules={modules} />
        </GlassPanel>

        <div className="flex flex-col gap-6">
          <GlassPanel className="p-6">
            <ContentRenderer blocks={mod.content} />
          </GlassPanel>

          {mod.video && <VideoEmbed video={mod.video} />}

          <QuizRunner
            moduleId={mod.id}
            questions={mod.quiz}
            onPassed={() => setJustPassed(true)}
          />

          {passed && (
            <GlassPanel className="flex flex-wrap items-center justify-between gap-4 border-ok/30 p-5">
              <div>
                <p className="font-medium text-ink-1">Module passed!</p>
                <p className="text-sm text-ink-3">Download your certificate, then continue to the next module.</p>
              </div>
              <div className="flex gap-3">
                <button type="button" className="btn-primary" onClick={() => setShowCert(true)}>
                  {certIssued ? 'View certificate' : 'Get certificate'}
                </button>
                {next && (
                  <Link to={`/courses/${courseId}/modules/${next.id}`} className="btn-ghost">
                    Next module {'→'}
                  </Link>
                )}
              </div>
            </GlassPanel>
          )}
        </div>
      </div>

      {showCert && (
        <CertificateModal
          kind="module"
          title={mod.title}
          subtitle={`${course.title} — module ${index + 1} of ${modules.length}`}
          onClose={() => setShowCert(false)}
          onIssued={() => markCertIssued(mod.id)}
        />
      )}
    </div>
  );
}
