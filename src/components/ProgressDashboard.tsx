import React, { useRef, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calculator,
  Download,
  Printer,
  Star,
  Upload,
} from 'lucide-react';
import { CURRICULUM_MODULES } from '../data/curriculum';
import {
  getOverallAccuracy,
  getSubjectMastery,
  parseImportedStudents,
} from '../store/progressStore';
import { GradeLevel, ModuleId, StudentProfile } from '../types/learning';

interface ProgressDashboardProps {
  student: StudentProfile;
  allStudents: StudentProfile[];
  onOpenModule: (id: ModuleId, initialMode?: 'explore' | 'practice') => void;
  onImportStudents: (imported: StudentProfile[]) => void;
}

export function ProgressDashboard({
  student,
  allStudents,
  onOpenModule,
  onImportStudents,
}: ProgressDashboardProps) {
  const [gradeFilter, setGradeFilter] = useState<'all' | GradeLevel>('all');
  const [importStatus, setImportStatus] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const mathMastery = getSubjectMastery(student, 'berhitung');
  const readMastery = getSubjectMastery(student, 'membaca');
  const overallAccuracy = getOverallAccuracy(student);
  const completedModulesCount = Object.values(student.moduleProgress).filter(
    (p) => p && p.attempts > 0
  ).length;

  // Recommend next module in student's grade with fewest attempts or lowest score
  const recommendedModule =
    CURRICULUM_MODULES.filter((m) => m.grade === student.grade).sort((a, b) => {
      const pa = student.moduleProgress[a.id];
      const pb = student.moduleProgress[b.id];
      const scoreA = pa ? pa.bestScorePct : -1;
      const scoreB = pb ? pb.bestScorePct : -1;
      return scoreA - scoreB;
    })[0] ?? CURRICULUM_MODULES[0];

  const visibleModules =
    gradeFilter === 'all'
      ? CURRICULUM_MODULES
      : CURRICULUM_MODULES.filter((m) => m.grade === gradeFilter);

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(allStudents, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `progres-cerdas-ceria-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const parsed = parseImportedStudents(String(reader.result ?? ''));
      if (parsed) {
        onImportStudents(parsed);
        setImportStatus(`Berhasil mengimpor ${parsed.length} profil siswa.`);
      } else {
        setImportStatus('Format berkas JSON tidak valid. Pastikan berkas berasal dari Cerdas Ceria.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <section className="mx-auto max-w-6xl space-y-8 px-4 py-8 sm:px-6">
      <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold text-slate-500">
            Laporan Perkembangan Belajar · Kelas {student.grade} SD
          </p>
          <h1 className="mt-1 font-display text-3xl font-bold tracking-tight text-slate-900">
            Progres Siswa: {student.name}
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Pantau penguasaan berhitung dan membaca serta riwayat latihan yang telah diselesaikan.
          </p>
        </div>

        <div className="no-print flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            <span>Cetak Rapor</span>
          </button>
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Ekspor Data</span>
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            <Upload className="h-4 w-4" aria-hidden="true" />
            <span>Impor Data</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            onChange={handleImportFile}
            className="hidden"
          />
        </div>
      </div>

      {importStatus && (
        <div className="rounded-xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm font-medium text-sky-900">
          {importStatus}
        </div>
      )}

      {/* 4-column summary strip */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <div className="print-area rounded-2xl border border-slate-200 bg-white p-5">
          <div className="text-xs font-medium text-slate-500">Total Bintang</div>
          <div className="mt-2 flex items-center gap-2 font-display text-3xl font-extrabold text-slate-900 tabular-nums">
            <Star className="h-6 w-6 fill-amber-400 text-amber-500" aria-hidden="true" />
            <span>{student.totalStars}</span>
          </div>
          <div className="mt-1 text-xs text-slate-500 tabular-nums">Maksimal 36 bintang</div>
        </div>

        <div className="print-area rounded-2xl border border-slate-200 bg-white p-5">
          <div className="text-xs font-medium text-slate-500">Modul Dikuasai</div>
          <div className="mt-2 font-display text-3xl font-extrabold text-slate-900 tabular-nums">
            {completedModulesCount} / {CURRICULUM_MODULES.length}
          </div>
          <div className="mt-1 text-xs text-slate-500">Berhitung &amp; Membaca</div>
        </div>

        <div className="print-area rounded-2xl border border-slate-200 bg-white p-5">
          <div className="text-xs font-medium text-slate-500">Rata-rata Ketepatan</div>
          <div className="mt-2 font-display text-3xl font-extrabold text-slate-900 tabular-nums">
            {overallAccuracy}%
          </div>
          <div className="mt-1 text-xs text-slate-500 tabular-nums">
            Dari {student.history.length} sesi latihan
          </div>
        </div>

        <div className="print-area rounded-2xl border border-slate-200 bg-white p-5">
          <div className="text-xs font-medium text-slate-500">Hari Aktif Belajar</div>
          <div className="mt-2 font-display text-3xl font-extrabold text-slate-900 tabular-nums">
            {student.activeDays.length}
          </div>
          <div className="mt-1 text-xs text-slate-500">Konsistensi belajar</div>
        </div>
      </div>

      {/* Subject comparison + adaptive recommendation */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="print-area space-y-5 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7">
          <h2 className="font-display text-lg font-bold text-slate-900">
            Penguasaan per Bidang Belajar
          </h2>

          <div className="space-y-4">
            <div>
              <div className="mb-1.5 flex items-center justify-between text-sm">
                <span className="inline-flex items-center gap-2 font-semibold text-slate-800">
                  <Calculator className="h-4 w-4 text-sky-600" aria-hidden="true" />
                  <span>Berhitung (Matematika)</span>
                </span>
                <span className="font-mono text-xs font-semibold text-slate-600 tabular-nums">
                  {mathMastery.completed}/{mathMastery.total} modul · {mathMastery.avgScorePct}%
                </span>
              </div>
              <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-sky-600 transition-all"
                  style={{ width: `${mathMastery.avgScorePct}%` }}
                />
              </div>
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between text-sm">
                <span className="inline-flex items-center gap-2 font-semibold text-slate-800">
                  <BookOpen className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                  <span>Membaca (Literasi Bahasa)</span>
                </span>
                <span className="font-mono text-xs font-semibold text-slate-600 tabular-nums">
                  {readMastery.completed}/{readMastery.total} modul · {readMastery.avgScorePct}%
                </span>
              </div>
              <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-emerald-600 transition-all"
                  style={{ width: `${readMastery.avgScorePct}%` }}
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 border-t border-slate-200 pt-4">
            {([1, 2, 3] as GradeLevel[]).map((g) => {
              const mMath = getSubjectMastery(student, 'berhitung', g);
              const mRead = getSubjectMastery(student, 'membaca', g);
              const stars = mMath.stars + mRead.stars;
              const maxStars = mMath.maxStars + mRead.maxStars;
              return (
                <div key={g} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                  <div className="text-xs font-semibold text-slate-600">Kelas {g} SD</div>
                  <div className="mt-1 font-display text-lg font-bold text-slate-900 tabular-nums">
                    {stars} / {maxStars} ★
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="no-print flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5">
          <div>
            <div className="text-xs font-semibold text-slate-500">
              Rekomendasi Belajar Berikutnya
            </div>
            <h2 className="mt-1 font-display text-xl font-bold text-slate-900">
              {recommendedModule.title}
            </h2>
            <p className="mt-1 text-xs font-medium text-slate-500">
              {recommendedModule.subject === 'berhitung' ? 'Berhitung' : 'Membaca'} · Kelas{' '}
              {recommendedModule.grade} SD · {recommendedModule.targetSkill}
            </p>
            <p className="mt-3 text-sm text-slate-600">{recommendedModule.description}</p>
          </div>

          <button
            type="button"
            onClick={() => onOpenModule(recommendedModule.id, 'practice')}
            className="mt-6 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-700"
          >
            <span>Mulai Latihan Modul Ini</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Module Mastery Table */}
      <div className="print-area rounded-2xl border border-slate-200 bg-white p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-lg font-bold text-slate-900">
            Rincian Penguasaan Semua Modul
          </h2>
          <div className="no-print inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1">
            {(['all', 1, 2, 3] as const).map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGradeFilter(g)}
                className={`min-h-[34px] rounded-lg px-3 py-1 text-xs font-semibold ${
                  gradeFilter === g ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                }`}
              >
                {g === 'all' ? 'Semua Kelas' : `Kelas ${g}`}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-semibold text-slate-500">
                <th className="py-3 pr-4">Modul Pembelajaran</th>
                <th className="py-3 px-4">Kelas &amp; Bidang</th>
                <th className="py-3 px-4 text-right">Latihan</th>
                <th className="py-3 px-4 text-right">Nilai Terbaik</th>
                <th className="py-3 px-4 text-right">Bintang</th>
                <th className="no-print py-3 pl-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {visibleModules.map((mod) => {
                const prog = student.moduleProgress[mod.id];
                return (
                  <tr key={mod.id} className="hover:bg-slate-50/70">
                    <td className="py-3.5 pr-4 font-semibold text-slate-900">{mod.title}</td>
                    <td className="py-3.5 px-4 text-xs text-slate-600">
                      Kelas {mod.grade} · {mod.subject === 'berhitung' ? 'Berhitung' : 'Membaca'}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono text-xs text-slate-700 tabular-nums">
                      {prog ? `${prog.attempts}×` : '0×'}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono text-xs font-semibold text-slate-900 tabular-nums">
                      {prog ? `${prog.bestScorePct}%` : '—'}
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono text-xs font-semibold text-amber-600 tabular-nums">
                      {prog ? `${prog.starsEarned} / 3 ★` : '0 / 3 ★'}
                    </td>
                    <td className="no-print py-3.5 pl-4 text-right">
                      <button
                        type="button"
                        onClick={() => onOpenModule(mod.id, 'explore')}
                        className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 whitespace-nowrap"
                      >
                        Buka
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Session History */}
      <div className="print-area rounded-2xl border border-slate-200 bg-white p-6">
        <h2 className="font-display text-lg font-bold text-slate-900">
          Riwayat Aktivitas Latihan Terbaru
        </h2>

        {student.history.length === 0 ? (
          <div className="mt-4 rounded-xl border border-dashed border-slate-200 bg-slate-50 p-8 text-center">
            <p className="text-sm font-medium text-slate-700">
              Belum ada riwayat latihan soal yang tercatat untuk {student.name}.
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Buka salah satu modul Berhitung atau Membaca lalu selesaikan mode Latihan Soal untuk mencatat perkembangan.
            </p>
          </div>
        ) : (
          <div className="mt-4 divide-y divide-slate-100">
            {student.history.slice(0, 12).map((item) => {
              const dateLabel = new Date(item.completedAt).toLocaleString('id-ID', {
                day: 'numeric',
                month: 'short',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              });
              const pct = Math.round((item.correctCount / item.totalCount) * 100);
              return (
                <div
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm"
                >
                  <div>
                    <div className="font-semibold text-slate-900">{item.moduleTitle}</div>
                    <div className="text-xs text-slate-500">
                      Kelas {item.grade} · {item.subject === 'berhitung' ? 'Berhitung' : 'Membaca'} ·{' '}
                      {dateLabel}
                    </div>
                  </div>
                  <div className="flex items-center gap-4 font-mono text-xs tabular-nums">
                    <span className="font-semibold text-slate-800">
                      {item.correctCount}/{item.totalCount} ({pct}%)
                    </span>
                    <span className="font-semibold text-amber-600">{item.starsEarned} ★</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
