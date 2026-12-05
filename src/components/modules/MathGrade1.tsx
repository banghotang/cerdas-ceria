import { useMemo, useState } from 'react';
import { CheckCircle2, Minus, Plus, RotateCcw, Volume2, XCircle } from 'lucide-react';
import { ModuleId } from '../../types/learning';
import { calculateStars } from '../../store/progressStore';
import { playFeedbackTone, speakIndonesian } from '../../utils/audio';
import { PracticeSummaryCard, SpeakQuestionButton } from './ModuleScaffold';

const NUMBER_WORDS: Record<number, string> = {
  0: 'nol',
  1: 'satu',
  2: 'dua',
  3: 'tiga',
  4: 'empat',
  5: 'lima',
  6: 'enam',
  7: 'tujuh',
  8: 'delapan',
  9: 'sembilan',
  10: 'sepuluh',
  11: 'sebelas',
  12: 'dua belas',
  13: 'tiga belas',
  14: 'empat belas',
  15: 'lima belas',
  16: 'enam belas',
  17: 'tujuh belas',
  18: 'delapan belas',
  19: 'sembilan belas',
  20: 'dua puluh',
};

interface Grade1MathProps {
  moduleId: 'math-1-count' | 'math-1-addsub';
  mode: 'explore' | 'practice';
  soundEnabled: boolean;
  onCompleteSession: (moduleId: ModuleId, correct: number, total: number) => void;
  onBack: () => void;
}

type ObjectTheme = 'apel' | 'kubus' | 'bintang';

function VisualToken({ theme, active }: { theme: ObjectTheme; active: boolean }) {
  if (theme === 'apel') {
    return (
      <svg viewBox="0 0 44 44" className="animate-bob-3d h-10 w-10 drop-shadow-sm" aria-hidden="true">
        <defs>
          <radialGradient id={`apelGrad-${active ? 'on' : 'off'}`} cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor={active ? '#fca5a5' : '#fee2e2'} />
            <stop offset="55%" stopColor={active ? '#ef4444' : '#fca5a5'} />
            <stop offset="100%" stopColor={active ? '#991b1b' : '#ef4444'} />
          </radialGradient>
        </defs>
        <path d="M22 10 C24 4, 28 4, 30 7" stroke="#15803d" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <ellipse cx="26" cy="9" rx="4" ry="2.2" fill="#22c55e" transform="rotate(-20 26 9)" />
        <path
          d="M22 13 C14 11, 8 17, 9 25 C10 34, 16 38, 22 36 C28 38, 34 34, 35 25 C36 17, 30 11, 22 13 Z"
          fill={`url(#apelGrad-${active ? 'on' : 'off'})`}
          stroke={active ? '#991b1b' : '#dc2626'}
          strokeWidth="1.5"
        />
        <ellipse cx="16.5" cy="20" rx="2.4" ry="4" fill="#ffffff" fillOpacity="0.45" transform="rotate(-18 16.5 20)" />
      </svg>
    );
  }
  if (theme === 'bintang') {
    return (
      <svg viewBox="0 0 44 44" className="animate-bob-3d h-10 w-10 drop-shadow-sm" aria-hidden="true">
        <defs>
          <linearGradient id={`starGrad-${active ? 'on' : 'off'}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={active ? '#fef08a' : '#fef9c3'} />
            <stop offset="55%" stopColor={active ? '#f59e0b' : '#fde68a'} />
            <stop offset="100%" stopColor={active ? '#b45309' : '#f59e0b'} />
          </linearGradient>
        </defs>
        <polygon
          points="22,5 26.8,15.8 38.5,17 29.5,24.8 32.3,36.5 22,30.2 11.7,36.5 14.5,24.8 5.5,17 17.2,15.8"
          fill={`url(#starGrad-${active ? 'on' : 'off'})`}
          stroke={active ? '#92400e' : '#d97706'}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 44 44" className="animate-bob-3d h-10 w-10 drop-shadow-sm" aria-hidden="true">
      <polygon
        points="22,6 36,13 22,20 8,13"
        fill={active ? '#38bdf8' : '#e0f2fe'}
        stroke={active ? '#0369a1' : '#38bdf8'}
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <polygon
        points="8,13 22,20 22,36 8,29"
        fill={active ? '#0284c7' : '#bae6fd'}
        stroke={active ? '#0369a1' : '#38bdf8'}
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <polygon
        points="36,13 22,20 22,36 36,29"
        fill={active ? '#0369a1' : '#7dd3fc'}
        stroke={active ? '#075985' : '#38bdf8'}
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MathGrade1({
  moduleId,
  mode,
  soundEnabled,
  onCompleteSession,
  onBack,
}: Grade1MathProps) {
  if (moduleId === 'math-1-count') {
    return (
      <CountExploreOrPractice
        mode={mode}
        soundEnabled={soundEnabled}
        onCompleteSession={onCompleteSession}
        onBack={onBack}
      />
    );
  }
  return (
    <AddSubExploreOrPractice
      mode={mode}
      soundEnabled={soundEnabled}
      onCompleteSession={onCompleteSession}
      onBack={onBack}
    />
  );
}

function CountExploreOrPractice({
  mode,
  soundEnabled,
  onCompleteSession,
  onBack,
}: Omit<Grade1MathProps, 'moduleId'>) {
  const [exploreCount, setExploreCount] = useState(8);
  const [theme, setTheme] = useState<ObjectTheme>('apel');
  const [tappedIndices, setTappedIndices] = useState<number[]>([]);

  // Practice state: 5 tactile counting tasks
  const questions = useMemo(
    () => [
      { target: 5, pool: 10, itemLabel: 'apel', theme: 'apel' as ObjectTheme },
      { target: 9, pool: 12, itemLabel: 'bintang', theme: 'bintang' as ObjectTheme },
      { target: 12, pool: 16, itemLabel: 'kubus biru', theme: 'kubus' as ObjectTheme },
      { target: 7, pool: 12, itemLabel: 'apel', theme: 'apel' as ObjectTheme },
      { target: 15, pool: 20, itemLabel: 'bintang', theme: 'bintang' as ObjectTheme },
    ],
    []
  );

  const [qIndex, setQIndex] = useState(0);
  const [selectedSet, setSelectedSet] = useState<number[]>([]);
  const [feedback, setFeedback] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [correctTotal, setCorrectTotal] = useState(0);
  const [finished, setFinished] = useState(false);

  const handleExploreTap = (idx: number) => {
    if (tappedIndices.includes(idx)) return;
    const next = [...tappedIndices, idx];
    setTappedIndices(next);
    playFeedbackTone('tap', soundEnabled);
    speakIndonesian(NUMBER_WORDS[next.length] ?? String(next.length), soundEnabled, 0.95);
  };

  const resetExplore = (newCount: number) => {
    setExploreCount(newCount);
    setTappedIndices([]);
  };

  const resetPractice = () => {
    setQIndex(0);
    setSelectedSet([]);
    setFeedback('idle');
    setCorrectTotal(0);
    setFinished(false);
  };

  if (mode === 'explore') {
    return (
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7">
          <div className="mb-4 flex items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                Meja Berhitung Interaktif
              </h2>
              <p className="text-sm text-slate-600">
                Ketuk benda satu per satu untuk menghitung urutannya.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setTappedIndices([])}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Ulang Hitung</span>
            </button>
          </div>

          <div className="grid grid-cols-4 gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-5">
            {Array.from({ length: exploreCount }, (_, idx) => {
              const order = tappedIndices.indexOf(idx);
              const isTapped = order !== -1;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleExploreTap(idx)}
                  aria-label={`Benda ke ${idx + 1}${isTapped ? `, dihitung urutan ${order + 1}` : ''}`}
                  className={`relative flex min-h-[72px] flex-col items-center justify-center rounded-xl border transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-600 ${
                    isTapped
                      ? 'border-sky-500 bg-white shadow-xs scale-[1.02]'
                      : 'border-slate-200 bg-white hover:border-sky-300'
                  }`}
                >
                  <VisualToken theme={theme} active={isTapped} />
                  <span
                    className={`mt-1 text-xs font-bold tabular-nums ${
                      isTapped ? 'text-sky-700' : 'text-slate-400'
                    }`}
                  >
                    {isTapped ? order + 1 : 'Ketuk'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5">
          <div>
            <div className="text-xs font-semibold text-slate-500">Hitungan Saat Ini</div>
            <div className="mt-1 flex items-baseline gap-3">
              <span className="font-display text-5xl font-extrabold text-sky-600 tabular-nums">
                {tappedIndices.length}
              </span>
              <span className="text-lg font-semibold capitalize text-slate-700">
                {NUMBER_WORDS[tappedIndices.length] ?? ''}
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-500 tabular-nums">
              Sudah terhitung {tappedIndices.length} dari {exploreCount} benda
            </p>
          </div>

          <div className="border-t border-slate-200 pt-4">
            <label
              htmlFor="count-slider"
              className="flex items-center justify-between text-sm font-semibold text-slate-800"
            >
              <span>Jumlah Benda di Meja</span>
              <span className="font-mono text-sky-700 tabular-nums">{exploreCount} buah</span>
            </label>
            <input
              id="count-slider"
              type="range"
              min={1}
              max={20}
              value={exploreCount}
              onChange={(e) => resetExplore(Number(e.target.value))}
              className="mt-3 h-2 w-full cursor-pointer accent-sky-600"
            />
            <div className="mt-2 flex justify-between text-xs text-slate-400 tabular-nums">
              <span>1</span>
              <span>10</span>
              <span>20</span>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-4">
            <div className="mb-2 text-sm font-semibold text-slate-800">Pilih Bentuk Benda</div>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: 'apel', label: 'Apel' },
                  { id: 'bintang', label: 'Bintang' },
                  { id: 'kubus', label: 'Kubus' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTheme(item.id)}
                  className={`min-h-[44px] rounded-xl border px-3 py-2 text-sm font-semibold transition-colors ${
                    theme === item.id
                      ? 'border-sky-600 bg-sky-50 text-sky-800'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              speakIndonesian(
                `Ada ${exploreCount} benda di meja. Sekarang sudah terhitung ${tappedIndices.length}.`,
                soundEnabled
              )
            }
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sky-700"
          >
            <Volume2 className="h-4 w-4" aria-hidden="true" />
            <span>Bacakan Jumlah</span>
          </button>
        </div>
      </div>
    );
  }

  if (finished) {
    return (
      <PracticeSummaryCard
        correctCount={correctTotal}
        totalCount={questions.length}
        starsEarned={calculateStars(correctTotal, questions.length)}
        accent="sky"
        onRetry={resetPractice}
        onBack={onBack}
      />
    );
  }

  const currentQ = questions[qIndex];

  const toggleItem = (idx: number) => {
    if (feedback !== 'idle') return;
    playFeedbackTone('tap', soundEnabled);
    setSelectedSet((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx]
    );
  };

  const checkAnswer = () => {
    const isRight = selectedSet.length === currentQ.target;
    setFeedback(isRight ? 'correct' : 'wrong');
    if (isRight) {
      setCorrectTotal((c) => c + 1);
      playFeedbackTone('correct', soundEnabled);
      speakIndonesian(`Benar! Jumlahnya tepat ${currentQ.target}.`, soundEnabled);
    } else {
      playFeedbackTone('wrong', soundEnabled);
      speakIndonesian(
        `Kamu memilih ${selectedSet.length}. Yang diminta adalah ${currentQ.target}.`,
        soundEnabled
      );
    }
  };

  const nextQuestion = () => {
    if (qIndex + 1 >= questions.length) {
      const finalCorrect = correctTotal;
      playFeedbackTone('celebrate', soundEnabled);
      onCompleteSession('math-1-count', finalCorrect, questions.length);
      setFinished(true);
    } else {
      setQIndex((i) => i + 1);
      setSelectedSet([]);
      setFeedback('idle');
    }
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7">
        <div className="mb-4 flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-500 tabular-nums">
            Soal {qIndex + 1} dari {questions.length}
          </span>
          <span className="text-xs font-semibold text-sky-700 tabular-nums">
            Terpilih: {selectedSet.length} benda
          </span>
        </div>

        <div className="grid grid-cols-4 gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-5">
          {Array.from({ length: currentQ.pool }, (_, idx) => {
            const selected = selectedSet.includes(idx);
            return (
              <button
                key={idx}
                type="button"
                onClick={() => toggleItem(idx)}
                className={`flex min-h-[70px] flex-col items-center justify-center rounded-xl border transition-all ${
                  selected
                    ? 'border-sky-600 bg-sky-50 ring-2 ring-sky-200'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <VisualToken theme={currentQ.theme} active={selected} />
                <span className="mt-1 text-xs font-semibold text-slate-600 tabular-nums">
                  {selected ? 'Dipilih' : 'Pilih'}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5">
        <div>
          <h2 className="font-display text-xl font-bold text-slate-900">
            Ketuk tepat{' '}
            <span className="text-sky-600 tabular-nums">{currentQ.target}</span>{' '}
            {currentQ.itemLabel}
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Pilih benda di sebelah kiri sampai jumlahnya sama dengan angka yang diminta.
          </p>
        </div>

        <SpeakQuestionButton
          text={`Ketuk tepat ${currentQ.target} ${currentQ.itemLabel} di papan.`}
          soundEnabled={soundEnabled}
          accent="sky"
          className="w-full sm:w-auto"
        />

        {feedback !== 'idle' && (
          <div
            className={`flex items-start gap-3 rounded-xl border p-4 ${
              feedback === 'correct'
                ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                : 'border-amber-200 bg-amber-50 text-amber-900'
            }`}
          >
            {feedback === 'correct' ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
            ) : (
              <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" aria-hidden="true" />
            )}
            <div className="text-sm">
              <div className="font-bold">
                {feedback === 'correct' ? 'Benar!' : 'Belum Tepat'}
              </div>
              <p className="mt-0.5">
                {feedback === 'correct'
                  ? `Hebat! Kamu menghitung tepat ${currentQ.target} ${currentQ.itemLabel}.`
                  : `Kamu memilih ${selectedSet.length} benda, seharusnya ${currentQ.target}.`}
              </p>
            </div>
          </div>
        )}

        {feedback === 'idle' ? (
          <button
            type="button"
            onClick={checkAnswer}
            className="min-h-[44px] w-full rounded-xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-sky-700"
          >
            Periksa Jawaban
          </button>
        ) : (
          <button
            type="button"
            onClick={nextQuestion}
            className="min-h-[44px] w-full rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
          >
            {qIndex + 1 >= questions.length ? 'Lihat Hasil Latihan' : 'Soal Berikutnya'}
          </button>
        )}
      </div>
    </div>
  );
}

function AddSubExploreOrPractice({
  mode,
  soundEnabled,
  onCompleteSession,
  onBack,
}: Omit<Grade1MathProps, 'moduleId'>) {
  const [op, setOp] = useState<'+' | '-'>('+');
  const [numA, setNumA] = useState(6);
  const [numB, setNumB] = useState(4);

  const safeB = op === '-' ? Math.min(numB, numA) : Math.min(numB, 20 - numA);
  const result = op === '+' ? numA + safeB : numA - safeB;

  const questions = useMemo(
    () => [
      { a: 4, b: 3, op: '+' as const, options: [6, 7, 8, 9] },
      { a: 9, b: 4, op: '-' as const, options: [4, 5, 6, 7] },
      { a: 7, b: 5, op: '+' as const, options: [11, 12, 13, 14] },
      { a: 14, b: 6, op: '-' as const, options: [7, 8, 9, 10] },
      { a: 8, b: 7, op: '+' as const, options: [14, 15, 16, 17] },
    ],
    []
  );

  const [qIndex, setQIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [correctTotal, setCorrectTotal] = useState(0);
  const [finished, setFinished] = useState(false);

  if (mode === 'explore') {
    return (
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                Papan Balok & Garis Bilangan
              </h2>
              <p className="text-sm text-slate-600">
                {op === '+'
                  ? 'Penjumlahan menggabungkan dua kelompok balok.'
                  : 'Pengurangan mengambil sebagian balok dari kelompok awal.'}
              </p>
            </div>
            <div className="font-display text-3xl font-extrabold text-slate-900 tabular-nums">
              {numA} {op} {safeB} = <span className="text-sky-600">{result}</span>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="mb-2 text-xs font-semibold text-slate-500">Visualisasi Balok</div>
            <div className="flex flex-wrap gap-2">
              {op === '+' ? (
                <>
                  {Array.from({ length: numA }, (_, i) => (
                    <div
                      key={`a-${i}`}
                      className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-600 text-xs font-bold text-white tabular-nums"
                    >
                      {i + 1}
                    </div>
                  ))}
                  {Array.from({ length: safeB }, (_, i) => (
                    <div
                      key={`b-${i}`}
                      className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500 text-xs font-bold text-white tabular-nums"
                    >
                      {numA + i + 1}
                    </div>
                  ))}
                </>
              ) : (
                Array.from({ length: numA }, (_, i) => {
                  const removed = i >= numA - safeB;
                  return (
                    <div
                      key={`sub-${i}`}
                      className={`flex h-9 w-9 items-center justify-center rounded-lg text-xs font-bold tabular-nums ${
                        removed
                          ? 'border border-dashed border-rose-400 bg-rose-50 text-rose-500 line-through'
                          : 'bg-sky-600 text-white'
                      }`}
                    >
                      {i + 1}
                    </div>
                  );
                })
              )}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="mb-2 text-xs font-semibold text-slate-500">
              Garis Bilangan (0 – 20)
            </div>
            <svg viewBox="0 0 640 100" className="w-full overflow-visible" aria-label={`Garis bilangan dari ${numA} ke ${result}`}>
              <line x1="16" y1="68" x2="624" y2="68" stroke="#94a3b8" strokeWidth="2" />
              {Array.from({ length: 21 }, (_, n) => {
                const x = 16 + (n * 608) / 20;
                const isStart = n === numA;
                const isEnd = n === result;
                return (
                  <g key={n}>
                    <line x1={x} y1="62" x2={x} y2="74" stroke="#64748b" strokeWidth="1.5" />
                    <circle
                      cx={x}
                      cy={68}
                      r={isEnd ? 6 : isStart ? 5 : 0}
                      fill={isEnd ? '#059669' : '#0284c7'}
                    />
                    <text
                      x={x}
                      y="90"
                      textAnchor="middle"
                      fontSize="11"
                      fontWeight={isEnd || isStart ? '700' : '500'}
                      fill={isEnd ? '#059669' : isStart ? '#0284c7' : '#475569'}
                    >
                      {n}
                    </text>
                  </g>
                );
              })}
              {safeB > 0 && (
                <path
                  d={`M ${16 + (numA * 608) / 20} 60 Q ${
                    16 + (((numA + result) / 2) * 608) / 20
                  } 10 ${16 + (result * 608) / 20} 60`}
                  fill="none"
                  stroke={op === '+' ? '#d97706' : '#e11d48'}
                  strokeWidth="2.5"
                  strokeDasharray="5 3"
                />
              )}
            </svg>
          </div>
        </div>

        <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5">
          <div>
            <div className="mb-2 text-sm font-semibold text-slate-800">Pilih Operasi Hitung</div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setOp('+')}
                className={`min-h-[44px] rounded-xl border px-4 py-2 text-sm font-semibold transition-colors ${
                  op === '+'
                    ? 'border-sky-600 bg-sky-600 text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                Penjumlahan (+)
              </button>
              <button
                type="button"
                onClick={() => setOp('-')}
                className={`min-h-[44px] rounded-xl border px-4 py-2 text-sm font-semibold transition-colors ${
                  op === '-'
                    ? 'border-sky-600 bg-sky-600 text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                Pengurangan (-)
              </button>
            </div>
          </div>

          <div className="space-y-4 border-t border-slate-200 pt-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-800">Angka Pertama</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Kurangi angka pertama"
                  onClick={() => setNumA((v) => Math.max(1, v - 1))}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white hover:bg-slate-50"
                >
                  <Minus className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="w-10 text-center font-display text-xl font-bold tabular-nums">
                  {numA}
                </span>
                <button
                  type="button"
                  aria-label="Tambah angka pertama"
                  onClick={() => setNumA((v) => Math.min(20, v + 1))}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white hover:bg-slate-50"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-800">Angka Kedua</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Kurangi angka kedua"
                  onClick={() => setNumB((v) => Math.max(0, v - 1))}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white hover:bg-slate-50"
                >
                  <Minus className="h-4 w-4" aria-hidden="true" />
                </button>
                <span className="w-10 text-center font-display text-xl font-bold tabular-nums">
                  {safeB}
                </span>
                <button
                  type="button"
                  aria-label="Tambah angka kedua"
                  onClick={() =>
                    setNumB((v) =>
                      op === '-' ? Math.min(numA, v + 1) : Math.min(20 - numA, v + 1)
                    )
                  }
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white hover:bg-slate-50"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              speakIndonesian(
                `${numA} ${op === '+' ? 'ditambah' : 'dikurangi'} ${safeB} sama dengan ${result}.`,
                soundEnabled
              )
            }
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-sky-700"
          >
            <Volume2 className="h-4 w-4" aria-hidden="true" />
            <span>Bacakan Hasil</span>
          </button>
        </div>
      </div>
    );
  }

  if (finished) {
    return (
      <PracticeSummaryCard
        correctCount={correctTotal}
        totalCount={questions.length}
        starsEarned={calculateStars(correctTotal, questions.length)}
        accent="sky"
        onRetry={() => {
          setQIndex(0);
          setPicked(null);
          setCorrectTotal(0);
          setFinished(false);
        }}
        onBack={onBack}
      />
    );
  }

  const q = questions[qIndex];
  const answer = q.op === '+' ? q.a + q.b : q.a - q.b;

  const chooseOption = (opt: number) => {
    if (picked !== null) return;
    setPicked(opt);
    const isRight = opt === answer;
    if (isRight) {
      setCorrectTotal((c) => c + 1);
      playFeedbackTone('correct', soundEnabled);
      speakIndonesian(`Benar! ${q.a} ${q.op === '+' ? 'tambah' : 'kurang'} ${q.b} sama dengan ${answer}.`, soundEnabled);
    } else {
      playFeedbackTone('wrong', soundEnabled);
      speakIndonesian(`Jawabannya adalah ${answer}.`, soundEnabled);
    }
  };

  const handleNext = () => {
    if (qIndex + 1 >= questions.length) {
      playFeedbackTone('celebrate', soundEnabled);
      onCompleteSession('math-1-addsub', correctTotal, questions.length);
      setFinished(true);
    } else {
      setQIndex((i) => i + 1);
      setPicked(null);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7">
        <div className="mb-3 text-xs font-semibold text-slate-500 tabular-nums">
          Soal {qIndex + 1} dari {questions.length}
        </div>
        <div className="mb-6 rounded-xl border border-slate-200 bg-slate-50 p-6 text-center">
          <div className="font-display text-5xl font-extrabold text-slate-900 tabular-nums">
            {q.a} {q.op} {q.b} = ?
          </div>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {q.op === '+' ? (
              <>
                {Array.from({ length: q.a }, (_, i) => (
                  <span key={`qa-${i}`} className="h-6 w-6 rounded-md bg-sky-600" />
                ))}
                <span className="mx-1 text-lg font-bold text-slate-400">+</span>
                {Array.from({ length: q.b }, (_, i) => (
                  <span key={`qb-${i}`} className="h-6 w-6 rounded-md bg-amber-500" />
                ))}
              </>
            ) : (
              Array.from({ length: q.a }, (_, i) => (
                <span
                  key={`qs-${i}`}
                  className={`h-6 w-6 rounded-md ${
                    i >= q.a - q.b
                      ? 'border border-dashed border-rose-400 bg-rose-100'
                      : 'bg-sky-600'
                  }`}
                />
              ))
            )}
          </div>
        </div>
      </div>

      <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-display text-lg font-bold text-slate-900">Pilih Jawaban Benar</h2>
          <SpeakQuestionButton
            text={`Berapa hasil ${q.a} ${q.op === '+' ? 'ditambah' : 'dikurangi'} ${q.b}?`}
            soundEnabled={soundEnabled}
            accent="sky"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          {q.options.map((opt) => {
            const isSelected = picked === opt;
            const isAnswer = opt === answer;
            let stateStyle = 'border-slate-200 bg-white text-slate-900 hover:border-sky-400';
            if (picked !== null) {
              if (isAnswer) stateStyle = 'border-emerald-500 bg-emerald-50 text-emerald-800';
              else if (isSelected) stateStyle = 'border-rose-400 bg-rose-50 text-rose-800';
            }
            return (
              <button
                key={opt}
                type="button"
                disabled={picked !== null}
                onClick={() => chooseOption(opt)}
                className={`min-h-[56px] rounded-xl border font-display text-2xl font-bold tabular-nums transition-colors ${stateStyle}`}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {picked !== null && (
          <div className="space-y-3 pt-2">
            <div
              className={`flex items-center gap-2 rounded-xl border p-3 text-sm font-medium ${
                picked === answer
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-amber-200 bg-amber-50 text-amber-900'
              }`}
            >
              {picked === answer ? (
                <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" aria-hidden="true" />
              ) : (
                <XCircle className="h-5 w-5 text-amber-600 shrink-0" aria-hidden="true" />
              )}
              <span>
                {picked === answer
                  ? `Benar! ${q.a} ${q.op} ${q.b} = ${answer}.`
                  : `Jawaban yang benar adalah ${answer}.`}
              </span>
            </div>
            <button
              type="button"
              onClick={handleNext}
              className="min-h-[44px] w-full rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800"
            >
              {qIndex + 1 >= questions.length ? 'Lihat Hasil Latihan' : 'Soal Berikutnya'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
