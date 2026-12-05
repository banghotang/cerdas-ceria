import { useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2, RotateCcw, Volume2, XCircle } from 'lucide-react';
import { DIGRAPH_ITEMS, SENTENCE_LESSONS } from '../../data/curriculum';
import { ModuleId } from '../../types/learning';
import { calculateStars } from '../../store/progressStore';
import { playFeedbackTone, speakIndonesian } from '../../utils/audio';
import { PracticeSummaryCard, SpeakQuestionButton } from './ModuleScaffold';
import { Letter3DArtwork, pickLetterPalette } from './LetterBlock3D';

interface Grade2ReadProps {
  moduleId: 'read-2-sentences' | 'read-2-digraphs';
  mode: 'explore' | 'practice';
  soundEnabled: boolean;
  onCompleteSession: (moduleId: ModuleId, correct: number, total: number) => void;
  onBack: () => void;
}

export function ReadGrade2({
  moduleId,
  mode,
  soundEnabled,
  onCompleteSession,
  onBack,
}: Grade2ReadProps) {
  if (moduleId === 'read-2-sentences') {
    return (
      <SentencesModule
        mode={mode}
        soundEnabled={soundEnabled}
        onCompleteSession={onCompleteSession}
        onBack={onBack}
      />
    );
  }
  return (
    <DigraphsModule
      mode={mode}
      soundEnabled={soundEnabled}
      onCompleteSession={onCompleteSession}
      onBack={onBack}
    />
  );
}

function SentencesModule({
  mode,
  soundEnabled,
  onCompleteSession,
  onBack,
}: Omit<Grade2ReadProps, 'moduleId'>) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [activeWordIdx, setActiveWordIdx] = useState<number | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const scramblePool = useMemo(
    () => [
      { target: ['Ibu', 'memasak', 'nasi', 'goreng'], scrambled: ['goreng', 'Ibu', 'nasi', 'memasak'] },
      { target: ['Budi', 'membaca', 'buku', 'cerita'], scrambled: ['buku', 'cerita', 'Budi', 'membaca'] },
      { target: ['Kucing', 'putih', 'minum', 'susu'], scrambled: ['minum', 'Kucing', 'susu', 'putih'] },
      { target: ['Adik', 'menyiram', 'bunga', 'mawar'], scrambled: ['bunga', 'Adik', 'mawar', 'menyiram'] },
      { target: ['Kami', 'bermain', 'bola', 'bersama'], scrambled: ['bola', 'bersama', 'Kami', 'bermain'] },
    ],
    []
  );

  const [qIndex, setQIndex] = useState(0);
  const [builtWords, setBuiltWords] = useState<number[]>([]);
  const [feedback, setFeedback] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [correctTotal, setCorrectTotal] = useState(0);
  const [finished, setFinished] = useState(false);

  const currentLesson = SENTENCE_LESSONS[selectedIdx];

  const readWordByWord = () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    const words = currentLesson.words;
    let idx = 0;

    const step = () => {
      if (idx >= words.length) {
        setActiveWordIdx(null);
        return;
      }
      setActiveWordIdx(idx);
      speakIndonesian(words[idx], soundEnabled, 0.85, () => {
        idx += 1;
        timerRef.current = window.setTimeout(step, 260);
      });
    };
    step();
  };

  if (mode === 'explore') {
    return (
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7">
          <h2 className="font-display text-lg font-bold text-slate-900">
            Pembaca Kalimat Interaktif
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Ketuk kata mana saja untuk mendengar suaranya, atau putar bacaan kata demi kata.
          </p>

          <div className="mt-6 flex flex-wrap gap-3 rounded-xl border border-slate-200 bg-slate-50 p-6">
            {currentLesson.words.map((word, idx) => (
              <button
                key={`${currentLesson.id}-${idx}`}
                type="button"
                onClick={() => {
                  setActiveWordIdx(idx);
                  speakIndonesian(word, soundEnabled, 0.85);
                }}
                className={`min-h-[54px] rounded-xl border px-4 py-2 font-display text-2xl font-bold transition-all ${
                  activeWordIdx === idx
                    ? 'border-emerald-600 bg-emerald-600 text-white shadow-xs scale-[1.03]'
                    : 'border-slate-200 bg-white text-slate-900 hover:border-emerald-400'
                }`}
              >
                {word}
              </button>
            ))}
          </div>

          <p className="mt-4 text-sm text-slate-600">{currentLesson.meaning}</p>

          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={readWordByWord}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
            >
              <Volume2 className="h-4 w-4" aria-hidden="true" />
              <span>Baca Kata demi Kata</span>
            </button>
            <button
              type="button"
              onClick={() => speakIndonesian(currentLesson.words.join(' '), soundEnabled, 0.9)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              <span>Baca Kalimat Utuh</span>
            </button>
          </div>
        </div>

        <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5">
          <h3 className="font-display text-base font-bold text-slate-900">
            Daftar Kalimat Latihan
          </h3>
          <div className="space-y-2">
            {SENTENCE_LESSONS.map((lesson, idx) => (
              <button
                key={lesson.id}
                type="button"
                onClick={() => {
                  setSelectedIdx(idx);
                  setActiveWordIdx(null);
                }}
                className={`flex min-h-[44px] w-full items-center justify-between rounded-xl border px-4 py-2.5 text-left text-sm font-medium transition-colors ${
                  selectedIdx === idx
                    ? 'border-emerald-600 bg-emerald-50 text-emerald-900'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span>{lesson.words.join(' ')}</span>
                <span className="font-mono text-xs text-slate-400 tabular-nums">#{idx + 1}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (finished) {
    return (
      <PracticeSummaryCard
        correctCount={correctTotal}
        totalCount={scramblePool.length}
        starsEarned={calculateStars(correctTotal, scramblePool.length)}
        accent="emerald"
        onRetry={() => {
          setQIndex(0);
          setBuiltWords([]);
          setFeedback('idle');
          setCorrectTotal(0);
          setFinished(false);
        }}
        onBack={onBack}
      />
    );
  }

  const q = scramblePool[qIndex];

  const toggleWordFromPool = (poolIdx: number) => {
    if (feedback !== 'idle') return;
    playFeedbackTone('tap', soundEnabled);
    if (builtWords.includes(poolIdx)) {
      setBuiltWords((prev) => prev.filter((i) => i !== poolIdx));
    } else {
      setBuiltWords((prev) => [...prev, poolIdx]);
    }
  };

  const checkSentence = () => {
    const userSentence = builtWords.map((i) => q.scrambled[i]).join(' ');
    const targetSentence = q.target.join(' ');
    const isRight = userSentence === targetSentence;
    setFeedback(isRight ? 'correct' : 'wrong');
    if (isRight) {
      setCorrectTotal((c) => c + 1);
      playFeedbackTone('correct', soundEnabled);
      speakIndonesian(`Benar! ${targetSentence}.`, soundEnabled);
    } else {
      playFeedbackTone('wrong', soundEnabled);
      speakIndonesian(`Susunan yang benar adalah ${targetSentence}.`, soundEnabled);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7">
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-500 tabular-nums">
            Soal {qIndex + 1} dari {scramblePool.length}
          </span>
          {feedback === 'idle' && builtWords.length > 0 && (
            <button
              type="button"
              onClick={() => setBuiltWords([])}
              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-800"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Kosongkan</span>
            </button>
          )}
        </div>

        <h2 className="font-display text-xl font-bold text-slate-900">
          Susun kata-kata acak berikut menjadi kalimat yang benar:
        </h2>

        <div className="mt-5 min-h-[84px] rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 p-4 flex flex-wrap items-center gap-2.5">
          {builtWords.length === 0 ? (
            <span className="text-sm text-slate-400">Ketuk kata di sebelah kanan untuk menyusun kalimat...</span>
          ) : (
            builtWords.map((poolIdx) => (
              <button
                key={`placed-${poolIdx}`}
                type="button"
                disabled={feedback !== 'idle'}
                onClick={() => toggleWordFromPool(poolIdx)}
                className="min-h-[44px] rounded-xl border border-emerald-600 bg-emerald-600 px-4 py-2 font-display text-lg font-bold text-white"
              >
                {q.scrambled[poolIdx]}
              </button>
            ))
          )}
        </div>
      </div>

      <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-sm font-semibold text-slate-800">Pilihan Kata</div>
          <SpeakQuestionButton
            text={`Susun kata-kata acak berikut menjadi kalimat yang benar. Pilihan katanya adalah: ${q.scrambled.join(', ')}.`}
            soundEnabled={soundEnabled}
            accent="emerald"
          />
        </div>
        <div className="flex flex-wrap gap-2.5">
          {q.scrambled.map((word, idx) => {
            const used = builtWords.includes(idx);
            return (
              <button
                key={`pool-${idx}`}
                type="button"
                disabled={used || feedback !== 'idle'}
                onClick={() => toggleWordFromPool(idx)}
                className={`min-h-[44px] rounded-xl border px-4 py-2 font-display text-lg font-bold transition-colors ${
                  used
                    ? 'border-slate-200 bg-slate-100 text-slate-400'
                    : 'border-slate-300 bg-white text-slate-900 hover:border-emerald-500'
                }`}
              >
                {word}
              </button>
            );
          })}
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
                ? `Hebat! "${q.target.join(' ')}" adalah kalimat yang tepat.`
                : `Kalimat yang benar adalah: "${q.target.join(' ')}".`}
            </span>
          </div>
        )}

        {feedback === 'idle' ? (
          <button
            type="button"
            disabled={builtWords.length !== q.target.length}
            onClick={checkSentence}
            className="min-h-[44px] w-full rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500"
          >
            Periksa Susunan
          </button>
        ) : (
          <button
            type="button"
            onClick={() => {
              if (qIndex + 1 >= scramblePool.length) {
                playFeedbackTone('celebrate', soundEnabled);
                onCompleteSession('read-2-sentences', correctTotal, scramblePool.length);
                setFinished(true);
              } else {
                setQIndex((i) => i + 1);
                setBuiltWords([]);
                setFeedback('idle');
              }
            }}
            className="min-h-[44px] w-full rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800"
          >
            {qIndex + 1 >= scramblePool.length ? 'Lihat Hasil Latihan' : 'Soal Berikutnya'}
          </button>
        )}
      </div>
    </div>
  );
}

function DigraphsModule({
  mode,
  soundEnabled,
  onCompleteSession,
  onBack,
}: Omit<Grade2ReadProps, 'moduleId'>) {
  const [filter, setFilter] = useState<'all' | 'ng' | 'ny' | 'sy' | 'kh'>('all');
  const [selected, setSelected] = useState(DIGRAPH_ITEMS[0]);

  const quizItems = useMemo(
    () => [
      { before: 'bu', after: 'a', answer: 'ng', full: 'bunga', clue: 'Bagian tanaman yang indah dan harum.' },
      { before: 'se', after: 'um', answer: 'ny', full: 'senyum', clue: 'Ekspresi wajah saat gembira.' },
      { before: 'kuci', after: '', answer: 'ng', full: 'kucing', clue: 'Hewan peliharaan yang suka mengeong.' },
      { before: '', after: 'ukur', answer: 'sy', full: 'syukur', clue: 'Rasa berterima kasih atas nikmat.' },
      { before: 'a', after: 'ir', answer: 'kh', full: 'akhir', clue: 'Bagian paling ujung dari suatu cerita.' },
    ],
    []
  );

  const [qIndex, setQIndex] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [correctTotal, setCorrectTotal] = useState(0);
  const [finished, setFinished] = useState(false);

  const filtered =
    filter === 'all' ? DIGRAPH_ITEMS : DIGRAPH_ITEMS.filter((item) => item.digraph === filter);

  if (mode === 'explore') {
    return (
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                Kartu Kata Gabungan Konsonan
              </h2>
              <p className="text-sm text-slate-600">
                Ketuk kartu untuk mendengarkan cara membaca bunyi ng, ny, sy, dan kh.
              </p>
            </div>
            <div className="flex gap-1 rounded-xl border border-slate-200 bg-slate-100 p-1">
              {(['all', 'ng', 'ny', 'sy', 'kh'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`min-h-[34px] rounded-lg px-2.5 text-xs font-bold ${
                    filter === tab ? 'bg-white text-emerald-700 shadow-xs' : 'text-slate-600'
                  }`}
                >
                  {tab === 'all' ? 'Semua' : tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {filtered.map((item) => (
              <button
                key={item.word}
                type="button"
                onClick={() => {
                  setSelected(item);
                  speakIndonesian(item.word, soundEnabled, 0.85);
                }}
                className={`min-h-[76px] rounded-xl border p-3.5 text-left transition-all ${
                  selected.word === item.word
                    ? 'border-emerald-600 bg-emerald-50'
                    : 'border-slate-200 bg-slate-50 hover:bg-white'
                }`}
              >
                <div className="text-xs font-semibold text-emerald-700">Bunyi "{item.digraph}"</div>
                <div className="mt-1 font-display text-xl font-bold text-slate-900">
                  {item.word}
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5">
          <div>
            <div className="text-xs font-semibold text-slate-500">Pemenggalan Suku Kata</div>
            <div className="mt-2 flex flex-wrap gap-2.5">
              {selected.syllables.map((syl, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => speakIndonesian(syl, soundEnabled, 0.8)}
                  className="flex min-h-[64px] items-center justify-center rounded-2xl border border-emerald-200 bg-gradient-to-b from-emerald-50 to-emerald-100 px-3 py-1 shadow-[0_4px_0_0_#6ee7b7] hover:-translate-y-0.5 transition-transform"
                >
                  <Letter3DArtwork text={syl} palette={pickLetterPalette(idx)} size="sm" delaySeconds={idx * 0.25} />
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="font-display text-2xl font-extrabold text-slate-900">{selected.word}</div>
            <p className="mt-1 text-sm text-slate-600">{selected.clue}</p>
          </div>

          <button
            type="button"
            onClick={() =>
              speakIndonesian(`${selected.word}. ${selected.clue}`, soundEnabled, 0.88)
            }
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            <Volume2 className="h-4 w-4" aria-hidden="true" />
            <span>Bacakan Kata</span>
          </button>
        </div>
      </div>
    );
  }

  if (finished) {
    return (
      <PracticeSummaryCard
        correctCount={correctTotal}
        totalCount={quizItems.length}
        starsEarned={calculateStars(correctTotal, quizItems.length)}
        accent="emerald"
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

  const q = quizItems[qIndex];

  const pickDigraph = (choice: string) => {
    if (picked !== null) return;
    setPicked(choice);
    if (choice === q.answer) {
      setCorrectTotal((c) => c + 1);
      playFeedbackTone('correct', soundEnabled);
      speakIndonesian(`Benar! Kata lengkapnya adalah ${q.full}.`, soundEnabled);
    } else {
      playFeedbackTone('wrong', soundEnabled);
      speakIndonesian(`Yang benar adalah ${q.answer}, membentuk kata ${q.full}.`, soundEnabled);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7">
        <div className="mb-3 text-xs font-semibold text-slate-500 tabular-nums">
          Soal {qIndex + 1} dari {quizItems.length}
        </div>
        <h2 className="font-display text-xl font-bold text-slate-900">
          Lengkapi kata dengan gabungan konsonan yang tepat:
        </h2>
        <p className="mt-1 text-sm text-slate-600">Petunjuk: {q.clue}</p>

        <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-8 text-center font-display text-4xl font-extrabold tracking-wide text-slate-900">
          {q.before}
          <span className="mx-1 rounded-lg border-2 border-dashed border-emerald-500 bg-white px-3 py-1 text-emerald-700">
            {picked ?? '___'}
          </span>
          {q.after}
        </div>
      </div>

      <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-sm font-semibold text-slate-800">Pilih Gabungan Huruf</div>
          <SpeakQuestionButton
            text={`Lengkapi kata dengan gabungan konsonan yang tepat. Petunjuknya: ${q.clue}.`}
            soundEnabled={soundEnabled}
            accent="emerald"
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          {['ng', 'ny', 'sy', 'kh'].map((opt, idx) => (
            <button
              key={opt}
              type="button"
              disabled={picked !== null}
              onClick={() => pickDigraph(opt)}
              className={`flex min-h-[76px] items-center justify-center rounded-2xl border transition-all ${
                picked === null
                  ? 'border-slate-200 bg-gradient-to-b from-white to-slate-50 shadow-[0_5px_0_0_rgba(148,163,184,0.3)] hover:-translate-y-0.5 hover:border-emerald-500'
                  : opt === q.answer
                    ? 'border-emerald-500 bg-emerald-50 shadow-[0_4px_0_0_#10b981]'
                    : picked === opt
                      ? 'border-rose-400 bg-rose-50'
                      : 'border-slate-200 bg-white opacity-50'
              }`}
            >
              <Letter3DArtwork
                text={opt}
                palette={picked !== null && opt === q.answer ? 'emerald' : pickLetterPalette(idx)}
                size="md"
                delaySeconds={idx * 0.25}
              />
            </button>
          ))}
        </div>

        {picked !== null && (
          <button
            type="button"
            onClick={() => {
              if (qIndex + 1 >= quizItems.length) {
                playFeedbackTone('celebrate', soundEnabled);
                onCompleteSession('read-2-digraphs', correctTotal, quizItems.length);
                setFinished(true);
              } else {
                setQIndex((i) => i + 1);
                setPicked(null);
              }
            }}
            className="min-h-[44px] w-full rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800"
          >
            {qIndex + 1 >= quizItems.length ? 'Lihat Hasil Latihan' : 'Soal Berikutnya'}
          </button>
        )}
      </div>
    </div>
  );
}
