import { Link } from 'react-router-dom';
import { courses, getCourseModules, getModule } from '../data/courses';
import GlassPanel from '../components/GlassPanel';
import { downloadCertificate } from '../lib/certificate';
import { getLearnerName, getProgress, isCourseCertIssued } from '../lib/progress';

export default function CertificatesPage() {
  const progress = getProgress();
  const learnerName = getLearnerName();

  const moduleCerts = Object.entries(progress.modules)
    .filter(([, p]) => p.passed && p.certIssued)
    .map(([moduleId, p]) => ({ moduleId, mod: getModule(moduleId), passedAt: p.passedAt }))
    .filter((c) => c.mod);

  const courseCerts = courses.filter((c) => isCourseCertIssued(c.id));

  const hasAny = moduleCerts.length > 0 || courseCerts.length > 0;

  function redownloadModule(moduleId: string) {
    const mod = getModule(moduleId);
    if (!mod || !learnerName) return;
    const course = courses.find((c) => c.moduleIds.includes(moduleId));
    const modules = course ? getCourseModules(course.id) : [];
    const index = modules.findIndex((m) => m.id === moduleId);
    downloadCertificate(
      {
        learnerName,
        title: mod.title,
        subtitle: course ? `${course.title} — module ${index + 1} of ${modules.length}` : '',
        date: new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }),
        kind: 'module',
      },
      `${mod.title.replace(/\s+/g, '-').toLowerCase()}-certificate.png`
    );
  }

  function redownloadCourse(courseId: string) {
    const course = courses.find((c) => c.id === courseId);
    if (!course || !learnerName) return;
    downloadCertificate(
      {
        learnerName,
        title: course.title,
        subtitle: 'PhantomQ Research Hub course completion',
        date: new Date().toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' }),
        kind: 'course',
      },
      `${course.title.replace(/\s+/g, '-').toLowerCase()}-course-certificate.png`
    );
  }

  return (
    <div className="flex flex-col gap-8">
      <div>
        <div className="label-mono mb-2">Certificates</div>
        <h1 className="font-display text-3xl">Your certificates</h1>
        <p className="mt-2 max-w-xl text-ink-3">
          Every module and course certificate you've earned, ready to re-download anytime.
        </p>
      </div>

      {!hasAny && (
        <GlassPanel className="p-8 text-center">
          <p className="text-ink-2">No certificates yet.</p>
          <p className="mb-4 text-sm text-ink-3">Pass a module quiz to earn your first one.</p>
          <Link to="/" className="btn-primary">
            Browse courses
          </Link>
        </GlassPanel>
      )}

      {courseCerts.length > 0 && (
        <section className="flex flex-col gap-4">
          <h2 className="label-mono">Course certificates</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {courseCerts.map((course) => (
              <GlassPanel key={course.id} hoverable className="flex items-center justify-between gap-4 p-5">
                <div>
                  <p className="font-medium text-ink-1">{course.title}</p>
                  <p className="label-mono">Course completed</p>
                </div>
                <button type="button" className="btn-ghost" onClick={() => redownloadCourse(course.id)}>
                  Download
                </button>
              </GlassPanel>
            ))}
          </div>
        </section>
      )}

      {moduleCerts.length > 0 && (
        <section className="flex flex-col gap-4">
          <h2 className="label-mono">Module certificates</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {moduleCerts.map(({ moduleId, mod }) => (
              <GlassPanel key={moduleId} hoverable className="flex items-center justify-between gap-4 p-5">
                <div>
                  <p className="font-medium text-ink-1">{mod!.title}</p>
                  <p className="label-mono">Module passed</p>
                </div>
                <button type="button" className="btn-ghost" onClick={() => redownloadModule(moduleId)}>
                  Download
                </button>
              </GlassPanel>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
