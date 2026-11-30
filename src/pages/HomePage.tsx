import { Link } from 'react-router-dom';
import { courses, findCourseForModule } from '../data/courses';
import CourseCard from '../components/CourseCard';
import GlassPanel from '../components/GlassPanel';
import GhostText from '../components/GhostText';
import { getProgress } from '../lib/progress';

const highlights = [
  {
    title: 'Structured modules',
    text: 'Every course is broken into bite-sized modules with clear lessons, so you always know what to learn next.',
  },
  {
    title: 'Quizzes that check understanding',
    text: 'Pass a short quiz at the end of each module to prove what you\'ve learned before moving on.',
  },
  {
    title: 'Certificates you can keep',
    text: 'Pass a module and instantly download a certificate — plus a bonus certificate for finishing a whole course.',
  },
];

function getWelcomeBack() {
  const progress = getProgress();
  const passed = Object.entries(progress.modules).filter(([, p]) => p.passed);
  if (passed.length === 0) return null;

  const certCount =
    passed.filter(([, p]) => p.certIssued).length + Object.values(progress.courseCerts).filter(Boolean).length;
  const mostRecent = [...passed].sort((a, b) => (b[1].passedAt ?? '').localeCompare(a[1].passedAt ?? ''))[0];
  const continueCourse = findCourseForModule(mostRecent[0]);

  return { modulesCompleted: passed.length, certCount, continueCourse };
}

export default function HomePage() {
  const welcomeBack = getWelcomeBack();

  return (
    <div className="flex flex-col gap-20">
      <section className="relative overflow-hidden pt-10 pb-8">
        <GhostText text="PHANTOMQ" className="left-1/2 top-4 w-full -translate-x-1/2 text-center" />

        <p className="label-mono relative mb-10 max-w-xs text-left normal-case tracking-normal text-ink-3 lg:ml-auto lg:text-right">
          We turn quantum physics, encryption, and AI into courses you can actually finish — from
          first lesson to a real certificate.
        </p>

        <div className="relative grid gap-6 sm:gap-8 lg:grid-cols-[280px_1fr] lg:items-end">
          <GlassPanel tone="accent" className="order-2 flex flex-col gap-4 p-6 lg:order-1">
            <div className="font-display text-xl">
              PhantomQ<sup className="text-[0.5em]">®</sup>
            </div>
            <p className="text-sm">
              Research Hub for quantum physics, encryption, and AI — built to teach by doing.
            </p>
            <p className="text-sm font-bold">3 courses · 11 modules · real certificates</p>
            <a href="#courses" className="label-mono mt-2 inline-flex items-center gap-1 normal-case tracking-normal">
              Details <span aria-hidden="true">{'→'}</span>
            </a>
          </GlassPanel>

          <h1 className="font-display order-1 text-left text-[2.5rem] leading-[0.95] sm:text-6xl lg:order-2 lg:text-right lg:text-7xl">
            Learning
            <br />
            quantum physics
            <br />
            that actually
            <br />
            clicks
          </h1>
        </div>

        <div className="relative mt-8 flex items-center justify-start gap-4 lg:justify-end">
          <span className="label-mono normal-case tracking-normal">Start learning</span>
          <a href="#courses" className="btn-circle text-xl" aria-label="Start learning">
            {'↗'}
          </a>
        </div>

        <div className="relative mt-16 flex flex-wrap items-end justify-between gap-4 border-t border-black/10 pt-6">
          <div>
            <div className="font-display text-3xl">Est. 2026</div>
            <div className="label-mono mt-1">{'// phantomq'}</div>
          </div>
          <p className="label-mono text-right">Research Hub — Quantum / Encryption / AI</p>
        </div>
      </section>

      {welcomeBack && (
        <GlassPanel className="flex flex-wrap items-center justify-between gap-4 p-5">
          <div>
            <div className="label-mono mb-1">Welcome back</div>
            <p className="text-ink-2">
              <span className="font-semibold text-ink-1">{welcomeBack.modulesCompleted}</span> module
              {welcomeBack.modulesCompleted === 1 ? '' : 's'} completed ·{' '}
              <span className="font-semibold text-ink-1">{welcomeBack.certCount}</span> certificate
              {welcomeBack.certCount === 1 ? '' : 's'} earned
            </p>
          </div>
          {welcomeBack.continueCourse && (
            <Link to={`/courses/${welcomeBack.continueCourse.id}`} className="btn-primary">
              Continue {welcomeBack.continueCourse.title}
            </Link>
          )}
        </GlassPanel>
      )}

      <section id="courses" className="flex flex-col gap-6">
        <div>
          <div className="label-mono mb-2">Courses</div>
          <h2 className="font-display text-2xl">Pick a path</h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </section>

      <section className="grid gap-6 sm:grid-cols-3">
        {highlights.map((h) => (
          <GlassPanel key={h.title} className="p-6">
            <h3 className="font-display mb-2 text-lg">{h.title}</h3>
            <p className="text-sm text-ink-3">{h.text}</p>
          </GlassPanel>
        ))}
      </section>
    </div>
  );
}
