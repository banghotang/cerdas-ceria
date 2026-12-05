import { useMemo, useState } from 'react';
import { CheckCircle2, Volume2, XCircle } from 'lucide-react';
import { ALPHABET_DATA, SYLLABLE_WORDS } from '../../data/curriculum';
import { ModuleId } from '../../types/learning';
import { calculateStars } from '../../store/progressStore';
import { playFeedbackTone, speakIndonesian } from '../../utils/audio';
import { PracticeSummaryCard, SpeakQuestionButton } from './ModuleScaffold';
import { Letter3DArtwork, LetterBlockButton, pickLetterPalette } from './LetterBlock3D';

interface Grade1ReadProps {
  moduleId: 'read-1-letters' | 'read-1-syllables';
  mode: 'explore' | 'practice';
  soundEnabled: boolean;
  onCompleteSession: (moduleId: ModuleId, correct: number, total: number) => void;
  onBack: () => void;
}

export function ReadGrade1({
  moduleId,
  mode,
  soundEnabled,
  onCompleteSession,
  onBack,
}: Grade1ReadProps) {
  if (moduleId === 'read-1-letters') {
    return (
      <LettersModule
        mode={mode}
        soundEnabled={soundEnabled}
        onCompleteSession={onCompleteSession}
        onBack={onBack}
      />
    );
  }
  return (
    <SyllablesModule
      mode={mode}
      soundEnabled={soundEnabled}
      onCompleteSession={onCompleteSession}
      onBack={onBack}
    />
  );
}

function LettersModule({
  mode,
  soundEnabled,
  onCompleteSession,
  onBack,
}: Omit<Grade1ReadProps, 'moduleId'>) {
  const [filter, setFilter] = useState<'all' | 'vowel'>('all');
  const [activeLetter, setActiveLetter] = useState(ALPHABET_DATA[0]);
  const [isHopping, setIsHopping] = useState(false);

  const triggerHop = () => {
    setIsHopping(false);
    window.requestAnimationFrame(() => {
      setIsHopping(true);
    });
    window.setTimeout(() => setIsHopping(false), 720);
  };

  const questions = useMemo(
    () => [
      { target: 'A', word: 'Apel', options: ['A', 'E', 'O', 'U'] },
      { target: 'B', word: 'Buku', options: ['D', 'B', 'P', 'R'] },
      { target: 'G', word: 'Gajah', options: ['C', 'G', 'J', 'K'] },
      { target: 'M', word: 'Mata', options: ['M', 'N', 'W', 'H'] },
      { target: 'S', word: 'Susu', options: ['Z', 'C', 'S', 'T'] },
    ],
    []
  );

  const [qIndex, setQIndex] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [correctTotal, setCorrectTotal] = useState(0);
  const [finished, setFinished] = useState(false);

  const visibleLetters =
    filter === 'vowel' ? ALPHABET_DATA.filter((item) => item.isVowel) : ALPHABET_DATA;

  if (mode === 'explore') {
    return (
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900">
                Papan Alfabet A – Z
              </h2>
              <p className="text-sm text-slate-600">
                Ketuk huruf untuk mendengar pelafalan dan contoh kata.
              </p>
            </div>
            <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => setFilter('all')}
                className={`min-h-[36px] rounded-lg px-3 py-1 text-xs font-semibold transition-colors ${
                  filter === 'all' ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-600'
                }`}
              >
                Semua (26)
              </button>
              <button
                type="button"
                onClick={() => setFilter('vowel')}
                className={`min-h-[36px] rounded-lg px-3 py-1 text-xs font-semibold transition-colors ${
                  filter === 'vowel' ? 'bg-white text-emerald-700 shadow-xs' : 'text-slate-600'
                }`}
              >
                Vokal (A, I, U, E, O)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-2.5 sm:grid-cols-6">
            {visibleLetters.map((item, idx) => {
              const isSelected = activeLetter.letter === item.letter;
              return (
                <LetterBlockButton
                  key={item.letter}
                  letter={item.letter}
                  subLabel={item.letter.toLowerCase()}
                  palette={pickLetterPalette(idx, item.isVowel)}
                  selected={isSelected}
                  delaySeconds={(idx % 6) * 0.25}
                  ariaLabel={`Huruf ${item.letter}, contoh ${item.word}`}
                  onClick={() => {
                    setActiveLetter(item);
                    triggerHop();
                    playFeedbackTone('tap', soundEnabled);
                    speakIndonesian(`Huruf ${item.letter}. ${item.word}.`, soundEnabled);
                  }}
                />
              );
            })}
          </div>
        </div>

        <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">
              {activeLetter.isVowel ? 'Huruf Vokal (Bunyi Hidup)' : 'Huruf Konsonan (Bunyi Mati)'}
            </span>
            <span className="text-xs font-medium text-emerald-700">Ketuk huruf 3D</span>
          </div>

          <div className="flex flex-col items-center gap-4 rounded-2xl border border-slate-200 bg-gradient-to-b from-slate-50 to-emerald-50/40 p-5 sm:flex-row">
            <button
              type="button"
              onClick={() => {
                triggerHop();
                playFeedbackTone('tap', soundEnabled);
                speakIndonesian(`Huruf ${activeLetter.letter}. ${activeLetter.word}.`, soundEnabled);
              }}
              aria-label={`Putar dan ucapkan huruf ${activeLetter.letter}`}
              className="flex shrink-0 cursor-pointer items-center justify-center rounded-2xl p-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
            >
              <Letter3DArtwork
                text={activeLetter.letter}
                palette={activeLetter.isVowel ? 'amber' : 'emerald'}
                size="lg"
                hopping={isHopping}
              />
            </button>
            <div className="text-center sm:text-left">
              <div className="font-display text-3xl font-extrabold text-slate-900">
                {activeLetter.word}
              </div>
              <div className="mt-1 font-mono text-sm font-semibold text-emerald-700">
                {activeLetter.syllables}
              </div>
              <div className="mt-1 text-xs text-slate-500">
                Huruf kecil: <strong className="font-display text-sm text-slate-800">{activeLetter.letter.toLowerCase()}</strong>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <div className="text-xs font-semibold text-slate-500">Contoh Kalimat</div>
            <p className="mt-1 text-base font-medium text-slate-800">{activeLetter.sentence}</p>
          </div>

          <button
            type="button"
            onClick={() =>
              speakIndonesian(
                `Huruf ${activeLetter.letter}. ${activeLetter.word}. ${activeLetter.sentence}`,
                soundEnabled
              )
            }
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            <Volume2 className="h-4 w-4" aria-hidden="true" />
            <span>Bacakan Huruf & Kalimat</span>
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

  const q = questions[qIndex];

  const pickOption = (opt: string) => {
    if (picked !== null) return;
    setPicked(opt);
    if (opt === q.target) {
      setCorrectTotal((c) => c + 1);
      playFeedbackTone('correct', soundEnabled);
      speakIndonesian(`Benar! Kata ${q.word} diawali huruf ${q.target}.`, soundEnabled);
    } else {
      playFeedbackTone('wrong', soundEnabled);
      speakIndonesian(`Kata ${q.word} diawali huruf ${q.target}.`, soundEnabled);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7">
        <div className="mb-3 text-xs font-semibold text-slate-500 tabular-nums">
          Soal {qIndex + 1} dari {questions.length}
        </div>
        <h2 className="font-display text-2xl font-bold text-slate-900">
          Huruf apakah yang mengawali kata{' '}
          <span className="text-emerald-600">
            _
            {q.word.slice(1)}
          </span>
          ?
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          Kata lengkapnya adalah <strong>{q.word}</strong>. Dengarkan bunyi awalnya lalu pilih huruf yang tepat.
        </p>

        <SpeakQuestionButton
          text={`Huruf apakah yang mengawali kata ${q.word}?`}
          soundEnabled={soundEnabled}
          accent="emerald"
          label={`Bacakan Soal (${q.word})`}
          className="mt-5 w-full sm:w-auto"
        />
      </div>

      <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5">
        <div className="text-sm font-semibold text-slate-800">Pilih Huruf Awal</div>
        <div className="grid grid-cols-2 gap-3">
          {q.options.map((opt, idx) => (
            <button
              key={opt}
              type="button"
              disabled={picked !== null}
              onClick={() => pickOption(opt)}
              className={`flex min-h-[82px] items-center justify-center rounded-2xl border transition-all ${
                picked === null
                  ? 'border-slate-200 bg-gradient-to-b from-white to-slate-50 shadow-[0_5px_0_0_rgba(148,163,184,0.3)] hover:-translate-y-0.5 hover:border-emerald-500'
                  : opt === q.target
                    ? 'border-emerald-500 bg-emerald-50 shadow-[0_4px_0_0_#10b981]'
                    : picked === opt
                      ? 'border-rose-400 bg-rose-50'
                      : 'border-slate-200 bg-white opacity-50'
              }`}
            >
              <Letter3DArtwork
                text={opt}
                palette={picked !== null && opt === q.target ? 'emerald' : pickLetterPalette(idx)}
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
              if (qIndex + 1 >= questions.length) {
                playFeedbackTone('celebrate', soundEnabled);
                onCompleteSession('read-1-letters', correctTotal, questions.length);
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

function SyllablesModule({
  mode,
  soundEnabled,
  onCompleteSession,
  onBack,
}: Omit<Grade1ReadProps, 'moduleId'>) {
  const consonants = ['b', 'c', 'd', 'k', 'm', 'p', 's', 't'];
  const vowels = ['a', 'i', 'u', 'e', 'o'];

  const [cons, setCons] = useState('b');
  const [vow, setVow] = useState('a');
  const [activeWord, setActiveWord] = useState(SYLLABLE_WORDS[0]);

  const questions = useMemo(
    () => [
      { word: 'bola', part1: 'bo', answer: 'la', clue: 'Benda bulat untuk bermain di lapangan.', options: ['la', 'ku', 'pi', 'ta'] },
      { word: 'buku', part1: 'bu', answer: 'ku', clue: 'Tempat membaca cerita dan ilmu.', options: ['na', 'ku', 'sa', 'ti'] },
      { word: 'mata', part1: 'ma', answer: 'ta', clue: 'Pancaindra untuk melihat.', options: ['ju', 'ki', 'ta', 'pu'] },
      { word: 'topi', part1: 'to', answer: 'pi', clue: 'Dipakai di kepala agar tidak kepanasan.', options: ['pi', 'du', 'ja', 'ro'] },
      { word: 'sapu', part1: 'sa', answer: 'pu', clue: 'Alat untuk membersihkan lantai rumah.', options: ['ki', 'pu', 'ba', 'ti'] },
    ],
    []
  );

  const [qIndex, setQIndex] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [correctTotal, setCorrectTotal] = useState(0);
  const [finished, setFinished] = useState(false);

  if (mode === 'explore') {
    const syllable = `${cons}${vow}`;
    return (
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">
              Mesin Gabung Suku Kata
            </h2>
            <p className="text-sm text-slate-600">
              Pilih satu huruf konsonan dan satu huruf vokal untuk membentuk bunyi suku kata.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-slate-200 bg-white shadow-xs">
              <Letter3DArtwork text={cons} palette="sky" size="md" delaySeconds={0} />
            </div>
            <span className="font-display text-2xl font-bold text-slate-400">+</span>
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-slate-200 bg-white shadow-xs">
              <Letter3DArtwork text={vow} palette="amber" size="md" delaySeconds={0.35} />
            </div>
            <span className="font-display text-2xl font-bold text-slate-400">=</span>
            <button
              type="button"
              onClick={() => speakIndonesian(syllable, soundEnabled, 0.85)}
              className="flex min-h-[84px] items-center gap-2 rounded-2xl border border-emerald-500 bg-gradient-to-b from-emerald-50 to-emerald-100 px-5 shadow-[0_5px_0_0_#059669] transition-transform active:translate-y-1"
            >
              <Letter3DArtwork text={syllable} palette="emerald" size="md" delaySeconds={0.15} />
              <Volume2 className="h-5 w-5 text-emerald-700" aria-hidden="true" />
            </button>
          </div>

          <div className="space-y-3">
            <div className="text-xs font-semibold text-slate-500">Pilih Konsonan 3D</div>
            <div className="grid grid-cols-4 gap-2.5">
              {consonants.map((c, idx) => (
                <LetterBlockButton
                  key={c}
                  letter={c}
                  palette={pickLetterPalette(idx)}
                  selected={cons === c}
                  delaySeconds={idx * 0.2}
                  onClick={() => {
                    setCons(c);
                    playFeedbackTone('tap', soundEnabled);
                    speakIndonesian(`${c}${vow}`, soundEnabled, 0.85);
                  }}
                />
              ))}
            </div>

            <div className="pt-2 text-xs font-semibold text-slate-500">Pilih Vokal 3D</div>
            <div className="grid grid-cols-5 gap-2.5">
              {vowels.map((v, idx) => (
                <LetterBlockButton
                  key={v}
                  letter={v}
                  palette="amber"
                  selected={vow === v}
                  delaySeconds={idx * 0.22}
                  onClick={() => {
                    setVow(v);
                    playFeedbackTone('tap', soundEnabled);
                    speakIndonesian(`${cons}${v}`, soundEnabled, 0.85);
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5">
          <div>
            <h3 className="font-display text-lg font-bold text-slate-900">
              Gabungkan Dua Suku Kata
            </h3>
            <p className="text-sm text-slate-600">
              Ketuk kata di bawah ini untuk mendengarkan pemenggalan suku katanya.
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-center">
            <div className="flex items-center justify-center gap-2 font-display text-3xl font-extrabold">
              <span className="rounded-lg bg-white px-3 py-1 text-emerald-700 border border-slate-200">
                {activeWord.part1}
              </span>
              <span className="text-slate-400">+</span>
              <span className="rounded-lg bg-white px-3 py-1 text-sky-700 border border-slate-200">
                {activeWord.part2}
              </span>
              <span className="text-slate-400">=</span>
              <span className="text-slate-900">{activeWord.word}</span>
            </div>
            <p className="mt-2 text-xs text-slate-600">{activeWord.meaning}</p>
            <button
              type="button"
              onClick={() =>
                speakIndonesian(`${activeWord.part1}, ${activeWord.part2}, ${activeWord.word}`, soundEnabled, 0.8)
              }
              className="mt-3 inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
            >
              <Volume2 className="h-4 w-4" aria-hidden="true" />
              <span>Eja Kata "{activeWord.word}"</span>
            </button>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {SYLLABLE_WORDS.map((item) => (
              <button
                key={item.word}
                type="button"
                onClick={() => {
                  setActiveWord(item);
                  speakIndonesian(`${item.part1}, ${item.part2}, ${item.word}`, soundEnabled, 0.82);
                }}
                className={`min-h-[42px] rounded-xl border px-2 py-1.5 text-sm font-semibold transition-colors ${
                  activeWord.word === item.word
                    ? 'border-emerald-600 bg-emerald-50 text-emerald-900'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                {item.word}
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
        totalCount={questions.length}
        starsEarned={calculateStars(correctTotal, questions.length)}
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

  const q = questions[qIndex];

  const pickSyllable = (opt: string) => {
    if (picked !== null) return;
    setPicked(opt);
    if (opt === q.answer) {
      setCorrectTotal((c) => c + 1);
      playFeedbackTone('correct', soundEnabled);
      speakIndonesian(`Benar! ${q.part1} dan ${q.answer} menjadi ${q.word}.`, soundEnabled);
    } else {
      playFeedbackTone('wrong', soundEnabled);
      speakIndonesian(`Yang tepat adalah ${q.answer}, sehingga menjadi ${q.word}.`, soundEnabled);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7">
        <div className="mb-3 text-xs font-semibold text-slate-500 tabular-nums">
          Soal {qIndex + 1} dari {questions.length}
        </div>
        <h2 className="font-display text-xl font-bold text-slate-900">
          Lengkapi suku kata yang hilang:
        </h2>
        <p className="mt-1 text-sm text-slate-600">Petunjuk: {q.clue}</p>

        <div className="mt-6 flex items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-6">
          <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-slate-200 bg-white shadow-xs">
            <Letter3DArtwork text={q.part1} palette="emerald" size="md" delaySeconds={0} />
          </div>
          <span className="font-display text-2xl font-bold text-slate-400">+</span>
          <div className="flex h-20 w-20 items-center justify-center rounded-2xl border-2 border-dashed border-emerald-400 bg-white">
            {picked ? (
              <Letter3DArtwork text={picked} palette={picked === q.answer ? 'emerald' : 'rose'} size="md" delaySeconds={0.2} />
            ) : (
              <span className="font-display text-3xl font-bold text-slate-400">?</span>
            )}
          </div>
        </div>
      </div>

      <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-sm font-semibold text-slate-800">Pilih Suku Kata Pelengkap</div>
          <SpeakQuestionButton
            text={`Lengkapi suku kata yang hilang. Petunjuknya: ${q.clue}. Suku kata pertama adalah ${q.part1}.`}
            soundEnabled={soundEnabled}
            accent="emerald"
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          {q.options.map((opt, idx) => (
            <button
              key={opt}
              type="button"
              disabled={picked !== null}
              onClick={() => pickSyllable(opt)}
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
          <div className="space-y-3">
            <div
              className={`flex items-center gap-2 rounded-xl border p-3 text-sm font-medium ${
                picked === q.answer
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                  : 'border-amber-200 bg-amber-50 text-amber-900'
              }`}
            >
              {picked === q.answer ? (
                <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" aria-hidden="true" />
              ) : (
                <XCircle className="h-5 w-5 text-amber-600 shrink-0" aria-hidden="true" />
              )}
              <span>Kata lengkapnya adalah <strong>{q.word}</strong>.</span>
            </div>
            <button
              type="button"
              onClick={() => {
                if (qIndex + 1 >= questions.length) {
                  playFeedbackTone('celebrate', soundEnabled);
                  onCompleteSession('read-1-syllables', correctTotal, questions.length);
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
          </div>
        )}
      </div>
    </div>
  );
}
