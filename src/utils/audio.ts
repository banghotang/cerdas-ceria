let audioCtx: AudioContext | null = null;
let cachedIndonesianVoice: SpeechSynthesisVoice | null = null;
let voicesInitialized = false;
let activeUtterance: SpeechSynthesisUtterance | null = null;
let speechQueueTimer: number | null = null;
let speechSessionId = 0;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function scoreIndonesianVoice(voice: SpeechSynthesisVoice): number {
  const lang = (voice.lang || '').toLowerCase().replace('_', '-');
  const name = (voice.name || '').toLowerCase();

  let score = 0;
  if (lang === 'id-id') score += 100;
  else if (lang.startsWith('id') || lang.startsWith('ind')) score += 80;

  if (
    name.includes('indonesia') ||
    name.includes('bahasa') ||
    name.includes('gadis') ||
    name.includes('ardi') ||
    name.includes('damayanti')
  ) {
    score += 40;
  }

  if (score === 0) return 0;

  if (name.includes('google') || name.includes('microsoft') || name.includes('natural')) {
    score += 15;
  }
  if (voice.localService) {
    score += 5;
  }
  return score;
}

export function refreshIndonesianVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return null;
  }
  try {
    const voices = window.speechSynthesis.getVoices();
    if (!voices || voices.length === 0) return cachedIndonesianVoice;

    let bestVoice: SpeechSynthesisVoice | null = null;
    let bestScore = 0;

    for (const v of voices) {
      const s = scoreIndonesianVoice(v);
      if (s > bestScore) {
        bestScore = s;
        bestVoice = v;
      }
    }

    cachedIndonesianVoice = bestVoice;
    return bestVoice;
  } catch {
    return cachedIndonesianVoice;
  }
}

function ensureVoiceListener(): void {
  if (voicesInitialized || typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return;
  }
  voicesInitialized = true;
  refreshIndonesianVoice();
  try {
    window.speechSynthesis.addEventListener('voiceschanged', () => {
      refreshIndonesianVoice();
    });
  } catch {
    // Safari fallback where addEventListener may not be supported on speechSynthesis
    const prev = window.speechSynthesis.onvoiceschanged;
    window.speechSynthesis.onvoiceschanged = (ev) => {
      refreshIndonesianVoice();
      if (typeof prev === 'function') {
        prev.call(window.speechSynthesis, ev);
      }
    };
  }
}

if (typeof window !== 'undefined') {
  ensureVoiceListener();
}

export function normalizeIndonesianSpeechText(raw: string): string {
  return raw
    .replace(/(\d+)\s*\+\s*(\d+)/g, '$1 ditambah $2')
    .replace(/(\d+)\s*-\s*(\d+)/g, '$1 dikurangi $2')
    .replace(/(\d+)\s*[×x*]\s*(\d+)/gi, '$1 dikali $2')
    .replace(/(\d+)\s*[÷/]\s*(\d+)/g, '$1 dibagi $2')
    .replace(/\s*=\s*/g, ' sama dengan ')
    .replace(/\s+/g, ' ')
    .trim();
}

function splitSpeechChunks(text: string): string[] {
  const clean = normalizeIndonesianSpeechText(text);
  if (clean.length <= 160) return [clean];

  const parts = clean.match(/[^.!?]+[.!?]*/g) ?? [clean];
  const chunks: string[] = [];
  let current = '';

  for (const part of parts) {
    const trimmed = part.trim();
    if (!trimmed) continue;
    if (current && current.length + trimmed.length + 1 > 160) {
      chunks.push(current);
      current = trimmed;
    } else {
      current = current ? `${current} ${trimmed}` : trimmed;
    }
  }
  if (current) chunks.push(current);
  return chunks.length > 0 ? chunks : [clean];
}

export function playFeedbackTone(
  type: 'tap' | 'correct' | 'wrong' | 'celebrate',
  enabled = true
): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  const playNote = (
    freq: number,
    startOffset: number,
    duration: number,
    gainPeak: number,
    wave: OscillatorType = 'sine'
  ) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, now + startOffset);
    gain.gain.setValueAtTime(0.001, now + startOffset);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + startOffset + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + startOffset + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + startOffset);
    osc.stop(now + startOffset + duration + 0.02);
  };

  if (type === 'tap') {
    playNote(520, 0, 0.08, 0.08, 'sine');
  } else if (type === 'correct') {
    playNote(523.25, 0, 0.14, 0.12, 'triangle');
    playNote(659.25, 0.09, 0.2, 0.14, 'triangle');
  } else if (type === 'wrong') {
    playNote(310, 0, 0.14, 0.09, 'sine');
    playNote(260, 0.1, 0.18, 0.08, 'sine');
  } else if (type === 'celebrate') {
    playNote(523.25, 0, 0.14, 0.12, 'triangle');
    playNote(659.25, 0.1, 0.14, 0.12, 'triangle');
    playNote(783.99, 0.2, 0.16, 0.14, 'triangle');
    playNote(1046.5, 0.32, 0.32, 0.16, 'triangle');
  }
}

export function speakIndonesian(
  text: string,
  enabled = true,
  rate = 0.88,
  onDone?: () => void
): void {
  if (!enabled || typeof window === 'undefined' || !('speechSynthesis' in window)) {
    onDone?.();
    return;
  }

  ensureVoiceListener();
  const synth = window.speechSynthesis;
  const sessionId = ++speechSessionId;

  if (speechQueueTimer !== null) {
    window.clearTimeout(speechQueueTimer);
    speechQueueTimer = null;
  }

  const chunks = splitSpeechChunks(text);
  const wasBusy = synth.speaking || synth.pending;

  try {
    if (wasBusy) {
      synth.cancel();
    }
    if (synth.paused) {
      synth.resume();
    }
  } catch {
    // ignore
  }

  const speakChunkAt = (index: number) => {
    if (sessionId !== speechSessionId) return;
    if (index >= chunks.length) {
      activeUtterance = null;
      onDone?.();
      return;
    }

    const utterance = new SpeechSynthesisUtterance(chunks[index]);
    utterance.lang = 'id-ID';
    utterance.rate = rate;
    utterance.pitch = 1.02;

    const idVoice = refreshIndonesianVoice();
    if (idVoice) {
      utterance.voice = idVoice;
      utterance.lang = idVoice.lang || 'id-ID';
    }

    activeUtterance = utterance;
    let advanced = false;

    const handleFinish = () => {
      if (advanced || sessionId !== speechSessionId) return;
      advanced = true;
      speakChunkAt(index + 1);
    };

    utterance.onend = handleFinish;
    utterance.onerror = handleFinish;

    try {
      synth.speak(utterance);
    } catch {
      handleFinish();
    }
  };

  if (wasBusy) {
    speechQueueTimer = window.setTimeout(() => {
      speechQueueTimer = null;
      speakChunkAt(0);
    }, 60);
  } else {
    speakChunkAt(0);
  }
}

export function stopSpeaking(): void {
  speechSessionId += 1;
  if (speechQueueTimer !== null && typeof window !== 'undefined') {
    window.clearTimeout(speechQueueTimer);
    speechQueueTimer = null;
  }
  activeUtterance = null;
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
}
