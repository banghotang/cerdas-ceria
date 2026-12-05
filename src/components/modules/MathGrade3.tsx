import { useMemo, useState } from 'react';
import { CheckCircle2, Volume2, XCircle } from 'lucide-react';
import { ModuleId } from '../../types/learning';
import { calculateStars } from '../../store/progressStore';
import { playFeedbackTone, speakIndonesian } from '../../utils/audio';
import { PracticeSummaryCard, SpeakQuestionButton } from './ModuleScaffold';

interface Grade3MathProps {
  moduleId: 'math-3-div' | 'math-3-fraction';
  mode: 'explore' | 'practice';
  soundEnabled: boolean;
  onCompleteSession: (moduleId: ModuleId, correct: number, total: number) => void;
  onBack: () => void;
}

export function MathGrade3({
  moduleId,
  mode,
  soundEnabled,
  onCompleteSession,
  onBack,
}: Grade3MathProps) {
  if (moduleId === 'math-3-div') {
    return (
      <DivisionModule
        mode={mode}
        soundEnabled={soundEnabled}
        onCompleteSession={onCompleteSession}
        onBack={onBack}
      />
    );
  }
  return (
    <FractionModule
      mode={mode}
      soundEnabled={soundEnabled}
      onCompleteSession={onCompleteSession}
      onBack={onBack}
    />
  );
}

function DivisionModule({
  mode,
  soundEnabled,
  onCompleteSession,
  onBack,
}: Omit<Grade3MathProps, 'moduleId'>) {
  const [totalItems, setTotalItems] = useState(12);
  const [boxes, setBoxes] = useState(3);

  const questions = useMemo(
    () => [
      { total: 12, boxes: 4, options: [2, 3, 4, 6] },
      { total: 18, boxes: 3, options: [4, 5, 6, 7] },
      { total: 20, boxes: 5, options: [3, 4, 5, 6] },
      { total: 24, boxes: 4, options: [5, 6, 7, 8] },
      { total: 27, boxes: 3, options: [7, 8, 9, 10] },
    ],
    []
  );

  const [qIndex, setQIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [correctTotal, setCorrectTotal] = useState(0);
  const [finished, setFinished] = useState(false);

  if (mode === 'explore') {
    const perBox = Math.floor(totalItems / boxes);
    const remainder = totalItems % boxes;

    return (
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7">
          <h2 className="font-display text-lg font-bold text-slate-900">
            Simulator Pembagian Sama Rata
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Bagikan {totalItems} kelereng secara adil ke dalam {boxes} kotak.
          </p>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {Array.from({ length: boxes }, (_, bIdx) => (
              <div
                key={bIdx}
                className="rounded-xl border border-slate-200 bg-slate-50 p-3.5"
              >
                <div className="mb-2 flex items-center justify-between text-xs font-semibold text-slate-600">
                  <span>Kotak {bIdx + 1}</span>
                  <span className="font-mono text-sky-700 tabular-nums">{perBox}</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {Array.from({ length: perBox }, (_, i) => (
                    <span
                      key={i}
                      className="animate-bob-3d h-5 w-5 rounded-full border border-sky-700 bg-radial-[at_30%_30%] from-sky-200 via-sky-500 to-sky-700 shadow-xs"
                      style={{ animationDelay: `${(i % 4) * 0.25}s` }}
                      aria-hidden="true"
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>

          {remainder > 0 && (
            <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
              Sisa yang tidak terbagi habis: <strong className="tabular-nums">{remainder}</strong> kelereng.
            </div>
          )}
        </div>

        <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5">
          <div>
            <div className="text-xs font-semibold text-slate-500">Kalimat Pembagian</div>
            <div className="mt-1 font-display text-4xl font-extrabold text-sky-600 tabular-nums">
              {totalItems} ÷ {boxes} = {perBox}
              {remainder > 0 && (
                <span className="ml-2 text-lg font-semibold text-amber-600">
                  (sisa {remainder})
                </span>
              )}
            </div>
            <p className="mt-2 text-sm text-slate-600 tabular-nums">
              Kebalikan perkalian: {boxes} × {perBox}
              {remainder > 0 ? ` + ${remainder}` : ''} = {totalItems}
            </p>
          </div>

          <div className="space-y-4 border-t border-slate-200 pt-4">
            <div>
              <label htmlFor="div-total" className="flex justify-between text-sm font-semibold text-slate-800">
                <span>Jumlah Kelereng</span>
                <span className="text-sky-700 tabular-nums">{totalItems}</span>
              </label>
              <input
                id="div-total"
                type="range"
                min={4}
                max={30}
                value={totalItems}
                onChange={(e) => setTotalItems(Number(e.target.value))}
                className="mt-2 h-2 w-full cursor-pointer accent-sky-600"
              />
            </div>

            <div>
              <label htmlFor="div-boxes" className="flex justify-between text-sm font-semibold text-slate-800">
                <span>Jumlah Kotak</span>
                <span className="text-sky-700 tabular-nums">{boxes}</span>
              </label>
              <input
                id="div-boxes"
                type="range"
                min={2}
                max={6}
                value={boxes}
                onChange={(e) => setBoxes(Number(e.target.value))}
                className="mt-2 h-2 w-full cursor-pointer accent-sky-600"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              speakIndonesian(
                `${totalItems} dibagi ${boxes} sama dengan ${perBox}${
                  remainder > 0 ? `, dengan sisa ${remainder}` : ''
                }.`,
                soundEnabled
              )
            }
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-sky-700"
          >
            <Volume2 className="h-4 w-4" aria-hidden="true" />
            <span>Bacakan Pembagian</span>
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
  const answer = q.total / q.boxes;

  const choose = (opt: number) => {
    if (picked !== null) return;
    setPicked(opt);
    if (opt === answer) {
      setCorrectTotal((c) => c + 1);
      playFeedbackTone('correct', soundEnabled);
      speakIndonesian(`Benar! ${q.total} dibagi ${q.boxes} sama dengan ${answer}.`, soundEnabled);
    } else {
      playFeedbackTone('wrong', soundEnabled);
      speakIndonesian(`Jawaban yang tepat adalah ${answer}.`, soundEnabled);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7">
        <div className="mb-3 text-xs font-semibold text-slate-500 tabular-nums">
          Soal {qIndex + 1} dari {questions.length}
        </div>
        <h2 className="font-display text-xl font-bold text-slate-900">
          {q.total} buku dibagikan sama rata ke {q.boxes} siswa. Berapa buku yang diterima setiap siswa?
        </h2>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {Array.from({ length: q.boxes }, (_, b) => (
            <div key={b} className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-center">
              <div className="text-xs font-semibold text-slate-500">Siswa {b + 1}</div>
              <div className="mt-2 font-display text-2xl font-bold text-sky-600 tabular-nums">
                {picked === answer ? `${answer} buku` : '?'}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="font-display text-2xl font-bold text-slate-900 tabular-nums">
            {q.total} ÷ {q.boxes} = ?
          </div>
          <SpeakQuestionButton
            text={`${q.total} buku dibagikan sama rata ke ${q.boxes} siswa. Berapa buku yang diterima setiap siswa?`}
            soundEnabled={soundEnabled}
            accent="sky"
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          {q.options.map((opt) => (
            <button
              key={opt}
              type="button"
              disabled={picked !== null}
              onClick={() => choose(opt)}
              className={`min-h-[54px] rounded-xl border font-display text-2xl font-bold tabular-nums transition-colors ${
                picked === null
                  ? 'border-slate-200 bg-white hover:border-sky-400'
                  : opt === answer
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                    : picked === opt
                      ? 'border-rose-400 bg-rose-50 text-rose-800'
                      : 'border-slate-200 bg-white text-slate-400'
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
        {picked !== null && (
          <button
            type="button"
            onClick={() => {
              if (qIndex + 1 >= questions.length) {
                playFeedbackTone('celebrate', soundEnabled);
                onCompleteSession('math-3-div', correctTotal, questions.length);
                setFinished(true);
              } else {
                setQIndex((i) => i + 1);
                setPicked(null);
              }
            }}
            className="min-h-[44px] w-full rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800"
          >
            {qIndex + 1 >= questions.length ? 'Lihat Hasil Latihan' : 'Soal Berikutnya'}
          </button>
        )}
      </div>
    </div>
  );
}

function FractionPie({
  denominator,
  selectedSlices,
  onToggleSlice,
}: {
  denominator: number;
  selectedSlices: number[];
  onToggleSlice: (idx: number) => void;
}) {
  const cx = 130;
  const cy = 130;
  const r = 110;

  return (
    <svg viewBox="0 0 260 260" className="mx-auto h-64 w-64" role="img" aria-label={`Lingkaran pecahan dibagi ${denominator} bagian`}>
      {Array.from({ length: denominator }, (_, i) => {
        const startAngle = (i * 2 * Math.PI) / denominator - Math.PI / 2;
        const endAngle = ((i + 1) * 2 * Math.PI) / denominator - Math.PI / 2;
        const x1 = cx + r * Math.cos(startAngle);
        const y1 = cy + r * Math.sin(startAngle);
        const x2 = cx + r * Math.cos(endAngle);
        const y2 = cy + r * Math.sin(endAngle);
        const largeArc = 2 * Math.PI / denominator > Math.PI ? 1 : 0;
        const d = `M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z`;
        const isShaded = selectedSlices.includes(i);

        return (
          <path
            key={i}
            d={d}
            fill={isShaded ? '#0284c7' : '#f1f5f9'}
            stroke="#334155"
            strokeWidth="2"
            onClick={() => onToggleSlice(i)}
            className="cursor-pointer transition-colors hover:opacity-90"
          />
        );
      })}
    </svg>
  );
}

function FractionModule({
  mode,
  soundEnabled,
  onCompleteSession,
  onBack,
}: Omit<Grade3MathProps, 'moduleId'>) {
  const [denominator, setDenominator] = useState(4);
  const [shaded, setShaded] = useState<number[]>([0]);

  const challenges = useMemo(
    () => [
      { num: 1, den: 2, label: 'satu per dua (setengah)' },
      { num: 2, den: 3, label: 'dua per tiga' },
      { num: 3, den: 4, label: 'tiga per empat' },
      { num: 2, den: 5, label: 'dua per lima' },
      { num: 5, den: 6, label: 'lima per enam' },
    ],
    []
  );

  const [qIndex, setQIndex] = useState(0);
  const [practiceShaded, setPracticeShaded] = useState<number[]>([]);
  const [feedback, setFeedback] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [correctTotal, setCorrectTotal] = useState(0);
  const [finished, setFinished] = useState(false);

  const toggleExploreSlice = (idx: number) => {
    playFeedbackTone('tap', soundEnabled);
    setShaded((prev) => (prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]));
  };

  if (mode === 'explore') {
    const numerator = shaded.length;
    return (
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center lg:col-span-7">
          <h2 className="font-display text-lg font-bold text-slate-900">
            Ketuk Potongan Kue Lingkaran
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Bagian yang berwarna biru adalah Pembilang, seluruh potongan adalah Penyebut.
          </p>
          <div className="my-4">
            <FractionPie
              denominator={denominator}
              selectedSlices={shaded}
              onToggleSlice={toggleExploreSlice}
            />
          </div>
        </div>

        <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5">
          <div className="flex items-center gap-6">
            <div className="flex flex-col items-center rounded-xl border border-slate-200 bg-slate-50 px-6 py-4">
              <span className="font-display text-4xl font-extrabold text-sky-600 tabular-nums">
                {numerator}
              </span>
              <span className="my-1 h-0.5 w-12 bg-slate-800" />
              <span className="font-display text-4xl font-extrabold text-slate-900 tabular-nums">
                {denominator}
              </span>
            </div>
            <div className="text-sm text-slate-600">
              <div>
                <strong className="text-sky-700">{numerator}</strong> bagian diwarnai (Pembilang)
              </div>
              <div className="mt-1">
                <strong className="text-slate-900">{denominator}</strong> total potongan (Penyebut)
              </div>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-4">
            <div className="mb-2 text-sm font-semibold text-slate-800">
              Jumlah Potongan (Penyebut)
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[2, 3, 4, 5, 6, 8].map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => {
                    setDenominator(d);
                    setShaded([0]);
                  }}
                  className={`min-h-[44px] rounded-xl border text-sm font-bold tabular-nums transition-colors ${
                    denominator === d
                      ? 'border-sky-600 bg-sky-600 text-white'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  1 / {d}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              speakIndonesian(
                `Pecahan ${numerator} per ${denominator}.`,
                soundEnabled
              )
            }
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-sky-700"
          >
            <Volume2 className="h-4 w-4" aria-hidden="true" />
            <span>Bacakan Pecahan</span>
          </button>
        </div>
      </div>
    );
  }

  if (finished) {
    return (
      <PracticeSummaryCard
        correctCount={correctTotal}
        totalCount={challenges.length}
        starsEarned={calculateStars(correctTotal, challenges.length)}
        accent="sky"
        onRetry={() => {
          setQIndex(0);
          setPracticeShaded([]);
          setFeedback('idle');
          setCorrectTotal(0);
          setFinished(false);
        }}
        onBack={onBack}
      />
    );
  }

  const q = challenges[qIndex];

  const togglePracticeSlice = (idx: number) => {
    if (feedback !== 'idle') return;
    playFeedbackTone('tap', soundEnabled);
    setPracticeShaded((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const checkFraction = () => {
    const isRight = practiceShaded.length === q.num;
    setFeedback(isRight ? 'correct' : 'wrong');
    if (isRight) {
      setCorrectTotal((c) => c + 1);
      playFeedbackTone('correct', soundEnabled);
      speakIndonesian(`Benar! Itu adalah pecahan ${q.label}.`, soundEnabled);
    } else {
      playFeedbackTone('wrong', soundEnabled);
      speakIndonesian(`Kamu mewarnai ${practiceShaded.length} bagian. Seharusnya ${q.num} bagian.`, soundEnabled);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center lg:col-span-7">
        <div className="mb-2 text-left text-xs font-semibold text-slate-500 tabular-nums">
          Soal {qIndex + 1} dari {challenges.length}
        </div>
        <FractionPie
          denominator={q.den}
          selectedSlices={practiceShaded}
          onToggleSlice={togglePracticeSlice}
        />
      </div>

      <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5">
        <h2 className="font-display text-xl font-bold text-slate-900">
          Warnai pecahan{' '}
          <span className="text-sky-600 tabular-nums">
            {q.num}/{q.den}
          </span>
        </h2>
        <p className="text-sm text-slate-600">
          Ketuk potongan kue di sebelah kiri untuk menunjukkan pecahan{' '}
          <strong className="text-slate-900">{q.label}</strong>.
        </p>

        <SpeakQuestionButton
          text={`Warnai pecahan ${q.label} pada kue lingkaran di layar.`}
          soundEnabled={soundEnabled}
          accent="sky"
          className="w-full"
        />

        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm text-slate-700 tabular-nums">
          Terwarnai saat ini: <strong>{practiceShaded.length}</strong> dari <strong>{q.den}</strong> bagian
        </div>

        {feedback !== 'idle' && (
          <div
            className={`flex items-start gap-2.5 rounded-xl border p-4 text-sm ${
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
            <span>
              {feedback === 'correct'
                ? `Hebat! ${q.num} dari ${q.den} bagian berarti ${q.num}/${q.den}.`
                : `Seharusnya mewarnai tepat ${q.num} dari ${q.den} bagian.`}
            </span>
          </div>
        )}

        {feedback === 'idle' ? (
          <button
            type="button"
            onClick={checkFraction}
            className="min-h-[44px] w-full rounded-xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white hover:bg-sky-700"
          >
            Periksa Jawaban
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              if (qIndex + 1 >= challenges.length) {
                playFeedbackTone('celebrate', soundEnabled);
                onCompleteSession('math-3-fraction', correctTotal, challenges.length);
                setFinished(true);
              } else {
                setQIndex((i) => i + 1);
                setPracticeShaded([]);
                setFeedback('idle');
              }
            }}
            className="min-h-[44px] w-full rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800"
          >
            {qIndex + 1 >= challenges.length ? 'Lihat Hasil Latihan' : 'Soal Berikutnya'}
          </button>
        )}
      </div>
    </div>
  );
}
