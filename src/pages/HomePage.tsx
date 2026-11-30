import { courses } from '../data/courses';
import CourseCard from '../components/CourseCard';
import GlassPanel from '../components/GlassPanel';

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

export default function HomePage() {
  return (
    <div className="flex flex-col gap-20">
      <section className="relative flex flex-col items-center gap-6 py-16 text-center">
        <div className="bg-aurora" />
        <div className="bg-grid absolute inset-0" />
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
