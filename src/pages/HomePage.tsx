import { Link } from 'react-router-dom';
import { courses, findCourseForModule } from '../data/courses';
import CourseCard from '../components/CourseCard';
import GlassPanel from '../components/GlassPanel';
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
      <section className="relative flex flex-col items-center gap-6 overflow-hidden py-16 text-center">
        <div className="bg-aurora" />
        <div className="bg-grid absolute inset-0" />
        <OrbitGraphic />
        <div className="label-mono relative">Quantum · Encryption · AI</div>
        <h1 className="font-display relative max-w-3xl text-4xl sm:text-5xl">
          Learn quantum physics, encryption, and AI — one module at a time
        </h1>
        <p className="relative max-w-xl text-ink-3">
          Structured, bite-sized courses built around real quantum concepts — with quizzes that check your
          understanding and certificates to show what you've mastered.
        </p>
        <a href="#courses" className="btn-primary relative">
          Start learning
        </a>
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

function OrbitGraphic() {
  return (
    <svg
      className="pointer-events-none relative h-28 w-28 text-accent-2 sm:h-36 sm:w-36"
      viewBox="0 0 48 48"
      fill="none"
    >
      <circle cx="24" cy="24" r="4.5" fill="currentColor" className="text-accent" />
      <g stroke="currentColor" strokeWidth="1.5" opacity="0.7">
        <ellipse
          cx="24"
          cy="24"
          rx="20"
          ry="8"
          style={{ transformOrigin: '24px 24px' }}
          className="orbit-ring animate-[spin_18s_linear_infinite]"
        />
        <ellipse
          cx="24"
          cy="24"
          rx="20"
          ry="8"
          transform="rotate(60 24 24)"
          style={{ transformOrigin: '24px 24px' }}
          className="orbit-ring animate-[spin_24s_linear_infinite_reverse]"
        />
        <ellipse
          cx="24"
          cy="24"
          rx="20"
          ry="8"
          transform="rotate(120 24 24)"
          style={{ transformOrigin: '24px 24px' }}
          className="orbit-ring animate-[spin_30s_linear_infinite]"
        />
      </g>
      <circle cx="44" cy="24" r="2" fill="currentColor" className="text-accent" />
      <circle cx="14" cy="38.9" r="2" fill="currentColor" className="text-accent" />
    </svg>
  );
}
