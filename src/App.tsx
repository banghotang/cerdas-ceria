import { useEffect, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  GraduationCap,
  Star,
  User,
} from 'lucide-react';
import { CURRICULUM_MODULES, GRADE_LABELS } from './data/curriculum';
import { APP_MEDIA } from './data/media';
import {
  createNewStudent,
  getOverallAccuracy,
  loadActiveStudentId,
  loadStudents,
  recordStudentSession,
  saveActiveStudentId,
  saveStudents,
} from './store/progressStore';
import { AvatarTheme, GradeLevel, ModuleId, StudentProfile, SubjectArea } from './types/learning';
import { stopSpeaking } from './utils/audio';
import { ModuleScaffold } from './components/modules/ModuleScaffold';
import { MathGrade1 } from './components/modules/MathGrade1';
import { MathGrade2 } from './components/modules/MathGrade2';
import { MathGrade3 } from './components/modules/MathGrade3';
import { ReadGrade1 } from './components/modules/ReadGrade1';
import { ReadGrade2 } from './components/modules/ReadGrade2';
import { ReadGrade3 } from './components/modules/ReadGrade3';
import { ProfileModal } from './components/ProfileModal';
import { ProgressDashboard } from './components/ProgressDashboard';

type AppView = 'home' | 'berhitung' | 'membaca' | 'progres' | 'module';

function HeroIllustration() {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return (
      <div className="flex h-full min-h-[280px] flex-col items-center justify-center rounded-2xl border border-slate-200 bg-gradient-to-br from-sky-50 to-emerald-50 p-8 text-center">
        <GraduationCap className="h-14 w-14 text-sky-600" aria-hidden="true" />
        <p className="mt-3 font-display text-xl font-bold text-slate-900">
          Belajar Berhitung &amp; Membaca SD Kelas 1–3
        </p>
      </div>
    );
  }

  return (
    <div className="h-full min-h-[260px] w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm lg:h-full">
      <img
        src={APP_MEDIA.heroClassroom}
        alt="Ilustrasi 3D siswa SD belajar membaca buku dan menyusun balok berhitung bersama"
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className="animate-sway-3d h-full min-h-[260px] w-full object-cover lg:h-full"
      />
    </div>
  );
}

export default function App() {
  const [students, setStudents] = useState<StudentProfile[]>(() => loadStudents());
  const [activeStudentId, setActiveStudentId] = useState<string>(() =>
    loadActiveStudentId(loadStudents())
  );
  const [view, setView] = useState<AppView>('home');
  const [gradeFilter, setGradeFilter] = useState<'all' | GradeLevel>('all');
  const [subjectFilter, setSubjectFilter] = useState<'all' | SubjectArea>('all');
  const [activeModuleId, setActiveModuleId] = useState<ModuleId>('math-1-count');
  const [moduleMode, setModuleMode] = useState<'explore' | 'practice'>('explore');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [profileOpen, setProfileOpen] = useState(false);

  const activeStudent = students.find((s) => s.id === activeStudentId) ?? students[0];

  useEffect(() => {
    saveStudents(students);
  }, [students]);

  useEffect(() => {
    if (activeStudent?.id) {
      saveActiveStudentId(activeStudent.id);
    }
  }, [activeStudent?.id]);

  const navigateTo = (nextView: AppView) => {
    stopSpeaking();
    setView(nextView);
    if (nextView === 'berhitung') {
      setSubjectFilter('berhitung');
    } else if (nextView === 'membaca') {
      setSubjectFilter('membaca');
    } else if (nextView === 'home') {
      setSubjectFilter('all');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openModule = (id: ModuleId, initialMode: 'explore' | 'practice' = 'explore') => {
    stopSpeaking();
    setActiveModuleId(id);
    setModuleMode(initialMode);
    setView('module');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCompleteSession = (moduleId: ModuleId, correct: number, total: number) => {
    setStudents((prev) =>
      prev.map((stu) =>
        stu.id === activeStudent.id ? recordStudentSession(stu, moduleId, correct, total) : stu
      )
    );
  };

  const handleAddStudent = (name: string, grade: GradeLevel, theme: AvatarTheme) => {
    const created = createNewStudent(name, grade, theme);
    setStudents((prev) => [...prev, created]);
    setActiveStudentId(created.id);
    setGradeFilter(grade);
    setProfileOpen(false);
  };

  const handleUpdateGrade = (id: string, grade: GradeLevel) => {
    setStudents((prev) => prev.map((s) => (s.id === id ? { ...s, grade } : s)));
  };

  const handleDeleteStudent = (id: string) => {
    setStudents((prev) => {
      const next = prev.filter((s) => s.id !== id);
      if (activeStudentId === id && next[0]) {
        setActiveStudentId(next[0].id);
      }
      return next;
    });
  };

  const handleImportStudents = (imported: StudentProfile[]) => {
    setStudents((prev) => {
      const map = new Map(prev.map((s) => [s.id, s]));
      for (const item of imported) {
        map.set(item.id, item);
      }
      return Array.from(map.values());
    });
    if (imported[0]) {
      setActiveStudentId(imported[0].id);
    }
  };

  const activeModuleMeta =
    CURRICULUM_MODULES.find((m) => m.id === activeModuleId) ?? CURRICULUM_MODULES[0];

  const completedCount = Object.values(activeStudent.moduleProgress).filter(
    (p) => p && p.attempts > 0
  ).length;
  const accuracy = getOverallAccuracy(activeStudent);

  const filteredModules = CURRICULUM_MODULES.filter((mod) => {
    const matchGrade = gradeFilter === 'all' || mod.grade === gradeFilter;
    const matchSubject =
      view === 'berhitung'
        ? mod.subject === 'berhitung'
        : view === 'membaca'
          ? mod.subject === 'membaca'
          : subjectFilter === 'all' || mod.subject === subjectFilter;
    return matchGrade && matchSubject;
  });

  const renderActiveModule = () => {
    switch (activeModuleId) {
      case 'math-1-count':
      case 'math-1-addsub':
        return (
          <MathGrade1
            key={activeModuleId}
            moduleId={activeModuleId}
            mode={moduleMode}
            soundEnabled={soundEnabled}
            onCompleteSession={handleCompleteSession}
            onBack={() => navigateTo('home')}
          />
        );
      case 'math-2-place':
      case 'math-2-mult':
        return (
          <MathGrade2
            key={activeModuleId}
            moduleId={activeModuleId}
            mode={moduleMode}
            soundEnabled={soundEnabled}
            onCompleteSession={handleCompleteSession}
            onBack={() => navigateTo('home')}
          />
        );
      case 'math-3-div':
      case 'math-3-fraction':
        return (
          <MathGrade3
            key={activeModuleId}
            moduleId={activeModuleId}
            mode={moduleMode}
            soundEnabled={soundEnabled}
            onCompleteSession={handleCompleteSession}
            onBack={() => navigateTo('home')}
          />
        );
      case 'read-1-letters':
      case 'read-1-syllables':
        return (
          <ReadGrade1
            key={activeModuleId}
            moduleId={activeModuleId}
            mode={moduleMode}
            soundEnabled={soundEnabled}
            onCompleteSession={handleCompleteSession}
            onBack={() => navigateTo('home')}
          />
        );
      case 'read-2-sentences':
      case 'read-2-digraphs':
        return (
          <ReadGrade2
            key={activeModuleId}
            moduleId={activeModuleId}
            mode={moduleMode}
            soundEnabled={soundEnabled}
            onCompleteSession={handleCompleteSession}
            onBack={() => navigateTo('home')}
          />
        );
      case 'read-3-stories':
      case 'read-3-vocab':
        return (
          <ReadGrade3
            key={activeModuleId}
            moduleId={activeModuleId}
            mode={moduleMode}
            soundEnabled={soundEnabled}
            onCompleteSession={handleCompleteSession}
            onBack={() => navigateTo('home')}
          />
        );
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-4 sm:px-6">
          {/* Zone 1: Single text element wordmark */}
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="font-display text-xl font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600"
          >
            Cerdas Ceria
          </button>

          {/* Zone 2: 4 clean single-line text nav links */}
          <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-6 text-sm font-medium">
            {(
              [
                { id: 'home', label: 'Beranda' },
                { id: 'berhitung', label: 'Berhitung' },
                { id: 'membaca', label: 'Membaca' },
                { id: 'progres', label: 'Progres' },
              ] as const
            ).map((navItem) => {
              const active = view === navItem.id;
              return (
                <button
                  key={navItem.id}
                  type="button"
                  onClick={() => navigateTo(navItem.id)}
                  className={`py-1 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                    active
                      ? 'font-semibold text-sky-700 underline decoration-sky-600 decoration-2 underline-offset-8'
                      : 'text-slate-600 hover:text-slate-900 hover:underline hover:decoration-slate-300 hover:underline-offset-8'
                  }`}
                >
                  {navItem.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setProfileOpen(true)}
              className="inline-flex min-h-[40px] max-w-[190px] items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0"
            >
              <User className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">Siswa: {activeStudent.name}</span>
            </button>
          </div>
        </div>

        {/* Mobile navigation row */}
        <nav
          aria-label="Navigasi seluler"
          className="flex items-center justify-around border-t border-slate-100 px-2 py-2 md:hidden"
        >
          {(
            [
              { id: 'home', label: 'Beranda' },
              { id: 'berhitung', label: 'Berhitung' },
              { id: 'membaca', label: 'Membaca' },
              { id: 'progres', label: 'Progres' },
            ] as const
          ).map((navItem) => (
            <button
              key={navItem.id}
              type="button"
              onClick={() => navigateTo(navItem.id)}
              className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 ${
                view === navItem.id ? 'bg-sky-50 text-sky-700' : 'text-slate-600'
              }`}
            >
              {navItem.label}
            </button>
          ))}
        </nav>
      </header>

      <main className="flex-1">
        {view === 'module' ? (
          <ModuleScaffold
            meta={activeModuleMeta}
            mode={moduleMode}
            onModeChange={(nextMode) => {
              stopSpeaking();
              setModuleMode(nextMode);
            }}
            soundEnabled={soundEnabled}
            onToggleSound={() => {
              if (soundEnabled) stopSpeaking();
              setSoundEnabled((s) => !s);
            }}
            onBack={() => navigateTo('home')}
          >
            {renderActiveModule()}
          </ModuleScaffold>
        ) : view === 'progres' ? (
          <ProgressDashboard
            student={activeStudent}
            allStudents={students}
            onOpenModule={openModule}
            onImportStudents={handleImportStudents}
          />
        ) : (
          <div className="mx-auto max-w-6xl space-y-10 px-4 py-8 sm:px-6 lg:py-10">
            {view === 'home' && (
              <>
                {/* 2-Column Hero Split with items-stretch */}
                <section className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
                  <div className="flex flex-col justify-center space-y-5 lg:col-span-6">
                    <p className="text-xs font-semibold tracking-wide text-sky-700">
                      Kurikulum SD Kelas 1, 2, dan 3 · Interaktif &amp; Bersuara
                    </p>
                    <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl text-balance leading-[1.15]">
                      Belajar Berhitung dan Membaca Jadi Menyenangkan
                    </h1>
                    <p className="max-w-xl text-base leading-relaxed text-slate-600">
                      Latih kemampuan angka, pecahan, suku kata, kalimat, hingga pemahaman cerita anak SD dengan alat peraga visual interaktif dan pencatatan progres perkembangan siswa.
                    </p>
                    <div className="flex flex-wrap items-center gap-4 pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          setGradeFilter(activeStudent.grade);
                          const el = document.getElementById('daftar-modul');
                          el?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-sky-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-sky-700 whitespace-nowrap shrink-0"
                      >
                        <span>Mulai Belajar Kelas {activeStudent.grade}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => navigateTo('progres')}
                        className="inline-flex min-h-[46px] items-center rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0"
                      >
                        Lihat Progres {activeStudent.name}
                      </button>
                    </div>
                  </div>

                  <div className="lg:col-span-6">
                    <HeroIllustration />
                  </div>
                </section>

                {/* 4-column summary KPI strip */}
                <section aria-label="Ringkasan progres siswa" className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                  <div className="rounded-2xl border border-slate-200 bg-white p-5">
                    <div className="text-xs font-medium text-slate-500">Siswa Aktif</div>
                    <div className="mt-1.5 font-display text-2xl font-bold text-slate-900 truncate">
                      {activeStudent.name}
                    </div>
                    <div className="mt-1 text-xs text-slate-500 tabular-nums">
                      Kelas {activeStudent.grade} SD
                    </div>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-white p-5">
                    <div className="text-xs font-medium text-slate-500">Bintang Terkumpul</div>
                    <div className="mt-1.5 flex items-center gap-1.5 font-display text-2xl font-bold text-slate-900 tabular-nums">
                      <Star className="h-5 w-5 fill-amber-400 text-amber-500" aria-hidden="true" />
                      <span>{activeStudent.totalStars} / 36</span>
                    </div>
                    <div className="mt-1 text-xs text-slate-500">Dari latihan soal</div>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-white p-5">
                    <div className="text-xs font-medium text-slate-500">Modul Selesai</div>
                    <div className="mt-1.5 font-display text-2xl font-bold text-slate-900 tabular-nums">
                      {completedCount} / {CURRICULUM_MODULES.length}
                    </div>
                    <div className="mt-1 text-xs text-slate-500">Berhitung &amp; Membaca</div>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-white p-5">
                    <div className="text-xs font-medium text-slate-500">Ketepatan Jawaban</div>
                    <div className="mt-1.5 font-display text-2xl font-bold text-slate-900 tabular-nums">
                      {accuracy}%
                    </div>
                    <div className="mt-1 text-xs text-slate-500 tabular-nums">
                      {activeStudent.history.length} sesi tercatat
                    </div>
                  </div>
                </section>
              </>
            )}

            {/* Catalog Section */}
            <section id="daftar-modul" className="space-y-6">
              <div className="flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900">
                    {view === 'berhitung'
                      ? 'Modul Belajar Berhitung (Kelas 1–3 SD)'
                      : view === 'membaca'
                        ? 'Modul Belajar Membaca (Kelas 1–3 SD)'
                        : 'Pilih Modul Belajar Interaktif'}
                  </h2>
                  <p className="mt-1 text-sm text-slate-600">
                    {gradeFilter === 'all'
                      ? 'Menampilkan materi terstruktur untuk Kelas 1, 2, dan 3 SD.'
                      : `${GRADE_LABELS[gradeFilter].label}: ${GRADE_LABELS[gradeFilter].subtitle}.`}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  {/* Grade segmented filter */}
                  <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1">
                    {(['all', 1, 2, 3] as const).map((g) => (
                      <button
                        key={g}
                        type="button"
                        onClick={() => setGradeFilter(g)}
                        className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                          gradeFilter === g
                            ? 'bg-white text-slate-900 shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {g === 'all' ? 'Semua Kelas' : `Kelas ${g}`}
                      </button>
                    ))}
                  </div>

                  {view === 'home' && (
                    <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1">
                      {(
                        [
                          { id: 'all', label: 'Semua' },
                          { id: 'berhitung', label: 'Berhitung' },
                          { id: 'membaca', label: 'Membaca' },
                        ] as const
                      ).map((sub) => (
                        <button
                          key={sub.id}
                          type="button"
                          onClick={() => setSubjectFilter(sub.id)}
                          className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                            subjectFilter === sub.id
                              ? 'bg-white text-slate-900 shadow-xs'
                              : 'text-slate-600 hover:text-slate-900'
                          }`}
                        >
                          {sub.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {filteredModules.map((mod) => {
                  const prog = activeStudent.moduleProgress[mod.id];
                  const isMath = mod.subject === 'berhitung';
                  const stars = prog?.starsEarned ?? 0;

                  return (
                    <article
                      key={mod.id}
                      className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 transition-colors hover:border-slate-300"
                    >
                      <div>
                        {/* Unboxed clean metadata line */}
                        <div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-500">
                          <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700">
                            {isMath ? (
                              <Calculator className="h-3.5 w-3.5 text-sky-600" aria-hidden="true" />
                            ) : (
                              <BookOpen className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                            )}
                            <span>{isMath ? 'Berhitung' : 'Membaca'}</span>
                            <span aria-hidden="true">·</span>
                            <span>Kelas {mod.grade}</span>
                          </span>
                          <span className="tabular-nums">{mod.estimatedMinutes} menit</span>
                        </div>

                        <h3 className="mt-3 font-display text-xl font-bold text-slate-900">
                          {mod.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                          {mod.description}
                        </p>
                      </div>

                      <div className="mt-6 space-y-4 border-t border-slate-100 pt-4">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-medium text-slate-500">
                            {prog ? (
                              <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                                <span className="tabular-nums">Terbaik: {prog.bestScorePct}%</span>
                              </span>
                            ) : (
                              'Belum dikerjakan'
                            )}
                          </span>
                          <span className="inline-flex items-center gap-1 font-semibold text-amber-600 tabular-nums">
                            <Star
                              className={`h-3.5 w-3.5 ${
                                stars > 0 ? 'fill-amber-400 text-amber-500' : 'text-slate-300'
                              }`}
                              aria-hidden="true"
                            />
                            <span>{stars} / 3</span>
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-2.5">
                          <button
                            type="button"
                            onClick={() => openModule(mod.id, 'explore')}
                            className="min-h-[42px] rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap"
                          >
                            Eksplorasi
                          </button>
                          <button
                            type="button"
                            onClick={() => openModule(mod.id, 'practice')}
                            className={`min-h-[42px] rounded-xl px-3 py-2 text-xs font-semibold text-white transition-colors whitespace-nowrap ${
                              isMath
                                ? 'bg-sky-600 hover:bg-sky-700'
                                : 'bg-emerald-600 hover:bg-emerald-700'
                            }`}
                          >
                            Latihan Soal
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          </div>
        )}
      </main>

      <footer className="border-t border-slate-200 bg-white py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-xs text-slate-500 sm:flex-row sm:px-6">
          <span>Cerdas Ceria · Modul Belajar Berhitung &amp; Membaca SD Kelas 1–3</span>
          <span>Data progres tersimpan lokal di perangkat Anda</span>
        </div>
      </footer>

      <ProfileModal
        open={profileOpen}
        students={students}
        activeStudentId={activeStudent.id}
        onSelectStudent={(id) => {
          setActiveStudentId(id);
          const found = students.find((s) => s.id === id);
          if (found) setGradeFilter(found.grade);
        }}
        onAddStudent={handleAddStudent}
        onUpdateGrade={handleUpdateGrade}
        onDeleteStudent={handleDeleteStudent}
        onClose={() => setProfileOpen(false)}
      />
    </div>
  );
}
