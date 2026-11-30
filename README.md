# PhantomQ Research Hub

A structured learning platform for **Quantum Physics**, **Encryption**, and **AI** — built as a
separate, from-scratch project, with a UI styled after the owner's own portfolio/startup-studio
aesthetic. Lives on its own branch in the
[SamukeloMagagula/QuantumPhysics](https://github.com/SamukeloMagagula/QuantumPhysics) repo.

## What it is

- Three courses, each broken into bite-sized modules with real lesson content, interactive 2D
  simulations (BB84/QKD, superposition, entanglement, hashing), a reference YouTube video, and a
  quiz.
- Pass a module's quiz (≥70%) to unlock a downloadable certificate (rendered client-side as a
  PNG). Finish every module in a course to unlock a course-completion certificate too.
- A "Listen to this lesson" text-to-speech mode (real Microsoft Edge neural voices) with a voice
  picker.
- Progress and certificates are tracked entirely in `localStorage` — no accounts.

## Stack

React + TypeScript + Vite + Tailwind CSS v4, React Router for navigation, plus a small Node/Express
backend (`server/`) that proxies text-to-speech requests. Light, bold, editorial visual style —
off-white background, ultra-bold black display type, a single chartreuse accent color, pill-shaped
nav and buttons, giant ghost-text watermarks.

## Running it

```bash
npm install
npm run dev:all   # frontend + TTS backend together
npm run build     # production build
```

## Structure

- `src/data/` — course and module content (`quantum-physics.ts`, `encryption.ts`, `ai.ts`),
  plus the course registry (`courses.ts`).
- `src/lib/` — `progress.ts` (localStorage progress tracking), `certificate.ts` (canvas-based
  certificate rendering), `tts.ts` (text-to-speech client).
- `src/components/` — shared UI (cards, quiz runner, video embed, certificate modal, listen bar,
  etc.) and `src/components/simulations/` (the four interactive 2D simulations).
- `src/pages/` — route-level pages (home, course, module, certificates).
- `server/` — the Microsoft Edge TTS proxy backend.
