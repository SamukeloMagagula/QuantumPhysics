import type { ModuleProgress, ProgressState } from '../types';

const STORAGE_KEY = 'qp_progress_v1';
export const PASS_THRESHOLD = 0.7;

function readState(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { modules: {}, courseCerts: {} };
    const parsed = JSON.parse(raw) as Partial<ProgressState>;
    return {
      learnerName: parsed.learnerName,
      modules: parsed.modules ?? {},
      courseCerts: parsed.courseCerts ?? {},
    };
  } catch {
    return { modules: {}, courseCerts: {} };
  }
}

function writeState(state: ProgressState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function getProgress(): ProgressState {
  return readState();
}

export function getLearnerName(): string | undefined {
  return readState().learnerName;
}

export function setLearnerName(name: string): ProgressState {
  const state = readState();
  state.learnerName = name;
  writeState(state);
  return state;
}

export function getModuleProgress(moduleId: string): ModuleProgress | undefined {
  return readState().modules[moduleId];
}

export function recordQuizAttempt(moduleId: string, scoreRatio: number): ProgressState {
  const state = readState();
  const existing = state.modules[moduleId];
  const passed = scoreRatio >= PASS_THRESHOLD;
  const bestScore = Math.max(existing?.bestScore ?? 0, scoreRatio);
  const nowPassed = existing?.passed || passed;
  state.modules[moduleId] = {
    bestScore,
    passed: nowPassed,
    passedAt: nowPassed ? existing?.passedAt ?? new Date().toISOString() : undefined,
    certIssued: existing?.certIssued ?? false,
  };
  writeState(state);
  return state;
}

export function markCertIssued(moduleId: string): void {
  const state = readState();
  const mod = state.modules[moduleId];
  if (mod) {
    mod.certIssued = true;
    writeState(state);
  }
}

export function isModulePassed(moduleId: string): boolean {
  return readState().modules[moduleId]?.passed ?? false;
}

export function areAllModulesPassed(moduleIds: string[]): boolean {
  const state = readState();
  return moduleIds.length > 0 && moduleIds.every((id) => state.modules[id]?.passed);
}

export function markCourseCertIssued(courseId: string): void {
  const state = readState();
  state.courseCerts[courseId] = true;
  writeState(state);
}

export function isCourseCertIssued(courseId: string): boolean {
  return readState().courseCerts[courseId] ?? false;
}
