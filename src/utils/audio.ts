let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playFeedbackTone(type: 'tap' | 'correct' | 'wrong' | 'celebrate', enabled = true): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  const playNote = (freq: number, startOffset: number, duration: number, gainPeak: number, wave: OscillatorType = 'sine') => {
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

export function speakIndonesian(text: string, enabled = true, rate = 0.88, onDone?: () => void): void {
  if (!enabled || typeof window === 'undefined' || !('speechSynthesis' in window)) {
    onDone?.();
    return;
  }

  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'id-ID';
    utterance.rate = rate;
    utterance.pitch = 1.05;

    const voices = window.speechSynthesis.getVoices();
    const idVoice = voices.find((v) => v.lang.toLowerCase().startsWith('id'));
    if (idVoice) {
      utterance.voice = idVoice;
    }

    let finished = false;
    const done = () => {
      if (!finished) {
        finished = true;
        onDone?.();
      }
    };

    utterance.onend = done;
    utterance.onerror = done;

    window.speechSynthesis.speak(utterance);
  } catch {
    onDone?.();
  }
}

export function stopSpeaking(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // ignore
    }
  }
}
