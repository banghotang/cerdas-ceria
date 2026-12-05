import { useMemo, useState } from 'react';
import { CheckCircle2, Minus, Plus, Volume2, XCircle } from 'lucide-react';
import { ModuleId } from '../../types/learning';
import { calculateStars } from '../../store/progressStore';
import { playFeedbackTone, speakIndonesian } from '../../utils/audio';
import { PracticeSummaryCard, SpeakQuestionButton } from './ModuleScaffold';

interface Grade2MathProps {
  moduleId: 'math-2-place' | 'math-2-mult';
  mode: 'explore' | 'practice';
  soundEnabled: boolean;
  onCompleteSession: (moduleId: ModuleId, correct: number, total: number) => void;
  onBack: () => void;
}

function spellIndonesianThreeDigit(n: number): string {
  const units = ['', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'delapan', 'sembilan'];
  if (n === 0) return 'nol';
  const h = Math.floor(n / 100);
  const t = Math.floor((n % 100) / 10);
  const u = n % 10;
  const parts: string[] = [];

  if (h === 1) parts.push('seratus');
  else if (h > 1) parts.push(`${units[h]} ratus`);

  const rem = n % 100;
  if (rem === 10) parts.push('sepuluh');
  else if (rem === 11) parts.push('sebelas');
  else if (rem >= 12 && rem <= 19) parts.push(`${units[rem - 10]} belas`);
  else {
    if (t >= 2) parts.push(`${units[t]} puluh`);
    if (u > 0) parts.push(units[u]);
  }
  return parts.join(' ');
}

export function MathGrade2({
  moduleId,
  mode,
  soundEnabled,
  onCompleteSession,
  onBack,
}: Grade2MathProps) {
  if (moduleId === 'math-2-place') {
    return (
      <PlaceValueModule
        mode={mode}
        soundEnabled={soundEnabled}
        onCompleteSession={onCompleteSession}
        onBack={onBack}
      />
    );
  }
  return (
    <Grade2MultModule
      mode={mode}
      soundEnabled={soundEnabled}
      onCompleteSession={onCompleteSession}
      onBack={onBack}
    />
  );
}

function PlaceValueModule({
  mode,
  soundEnabled,
  onCompleteSession,
  onBack,
}: Omit<Grade2MathProps, 'moduleId'>) {
  const [hundreds, setHundreds] = useState(2);
  const [tens, setTens] = useState(4);
  const [ones, setOnes] = useState(5);

  const targets = useMemo(() => [134, 250, 318, 406, 527], []);
  const [qIndex, setQIndex] = useState(0);
  const [feedback, setFeedback] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [correctTotal, setCorrectTotal] = useState(0);
  const [finished, setFinished] = useState(false);

  const totalValue = hundreds * 100 + tens * 10 + ones;

  const adjust = (setter: React.Dispatch<React.SetStateAction<number>>, delta: number) => {
    if (mode === 'practice' && feedback !== 'idle') return;
    playFeedbackTone('tap', soundEnabled);
    setter((prev) => Math.max(0, Math.min(9, prev + delta)));
  };

  if (mode === 'practice' && finished) {
    return (
      <PracticeSummaryCard
        correctCount={correctTotal}
        totalCount={targets.length}
        starsEarned={calculateStars(correctTotal, targets.length)}
        accent="sky"
        onRetry={() => {
          setQIndex(0);
          setHundreds(0);
          setTens(0);
          setOnes(0);
          setFeedback('idle');
          setCorrectTotal(0);
          setFinished(false);
        }}
        onBack={onBack}
      />
    );
  }

  const targetNum = targets[qIndex];

  const handleCheck = () => {
    const isRight = totalValue === targetNum;
    setFeedback(isRight ? 'correct' : 'wrong');
    if (isRight) {
      setCorrectTotal((c) => c + 1);
      playFeedbackTone('correct', soundEnabled);
      speakIndonesian(`Benar! Susunan balok bernilai ${targetNum}.`, soundEnabled);
    } else {
      playFeedbackTone('wrong', soundEnabled);
      speakIndonesian(
        `Balokmu bernilai ${totalValue}, sedangkan targetnya ${targetNum}.`,
        soundEnabled
      );
    }
  };

  const handleNext = () => {
    if (qIndex + 1 >= targets.length) {
      playFeedbackTone('celebrate', soundEnabled);
      onCompleteSession('math-2-place', correctTotal, targets.length);
      setFinished(true);
    } else {
      setQIndex((i) => i + 1);
      setHundreds(0);
      setTens(0);
      setOnes(0);
      setFeedback('idle');
    }
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              Papan Balok Nilai Tempat
            </h2>
            <p className="text-sm text-slate-600">
              Tambah atau kurangi balok Ratusan (100), Puluhan (10), dan Satuan (1).
            </p>
          </div>
          {mode === 'practice' && (
            <span className="text-xs font-semibold text-slate-500 tabular-nums">
              Soal {qIndex + 1} / {targets.length}
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {/* Ratusan */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-sky-800">Ratusan</span>
              <span className="font-mono text-xs text-slate-500 tabular-nums">× 100</span>
            </div>
            <div className="my-3 flex min-h-[112px] flex-wrap content-start gap-1.5">
              {Array.from({ length: hundreds }, (_, i) => (
                <div
                  key={i}
                  className="grid h-10 w-10 grid-cols-5 gap-px rounded border border-sky-700 bg-sky-600 p-0.5"
                  aria-hidden="true"
                >
                  {Array.from({ length: 10 }, (_, j) => (
                    <span key={j} className="bg-sky-200/60" />
                  ))}
                </div>
              ))}
              {hundreds === 0 && (
                <span className="text-xs text-slate-400">Belum ada balok ratusan</span>
              )}
            </div>
            <div className="flex items-center justify-between border-t border-slate-200 pt-3">
              <button
                type="button"
                onClick={() => adjust(setHundreds, -1)}
                aria-label="Kurangi ratusan"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white hover:bg-slate-100"
              >
                <Minus className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="font-display text-2xl font-bold text-slate-900 tabular-nums">
                {hundreds}
              </span>
              <button
                type="button"
                onClick={() => adjust(setHundreds, 1)}
                aria-label="Tambah ratusan"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white hover:bg-slate-100"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Puluhan */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-emerald-800">Puluhan</span>
              <span className="font-mono text-xs text-slate-500 tabular-nums">× 10</span>
            </div>
            <div className="my-3 flex min-h-[112px] flex-wrap content-start gap-1.5">
              {Array.from({ length: tens }, (_, i) => (
                <div
                  key={i}
                  className="h-12 w-2.5 rounded-sm border border-emerald-700 bg-emerald-600"
                  aria-hidden="true"
                />
              ))}
              {tens === 0 && (
                <span className="text-xs text-slate-400">Belum ada batang puluhan</span>
              )}
            </div>
            <div className="flex items-center justify-between border-t border-slate-200 pt-3">
              <button
                type="button"
                onClick={() => adjust(setTens, -1)}
                aria-label="Kurangi puluhan"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white hover:bg-slate-100"
              >
                <Minus className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="font-display text-2xl font-bold text-slate-900 tabular-nums">
                {tens}
              </span>
              <button
                type="button"
                onClick={() => adjust(setTens, 1)}
                aria-label="Tambah puluhan"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white hover:bg-slate-100"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Satuan */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-amber-800">Satuan</span>
              <span className="font-mono text-xs text-slate-500 tabular-nums">× 1</span>
            </div>
            <div className="my-3 flex min-h-[112px] flex-wrap content-start gap-2">
              {Array.from({ length: ones }, (_, i) => (
                <div
                  key={i}
                  className="h-5 w-5 rounded border border-amber-600 bg-amber-500"
                  aria-hidden="true"
                />
              ))}
              {ones === 0 && (
                <span className="text-xs text-slate-400">Belum ada kubus satuan</span>
              )}
            </div>
            <div className="flex items-center justify-between border-t border-slate-200 pt-3">
              <button
                type="button"
                onClick={() => adjust(setOnes, -1)}
                aria-label="Kurangi satuan"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white hover:bg-slate-100"
              >
                <Minus className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="font-display text-2xl font-bold text-slate-900 tabular-nums">
                {ones}
              </span>
              <button
                type="button"
                onClick={() => adjust(setOnes, 1)}
                aria-label="Tambah satuan"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white hover:bg-slate-100"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5">
        {mode === 'practice' ? (
          <>
            <div>
              <div className="text-xs font-semibold text-slate-500">Tugas Menyusun Bilangan</div>
              <h2 className="mt-1 font-display text-2xl font-bold text-slate-900">
                Susun angka{' '}
                <span className="text-sky-600 tabular-nums">{targetNum}</span>
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Dibaca: <span className="font-medium capitalize">{spellIndonesianThreeDigit(targetNum)}</span>
              </p>
            </div>

            <SpeakQuestionButton
              text={`Susun angka ${targetNum}, dibaca ${spellIndonesianThreeDigit(targetNum)}, menggunakan balok ratusan, puluhan, dan satuan.`}
              soundEnabled={soundEnabled}
              accent="sky"
              className="w-full"
            />

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="text-xs text-slate-500">Nilai Balokmu Sekarang</div>
              <div className="mt-1 font-display text-3xl font-extrabold text-slate-900 tabular-nums">
                {totalValue}
              </div>
              <div className="mt-1 font-mono text-xs text-slate-500 tabular-nums">
                {hundreds * 100} + {tens * 10} + {ones}
              </div>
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
                    ? `Tepat! ${Math.floor(targetNum / 100)} ratusan, ${Math.floor((targetNum % 100) / 10)} puluhan, dan ${targetNum % 10} satuan.`
                    : `Belum tepat. Untuk ${targetNum}, dibutuhkan ${Math.floor(targetNum / 100)} ratusan, ${Math.floor((targetNum % 100) / 10)} puluhan, dan ${targetNum % 10} satuan.`}
                </span>
              </div>
            )}

            {feedback === 'idle' ? (
              <button
                type="button"
                onClick={handleCheck}
                className="min-h-[44px] w-full rounded-xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white hover:bg-sky-700"
              >
                Periksa Jawaban
              </button>
            ) : (
              <button
                type="button"
                onClick={handleNext}
                className="min-h-[44px] w-full rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800"
              >
                {qIndex + 1 >= targets.length ? 'Lihat Hasil Latihan' : 'Soal Berikutnya'}
              </button>
            )}
          </>
        ) : (
          <>
            <div>
              <div className="text-xs font-semibold text-slate-500">Bilangan Terbentuk</div>
              <div className="mt-1 font-display text-5xl font-extrabold text-sky-600 tabular-nums">
                {totalValue}
              </div>
              <p className="mt-2 text-base font-semibold capitalize text-slate-800">
                {spellIndonesianThreeDigit(totalValue)}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 font-mono text-sm text-slate-700 tabular-nums">
              {hundreds * 100} + {tens * 10} + {ones} = {totalValue}
            </div>

            <button
              type="button"
              onClick={() =>
                speakIndonesian(
                  `${totalValue}, dibaca ${spellIndonesianThreeDigit(totalValue)}. Terdiri dari ${hundreds} ratusan, ${tens} puluhan, dan ${ones} satuan.`,
                  soundEnabled
                )
              }
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-sky-700"
            >
              <Volume2 className="h-4 w-4" aria-hidden="true" />
              <span>Bacakan Bilangan</span>
            </button>
          </>
        )}
      </div>
    </div>
  );
}

function Grade2MultModule({
  mode,
  soundEnabled,
  onCompleteSession,
  onBack,
}: Omit<Grade2MathProps, 'moduleId'>) {
  const [groups, setGroups] = useState(3);
  const [perGroup, setPerGroup] = useState(4);

  const questions = useMemo(
    () => [
      { groups: 2, perGroup: 5, options: [8, 10, 12, 15] },
      { groups: 3, perGroup: 4, options: [9, 12, 14, 16] },
      { groups: 4, perGroup: 3, options: [10, 11, 12, 15] },
      { groups: 5, perGroup: 4, options: [15, 18, 20, 24] },
      { groups: 4, perGroup: 6, options: [20, 22, 24, 28] },
    ],
    []
  );

  const [qIndex, setQIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [correctTotal, setCorrectTotal] = useState(0);
  const [finished, setFinished] = useState(false);

  if (mode === 'explore') {
    const product = groups * perGroup;
    const repeatedSum = Array.from({ length: groups }, () => perGroup).join(' + ');

    return (
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7">
          <h2 className="font-display text-lg font-bold text-slate-900">
            Keranjang Pengelompokan Perkalian
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Perkalian adalah penjumlahan berulang dari kelompok yang sama banyaknya.
          </p>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: groups }, (_, gIdx) => (
              <div
                key={gIdx}
                className="rounded-xl border border-slate-200 bg-slate-50 p-3.5"
              >
                <div className="mb-2 text-xs font-semibold text-slate-500">
                  Kotak {gIdx + 1}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {Array.from({ length: perGroup }, (_, itemIdx) => (
                    <span
                      key={itemIdx}
                      className="animate-bob-3d h-6 w-6 rounded-full border border-amber-600 bg-radial-[at_30%_30%] from-yellow-200 via-amber-400 to-amber-600 shadow-xs"
                      style={{ animationDelay: `${(itemIdx % 4) * 0.25}s` }}
                      aria-hidden="true"
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5">
          <div>
            <div className="text-xs font-semibold text-slate-500">Hubungan Tambah & Kali</div>
            <div className="mt-1 font-display text-4xl font-extrabold text-sky-600 tabular-nums">
              {groups} × {perGroup} = {product}
            </div>
            <p className="mt-2 font-mono text-sm text-slate-700 tabular-nums">
              {repeatedSum} = {product}
            </p>
          </div>

          <div className="space-y-4 border-t border-slate-200 pt-4">
            <div>
              <label
                htmlFor="mult-groups"
                className="flex justify-between text-sm font-semibold text-slate-800"
              >
                <span>Jumlah Kotak</span>
                <span className="text-sky-700 tabular-nums">{groups} kotak</span>
              </label>
              <input
                id="mult-groups"
                type="range"
                min={1}
                max={5}
                value={groups}
                onChange={(e) => setGroups(Number(e.target.value))}
                className="mt-2 h-2 w-full cursor-pointer accent-sky-600"
              />
            </div>
            <div>
              <label
                htmlFor="mult-items"
                className="flex justify-between text-sm font-semibold text-slate-800"
              >
                <span>Isi Setiap Kotak</span>
                <span className="text-sky-700 tabular-nums">{perGroup} jeruk</span>
              </label>
              <input
                id="mult-items"
                type="range"
                min={1}
                max={6}
                value={perGroup}
                onChange={(e) => setPerGroup(Number(e.target.value))}
                className="mt-2 h-2 w-full cursor-pointer accent-sky-600"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              speakIndonesian(
                `${groups} kotak dikali ${perGroup} jeruk sama dengan ${product} jeruk.`,
                soundEnabled
              )
            }
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-sky-700"
          >
            <Volume2 className="h-4 w-4" aria-hidden="true" />
            <span>Bacakan Perkalian</span>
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
  const answer = q.groups * q.perGroup;

  const choose = (opt: number) => {
    if (picked !== null) return;
    setPicked(opt);
    if (opt === answer) {
      setCorrectTotal((c) => c + 1);
      playFeedbackTone('correct', soundEnabled);
      speakIndonesian(`Benar! ${q.groups} kali ${q.perGroup} sama dengan ${answer}.`, soundEnabled);
    } else {
      playFeedbackTone('wrong', soundEnabled);
      speakIndonesian(`Jawaban yang benar adalah ${answer}.`, soundEnabled);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7">
        <div className="mb-3 text-xs font-semibold text-slate-500 tabular-nums">
          Soal {qIndex + 1} dari {questions.length}
        </div>
        <h2 className="font-display text-xl font-bold text-slate-900">
          Ada {q.groups} kotak, masing-masing berisi {q.perGroup} jeruk. Berapa jumlah seluruhnya?
        </h2>
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {Array.from({ length: q.groups }, (_, g) => (
            <div key={g} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <div className="mb-2 text-xs font-medium text-slate-500">Kotak {g + 1}</div>
              <div className="flex flex-wrap gap-1.5">
                {Array.from({ length: q.perGroup }, (_, j) => (
                  <span
                    key={j}
                    className="animate-bob-3d h-5 w-5 rounded-full border border-amber-600 bg-radial-[at_30%_30%] from-yellow-200 via-amber-400 to-amber-600 shadow-xs"
                    style={{ animationDelay: `${(j % 4) * 0.25}s` }}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="font-display text-2xl font-bold text-slate-900 tabular-nums">
            {q.groups} × {q.perGroup} = ?
          </div>
          <SpeakQuestionButton
            text={`Ada ${q.groups} kotak, masing-masing berisi ${q.perGroup} jeruk. Berapa jumlah seluruhnya?`}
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
                onCompleteSession('math-2-mult', correctTotal, questions.length);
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
