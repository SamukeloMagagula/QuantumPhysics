export type SimulationId =
  | 'superposition'
  | 'entanglement'
  | 'bb84'
  | 'hashing'
  | 'bloch-sphere'
  | 'polarization'
  | 'neural-net';

export type ContentBlock =
  | { type: 'heading'; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'callout'; variant: 'tip' | 'warning' | 'fact'; text: string }
  | { type: 'code'; lang: string; code: string }
  | { type: 'simulation'; id: SimulationId };

export type Question = {
  id: string;
  prompt: string;
  choices: string[];
  correctIndex: number;
  explanation?: string;
};

export type ModuleVideo = {
  youtubeId: string;
  title: string;
};

export type Module = {
  id: string;
  title: string;
  summary: string;
  estMinutes: number;
  video?: ModuleVideo;
  content: ContentBlock[];
  quiz: Question[];
};

export type Accent = 'teal' | 'indigo';

export type Course = {
  id: string;
  title: string;
  tagline: string;
  icon: string;
  accent: Accent;
  moduleIds: string[];
};

export type ModuleProgress = {
  bestScore: number;
  passed: boolean;
  passedAt?: string;
  certIssued: boolean;
};

export type ProgressState = {
  learnerName?: string;
  modules: Record<string, ModuleProgress>;
  courseCerts: Record<string, boolean>;
};
