# Quantum Academy

A structured learning platform for **Quantum Physics**, **Encryption**, and **AI** — built as a
separate, from-scratch project inspired by the UI of
[SamukeloMagagula/QuantumPhysics](https://github.com/SamukeloMagagula/QuantumPhysics) (lives on
its own branch in that same repo).

## What it is

- Three courses, each broken into bite-sized modules with real lesson content, a reference
  YouTube video, and a quiz.
- Pass a module's quiz (≥70%) to unlock a downloadable certificate (rendered client-side as a
  PNG). Finish every module in a course to unlock a course-completion certificate too.
- No backend or accounts — progress and certificates are tracked entirely in `localStorage`.

## Stack

React + TypeScript + Vite + Tailwind CSS v4, React Router for navigation. Dark, glassy, teal/indigo
visual style inspired by the old `QuantumPhysics` repo's "Quantum Lab" aesthetic.

## Running it

```bash
npm install
npm run dev     # local dev server
npm run build   # production build
```

## Structure

- `src/data/` — course and module content (`quantum-physics.ts`, `encryption.ts`, `ai.ts`),
  plus the course registry (`courses.ts`).
- `src/lib/` — `progress.ts` (localStorage progress tracking) and `certificate.ts` (canvas-based
  certificate rendering).
- `src/components/` — shared UI (cards, quiz runner, video embed, certificate modal, etc).
- `src/pages/` — route-level pages (home, course, module, certificates).
