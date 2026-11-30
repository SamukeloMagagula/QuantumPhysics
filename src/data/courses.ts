import type { Course, Module } from '../types';
import { quantumPhysicsModules } from './quantum-physics';
import { encryptionModules } from './encryption';
import { aiModules } from './ai';

export const courses: Course[] = [
  {
    id: 'quantum-physics',
    title: 'Quantum Physics',
    tagline: 'Superposition, entanglement, and the rules reality follows at the smallest scales.',
    icon: '⚛', // atom symbol
    accent: 'teal',
    moduleIds: quantumPhysicsModules.map((m) => m.id),
  },
  {
    id: 'encryption',
    title: 'Encryption',
    tagline: 'From classical ciphers to quantum key distribution and the post-quantum future.',
    icon: '🔐',
    accent: 'indigo',
    moduleIds: encryptionModules.map((m) => m.id),
  },
  {
    id: 'ai',
    title: 'Artificial Intelligence',
    tagline: 'Neural networks, large language models, and where AI meets quantum computing.',
    icon: '✨',
    accent: 'teal',
    moduleIds: aiModules.map((m) => m.id),
  },
];

const allModules: Module[] = [...quantumPhysicsModules, ...encryptionModules, ...aiModules];
const moduleById = new Map(allModules.map((m) => [m.id, m]));

export function getCourse(courseId: string): Course | undefined {
  return courses.find((c) => c.id === courseId);
}

export function getModule(moduleId: string): Module | undefined {
  return moduleById.get(moduleId);
}

export function getCourseModules(courseId: string): Module[] {
  const course = getCourse(courseId);
  if (!course) return [];
  return course.moduleIds.map((id) => moduleById.get(id)!).filter(Boolean);
}

export function findCourseForModule(moduleId: string): Course | undefined {
  return courses.find((c) => c.moduleIds.includes(moduleId));
}
