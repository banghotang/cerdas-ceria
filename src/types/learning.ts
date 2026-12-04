export type GradeLevel = 1 | 2 | 3;

export type SubjectArea = 'berhitung' | 'membaca';

export type ModuleId =
  | 'math-1-count'
  | 'math-1-addsub'
  | 'math-2-place'
  | 'math-2-mult'
  | 'math-3-div'
  | 'math-3-fraction'
  | 'read-1-letters'
  | 'read-1-syllables'
  | 'read-2-sentences'
  | 'read-2-digraphs'
  | 'read-3-stories'
  | 'read-3-vocab';

export interface ModuleMeta {
  id: ModuleId;
  title: string;
  grade: GradeLevel;
  subject: SubjectArea;
  description: string;
  targetSkill: string;
  estimatedMinutes: number;
}

export interface SessionRecord {
  id: string;
  moduleId: ModuleId;
  moduleTitle: string;
  grade: GradeLevel;
  subject: SubjectArea;
  correctCount: number;
  totalCount: number;
  starsEarned: number;
  completedAt: string;
}

export interface ModuleProgress {
  attempts: number;
  bestScorePct: number;
  starsEarned: number;
  totalCorrect: number;
  totalQuestions: number;
  lastPlayedAt: string;
}

export type AvatarTheme = 'sky' | 'emerald' | 'amber' | 'rose';

export interface StudentProfile {
  id: string;
  name: string;
  grade: GradeLevel;
  avatarTheme: AvatarTheme;
  createdAt: string;
  totalStars: number;
  activeDays: string[];
  moduleProgress: Partial<Record<ModuleId, ModuleProgress>>;
  history: SessionRecord[];
}
