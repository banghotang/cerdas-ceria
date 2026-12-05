import {
  AvatarTheme,
  GradeLevel,
  ModuleId,
  SessionRecord,
  StudentProfile,
  SubjectArea,
} from '../types/learning';
import { CURRICULUM_MODULES } from '../data/curriculum';

const STORAGE_KEY = 'cerdas_ceria_students_v1';
const ACTIVE_KEY = 'cerdas_ceria_active_student_v1';

function todayDateKey(): string {
  return new Date().toISOString().slice(0, 10);
}

export function createNewStudent(
  name: string,
  grade: GradeLevel,
  avatarTheme: AvatarTheme = 'sky'
): StudentProfile {
  return {
    id: `stu_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    name: name.trim() || 'Siswa Baru',
    grade,
    avatarTheme,
    createdAt: new Date().toISOString(),
    totalStars: 0,
    activeDays: [todayDateKey()],
    moduleProgress: {},
    history: [],
  };
}

export function loadStudents(): StudentProfile[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        const valid = parsed.filter(
          (item): item is StudentProfile =>
            Boolean(item) &&
            typeof item.id === 'string' &&
            typeof item.name === 'string' &&
            (item.grade === 1 || item.grade === 2 || item.grade === 3) &&
            typeof item.moduleProgress === 'object' &&
            Array.isArray(item.history) &&
            Array.isArray(item.activeDays)
        );
        if (valid.length > 0) {
          return valid;
        }
      }
    }
  } catch {
    // fallback to default starter student
  }
  const starter = createNewStudent('Budi', 1, 'sky');
  saveStudents([starter]);
  return [starter];
}

export function saveStudents(students: StudentProfile[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
  } catch {
    // ignore storage quota errors
  }
}

export function loadActiveStudentId(students: StudentProfile[]): string {
  try {
    const saved = localStorage.getItem(ACTIVE_KEY);
    if (saved && students.some((s) => s.id === saved)) {
      return saved;
    }
  } catch {
    // ignore
  }
  return students[0]?.id ?? '';
}

export function saveActiveStudentId(id: string): void {
  try {
    localStorage.setItem(ACTIVE_KEY, id);
  } catch {
    // ignore
  }
}

export function calculateStars(correctCount: number, totalCount: number): number {
  if (totalCount <= 0) return 0;
  const ratio = correctCount / totalCount;
  if (ratio >= 0.85) return 3;
  if (ratio >= 0.55) return 2;
  if (correctCount > 0) return 1;
  return 0;
}

export function recordStudentSession(
  student: StudentProfile,
  moduleId: ModuleId,
  correctCount: number,
  totalCount: number
): StudentProfile {
  const meta = CURRICULUM_MODULES.find((m) => m.id === moduleId);
  if (!meta) return student;

  const scorePct = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;
  const starsEarned = calculateStars(correctCount, totalCount);
  const nowIso = new Date().toISOString();
  const today = todayDateKey();

  const existing = student.moduleProgress[moduleId];
  const prevBestStars = existing?.starsEarned ?? 0;
  const additionalStars = Math.max(0, starsEarned - prevBestStars);

  const nextModuleProgress = {
    ...student.moduleProgress,
    [moduleId]: {
      attempts: (existing?.attempts ?? 0) + 1,
      bestScorePct: Math.max(existing?.bestScorePct ?? 0, scorePct),
      starsEarned: Math.max(prevBestStars, starsEarned),
      totalCorrect: (existing?.totalCorrect ?? 0) + correctCount,
      totalQuestions: (existing?.totalQuestions ?? 0) + totalCount,
      lastPlayedAt: nowIso,
    },
  };

  const session: SessionRecord = {
    id: `ses_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    moduleId,
    moduleTitle: meta.title,
    grade: meta.grade,
    subject: meta.subject,
    correctCount,
    totalCount,
    starsEarned,
    completedAt: nowIso,
  };

  const activeDays = student.activeDays.includes(today)
    ? student.activeDays
    : [...student.activeDays, today];

  return {
    ...student,
    totalStars: student.totalStars + additionalStars,
    activeDays,
    moduleProgress: nextModuleProgress,
    history: [session, ...student.history].slice(0, 60),
  };
}

export function getSubjectMastery(
  student: StudentProfile,
  subject: SubjectArea,
  grade?: GradeLevel
): { completed: number; total: number; avgScorePct: number; stars: number; maxStars: number } {
  const modules = CURRICULUM_MODULES.filter(
    (m) => m.subject === subject && (grade ? m.grade === grade : true)
  );
  let completed = 0;
  let scoreSum = 0;
  let stars = 0;

  for (const mod of modules) {
    const prog = student.moduleProgress[mod.id];
    if (prog && prog.attempts > 0) {
      completed += 1;
      scoreSum += prog.bestScorePct;
      stars += prog.starsEarned;
    }
  }

  return {
    completed,
    total: modules.length,
    avgScorePct: completed > 0 ? Math.round(scoreSum / completed) : 0,
    stars,
    maxStars: modules.length * 3,
  };
}

export function getOverallAccuracy(student: StudentProfile): number {
  let correct = 0;
  let total = 0;
  for (const prog of Object.values(student.moduleProgress)) {
    if (prog) {
      correct += prog.totalCorrect;
      total += prog.totalQuestions;
    }
  }
  return total > 0 ? Math.round((correct / total) * 100) : 0;
}

export function parseImportedStudents(jsonText: string): StudentProfile[] | null {
  try {
    const data = JSON.parse(jsonText);
    const list = Array.isArray(data) ? data : [data];
    const valid = list.filter(
      (item): item is StudentProfile =>
        item &&
        typeof item.id === 'string' &&
        typeof item.name === 'string' &&
        (item.grade === 1 || item.grade === 2 || item.grade === 3) &&
        typeof item.moduleProgress === 'object'
    );
    return valid.length > 0 ? valid : null;
  } catch {
    return null;
  }
}
