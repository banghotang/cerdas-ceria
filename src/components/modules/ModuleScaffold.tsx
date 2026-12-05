import React from 'react';
import { ArrowLeft, Award, BookOpen, Calculator, RotateCcw, Star, Volume2, VolumeX } from 'lucide-react';
import { ModuleMeta } from '../../types/learning';
import { speakIndonesian } from '../../utils/audio';

interface ModuleScaffoldProps {
  meta: ModuleMeta;
  mode: 'explore' | 'practice';
  onModeChange: (mode: 'explore' | 'practice') => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onBack: () => void;
  children: React.ReactNode;
}

export function ModuleScaffold({
  meta,
  mode,
  onModeChange,
  soundEnabled,
  onToggleSound,
  onBack,
  children,
}: ModuleScaffoldProps) {
  const isMath = meta.subject === 'berhitung';

  return (
    <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:py-8">
      <div className="mb-6 flex flex-col gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Kembali</span>
            </button>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 font-semibold text-slate-700">
              {isMath ? (
                <Calculator className="h-3.5 w-3.5 text-sky-600" aria-hidden="true" />
              ) : (
                <BookOpen className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
              )}
              <span>{isMath ? 'Berhitung' : 'Membaca'}</span>
            </span>
            <span aria-hidden="true">·</span>
            <span>Kelas {meta.grade} SD</span>
            <span aria-hidden="true">·</span>
            <span>{meta.targetSkill}</span>
          </div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl text-balance">
            {meta.title}
          </h1>
          <p className="max-w-2xl text-sm text-slate-600">{meta.description}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <div
            role="tablist"
            aria-label="Mode belajar"
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-100 p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'explore'}
              onClick={() => onModeChange('explore')}
              className={`min-h-[40px] rounded-lg px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                mode === 'explore'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Eksplorasi
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'practice'}
              onClick={() => onModeChange('practice')}
              className={`min-h-[40px] rounded-lg px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                mode === 'practice'
                  ? isMath
                    ? 'bg-sky-600 text-white shadow-xs'
                    : 'bg-emerald-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Latihan Soal
            </button>
          </div>

          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Matikan suara' : 'Nyalakan suara'}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 whitespace-nowrap shrink-0"
          >
            {soundEnabled ? (
              <Volume2 className="h-4 w-4 text-sky-600" aria-hidden="true" />
            ) : (
              <VolumeX className="h-4 w-4 text-slate-400" aria-hidden="true" />
            )}
            <span>{soundEnabled ? 'Suara Aktif' : 'Suara Mati'}</span>
          </button>
        </div>
      </div>

      {children}
    </section>
  );
}

interface PracticeSummaryCardProps {
  correctCount: number;
  totalCount: number;
  starsEarned: number;
  accent: 'sky' | 'emerald';
  onRetry: () => void;
  onBack: () => void;
}

export function PracticeSummaryCard({
  correctCount,
  totalCount,
  starsEarned,
  accent,
  onRetry,
  onBack,
}: PracticeSummaryCardProps) {
  const pct = totalCount > 0 ? Math.round((correctCount / totalCount) * 100) : 0;
  const praiseText =
    starsEarned === 3
      ? 'Luar Biasa! Penguasaan Sangat Baik'
      : starsEarned === 2
        ? 'Bagus Sekali! Terus Pertahankan'
        : 'Sudah Berusaha! Ayo Coba Lagi';

  return (
    <div className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-xs">
      <div
        className={`mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl ${
          accent === 'sky' ? 'bg-sky-50 text-sky-600' : 'bg-emerald-50 text-emerald-600'
        }`}
      >
        <Award className="h-8 w-8" aria-hidden="true" />
      </div>

      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
        Hasil Latihan Disimpan ke Progres Siswa
      </p>
      <h2 className="mt-2 font-display text-2xl font-bold text-slate-900">{praiseText}</h2>

      <div className="my-6 flex items-center justify-center gap-3" aria-label={`Meraih ${starsEarned} dari 3 bintang`}>
        {[1, 2, 3].map((idx) => (
          <Star
            key={idx}
            className={`h-10 w-10 transition-transform ${
              idx <= starsEarned
                ? 'fill-amber-400 text-amber-500 scale-105'
                : 'fill-slate-100 text-slate-300'
            }`}
            aria-hidden="true"
          />
        ))}
      </div>

      <div className="mb-6 grid grid-cols-2 gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
        <div>
          <div className="text-xs text-slate-500">Jawaban Benar</div>
          <div className="mt-1 font-display text-2xl font-bold text-slate-900 tabular-nums">
            {correctCount} / {totalCount}
          </div>
        </div>
        <div>
          <div className="text-xs text-slate-500">Nilai Ketepatan</div>
          <div className="mt-1 font-display text-2xl font-bold text-slate-900 tabular-nums">
            {pct}%
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-center gap-3 sm:flex-row">
        <button
          type="button"
          onClick={onRetry}
          className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 ${
            accent === 'sky'
              ? 'bg-sky-600 hover:bg-sky-700 focus-visible:outline-sky-600'
              : 'bg-emerald-600 hover:bg-emerald-700 focus-visible:outline-emerald-600'
          }`}
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>Latihan Ulang</span>
        </button>
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
        >
          Pilih Modul Lain
        </button>
      </div>
    </div>
  );
}

interface SpeakQuestionButtonProps {
  text: string;
  soundEnabled: boolean;
  accent?: 'sky' | 'emerald';
  label?: string;
  className?: string;
}

export function SpeakQuestionButton({
  text,
  soundEnabled,
  accent = 'sky',
  label = 'Bacakan Soal',
  className = '',
}: SpeakQuestionButtonProps) {
  return (
    <button
      type="button"
      disabled={!soundEnabled}
      onClick={() => speakIndonesian(text, soundEnabled)}
      className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 ${
        !soundEnabled
          ? 'cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400'
          : accent === 'emerald'
            ? 'border-emerald-200 bg-emerald-50 text-emerald-900 hover:bg-emerald-100 focus-visible:outline-emerald-600'
            : 'border-sky-200 bg-sky-50 text-sky-900 hover:bg-sky-100 focus-visible:outline-sky-600'
      } ${className}`}
    >
      {soundEnabled ? (
        <Volume2
          className={`h-4 w-4 shrink-0 ${accent === 'emerald' ? 'text-emerald-700' : 'text-sky-700'}`}
          aria-hidden="true"
        />
      ) : (
        <VolumeX className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
      )}
      <span>{soundEnabled ? label : `${label} (Suara Mati)`}</span>
    </button>
  );
}
