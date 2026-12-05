import { useState } from 'react';
import { BookOpen, CheckCircle2, Volume2, XCircle } from 'lucide-react';
import { STORY_LESSONS, VOCAB_QUESTIONS } from '../../data/curriculum';
import { ModuleId } from '../../types/learning';
import { calculateStars } from '../../store/progressStore';
import { playFeedbackTone, speakIndonesian } from '../../utils/audio';
import { PracticeSummaryCard, SpeakQuestionButton } from './ModuleScaffold';

interface Grade3ReadProps {
  moduleId: 'read-3-stories' | 'read-3-vocab';
  mode: 'explore' | 'practice';
  soundEnabled: boolean;
  onCompleteSession: (moduleId: ModuleId, correct: number, total: number) => void;
  onBack: () => void;
}

export function ReadGrade3({
  moduleId,
  mode,
  soundEnabled,
  onCompleteSession,
  onBack,
}: Grade3ReadProps) {
  if (moduleId === 'read-3-stories') {
    return (
      <StoriesModule
        mode={mode}
        soundEnabled={soundEnabled}
        onCompleteSession={onCompleteSession}
        onBack={onBack}
      />
    );
  }
  return (
    <VocabModule
      mode={mode}
      soundEnabled={soundEnabled}
      onCompleteSession={onCompleteSession}
      onBack={onBack}
    />
  );
}

function StoryIllustration({ src, title }: { src: string; title: string }) {
  const [imgError, setImgError] = useState(false);

  if (imgError) {
    return (
      <div className="flex aspect-[4/3] w-full flex-col items-center justify-center rounded-xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-sky-50 p-6 text-center">
        <BookOpen className="h-10 w-10 text-emerald-600" aria-hidden="true" />
        <p className="mt-2 font-display text-base font-bold text-slate-800">{title}</p>
      </div>
    );
  }

  return (
    <div className="aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100 shadow-xs">
      <img
        src={src}
        alt={`Ilustrasi 3D cerita: ${title}`}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className="animate-sway-3d h-full w-full object-cover"
      />
    </div>
  );
}

function StoriesModule({
  mode,
  soundEnabled,
  onCompleteSession,
  onBack,
}: Omit<Grade3ReadProps, 'moduleId'>) {
  const [storyIdx, setStoryIdx] = useState(0);
  const [activePara, setActivePara] = useState<number | null>(null);

  const [qIndex, setQIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [correctTotal, setCorrectTotal] = useState(0);
  const [finished, setFinished] = useState(false);

  const story = STORY_LESSONS[storyIdx];

  const switchStory = (idx: number) => {
    setStoryIdx(idx);
    setActivePara(null);
    setQIndex(0);
    setPicked(null);
    setCorrectTotal(0);
    setFinished(false);
  };

  if (mode === 'explore') {
    return (
      <div className="space-y-6">
        <div className="flex flex-wrap gap-2">
          {STORY_LESSONS.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => switchStory(idx)}
              className={`min-h-[44px] rounded-xl border px-4 py-2 text-sm font-semibold transition-colors ${
                storyIdx === idx
                  ? 'border-emerald-600 bg-emerald-600 text-white'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {s.title}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
          <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5">
            <StoryIllustration src={story.image} title={story.title} />
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
              <div className="text-xs font-semibold text-emerald-800">Pesan Moral Cerita</div>
              <p className="mt-1 text-sm font-medium text-emerald-950">{story.moral}</p>
            </div>
            <button
              type="button"
              onClick={() =>
                speakIndonesian(`${story.title}. ${story.paragraphs.join(' ')}`, soundEnabled, 0.88)
              }
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
            >
              <Volume2 className="h-4 w-4" aria-hidden="true" />
              <span>Bacakan Seluruh Cerita</span>
            </button>
          </div>

          <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7">
            <h2 className="font-display text-2xl font-bold text-slate-900">{story.title}</h2>
            <p className="text-xs text-slate-500">
              Ketuk paragraf mana saja untuk mendengarkan bacaannya.
            </p>
            <div className="space-y-3 pt-2">
              {story.paragraphs.map((para, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setActivePara(idx);
                    speakIndonesian(para, soundEnabled, 0.88);
                  }}
                  className={`block w-full rounded-xl border p-4 text-left text-base leading-relaxed transition-colors ${
                    activePara === idx
                      ? 'border-emerald-500 bg-emerald-50 text-slate-900'
                      : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-white'
                  }`}
                >
                  {para}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (finished) {
    return (
      <PracticeSummaryCard
        correctCount={correctTotal}
        totalCount={story.questions.length}
        starsEarned={calculateStars(correctTotal, story.questions.length)}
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

  const q = story.questions[qIndex];

  const pickAnswer = (optIdx: number) => {
    if (picked !== null) return;
    setPicked(optIdx);
    if (optIdx === q.correctIndex) {
      setCorrectTotal((c) => c + 1);
      playFeedbackTone('correct', soundEnabled);
      speakIndonesian('Benar! Pemahaman bacamu tepat.', soundEnabled);
    } else {
      playFeedbackTone('wrong', soundEnabled);
      speakIndonesian(`Jawaban yang benar adalah ${q.options[q.correctIndex]}.`, soundEnabled);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
      <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-6">
        <div className="flex flex-wrap gap-2">
          {STORY_LESSONS.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => switchStory(idx)}
              className={`min-h-[36px] rounded-lg border px-3 py-1 text-xs font-semibold ${
                storyIdx === idx
                  ? 'border-emerald-600 bg-emerald-600 text-white'
                  : 'border-slate-200 bg-slate-50 text-slate-700'
              }`}
            >
              Cerita {idx + 1}
            </button>
          ))}
        </div>
        <h2 className="font-display text-lg font-bold text-slate-900">{story.title}</h2>
        <div className="space-y-2 text-sm leading-relaxed text-slate-700">
          {story.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <SpeakQuestionButton
          text={`${story.title}. ${story.paragraphs.join(' ')}`}
          soundEnabled={soundEnabled}
          accent="emerald"
          label="Bacakan Cerita"
          className="w-full sm:w-auto"
        />
      </div>

      <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-xs font-semibold text-slate-500 tabular-nums">
            Pertanyaan {qIndex + 1} dari {story.questions.length}
          </div>
          <SpeakQuestionButton
            text={`${q.question} Pilihannya: ${q.options.join(', ')}.`}
            soundEnabled={soundEnabled}
            accent="emerald"
          />
        </div>
        <h3 className="font-display text-xl font-bold text-slate-900">{q.question}</h3>

        <div className="space-y-2.5">
          {q.options.map((opt, idx) => (
            <button
              key={idx}
              type="button"
              disabled={picked !== null}
              onClick={() => pickAnswer(idx)}
              className={`flex min-h-[48px] w-full items-center justify-between rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-colors ${
                picked === null
                  ? 'border-slate-200 bg-white text-slate-800 hover:border-emerald-500'
                  : idx === q.correctIndex
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                    : picked === idx
                      ? 'border-rose-400 bg-rose-50 text-rose-900'
                      : 'border-slate-200 bg-white text-slate-400'
              }`}
            >
              <span>{opt}</span>
              {picked !== null && idx === q.correctIndex && (
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" aria-hidden="true" />
              )}
              {picked === idx && idx !== q.correctIndex && (
                <XCircle className="h-4 w-4 text-rose-600 shrink-0" aria-hidden="true" />
              )}
            </button>
          ))}
        </div>

        {picked !== null && (
          <button
            type="button"
            onClick={() => {
              if (qIndex + 1 >= story.questions.length) {
                playFeedbackTone('celebrate', soundEnabled);
                onCompleteSession('read-3-stories', correctTotal, story.questions.length);
                setFinished(true);
              } else {
                setQIndex((i) => i + 1);
                setPicked(null);
              }
            }}
            className="min-h-[44px] w-full rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800"
          >
            {qIndex + 1 >= story.questions.length ? 'Lihat Hasil Latihan' : 'Pertanyaan Berikutnya'}
          </button>
        )}
      </div>
    </div>
  );
}

function VocabModule({
  mode,
  soundEnabled,
  onCompleteSession,
  onBack,
}: Omit<Grade3ReadProps, 'moduleId'>) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [qIndex, setQIndex] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [correctTotal, setCorrectTotal] = useState(0);
  const [finished, setFinished] = useState(false);

  if (mode === 'explore') {
    const item = VOCAB_QUESTIONS[selectedIdx];
    const targetAnswer = item.options[item.correctIndex];
    return (
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7">
          <h2 className="font-display text-lg font-bold text-slate-900">
            Kamus Sinonim & Antonim Kelas 3
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Sinonim adalah persamaan makna kata, sedangkan Antonim adalah lawan kata.
          </p>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {VOCAB_QUESTIONS.map((vq, idx) => (
              <button
                key={vq.word}
                type="button"
                onClick={() => {
                  setSelectedIdx(idx);
                  speakIndonesian(vq.word, soundEnabled);
                }}
                className={`min-h-[64px] rounded-xl border p-3 text-left transition-colors ${
                  selectedIdx === idx
                    ? 'border-emerald-600 bg-emerald-50'
                    : 'border-slate-200 bg-slate-50 hover:bg-white'
                }`}
              >
                <div className="text-[11px] font-semibold capitalize text-emerald-700">
                  {vq.mode}
                </div>
                <div className="mt-0.5 font-display text-lg font-bold capitalize text-slate-900">
                  {vq.word}
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5">
          <div className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
            {item.mode === 'sinonim' ? 'Sinonim (Persamaan Kata)' : 'Antonim (Lawan Kata)'}
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
            <div className="font-display text-3xl font-extrabold capitalize text-slate-900">
              {item.word} {item.mode === 'sinonim' ? '=' : '≠'}{' '}
              <span className="text-emerald-600">{targetAnswer}</span>
            </div>
            <p className="mt-2 text-sm text-slate-600">{item.meaning}</p>
          </div>
          <button
            type="button"
            onClick={() =>
              speakIndonesian(
                `${item.mode} dari kata ${item.word} adalah ${targetAnswer}. ${item.meaning}`,
                soundEnabled
              )
            }
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            <Volume2 className="h-4 w-4" aria-hidden="true" />
            <span>Bacakan Penjelasan</span>
          </button>
        </div>
      </div>
    );
  }

  if (finished) {
    return (
      <PracticeSummaryCard
        correctCount={correctTotal}
        totalCount={VOCAB_QUESTIONS.length}
        starsEarned={calculateStars(correctTotal, VOCAB_QUESTIONS.length)}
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

  const q = VOCAB_QUESTIONS[qIndex];

  const pickOption = (idx: number) => {
    if (picked !== null) return;
    setPicked(idx);
    if (idx === q.correctIndex) {
      setCorrectTotal((c) => c + 1);
      playFeedbackTone('correct', soundEnabled);
      speakIndonesian(`Benar! ${q.mode} dari ${q.word} adalah ${q.options[q.correctIndex]}.`, soundEnabled);
    } else {
      playFeedbackTone('wrong', soundEnabled);
      speakIndonesian(`Yang tepat adalah ${q.options[q.correctIndex]}.`, soundEnabled);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-7">
        <div className="mb-3 text-xs font-semibold text-slate-500 tabular-nums">
          Soal {qIndex + 1} dari {VOCAB_QUESTIONS.length}
        </div>
        <h2 className="font-display text-2xl font-bold text-slate-900">
          Apa {q.mode === 'sinonim' ? 'persamaan kata (sinonim)' : 'lawan kata (antonim)'} dari{' '}
          <span className="capitalize text-emerald-600">"{q.word}"</span>?
        </h2>
        <p className="mt-2 text-sm text-slate-600">Arti kata: {q.meaning}</p>
        <SpeakQuestionButton
          text={`Apa ${q.mode === 'sinonim' ? 'persamaan kata' : 'lawan kata'} dari ${q.word}? Arti kata: ${q.meaning}.`}
          soundEnabled={soundEnabled}
          accent="emerald"
          className="mt-5 w-full sm:w-auto"
        />
      </div>

      <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-5">
        <div className="space-y-2.5">
          {q.options.map((opt, idx) => (
            <button
              key={opt}
              type="button"
              disabled={picked !== null}
              onClick={() => pickOption(idx)}
              className={`min-h-[50px] w-full rounded-xl border px-4 py-3 text-left font-display text-lg font-bold capitalize transition-colors ${
                picked === null
                  ? 'border-slate-200 bg-white text-slate-900 hover:border-emerald-500'
                  : idx === q.correctIndex
                    ? 'border-emerald-500 bg-emerald-50 text-emerald-800'
                    : picked === idx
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
              if (qIndex + 1 >= VOCAB_QUESTIONS.length) {
                playFeedbackTone('celebrate', soundEnabled);
                onCompleteSession('read-3-vocab', correctTotal, VOCAB_QUESTIONS.length);
                setFinished(true);
              } else {
                setQIndex((i) => i + 1);
                setPicked(null);
              }
            }}
            className="min-h-[44px] w-full rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800"
          >
            {qIndex + 1 >= VOCAB_QUESTIONS.length ? 'Lihat Hasil Latihan' : 'Soal Berikutnya'}
          </button>
        )}
      </div>
    </div>
  );
}
