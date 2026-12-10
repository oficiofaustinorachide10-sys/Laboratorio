// Acoustic Phonetic & Bioacoustic Synthesizer using Web Audio API.
// Explicitly provides didactic acoustic approximations (formant filtering & noise bursts),
// alongside optional Web Speech API word pronunciation with declared linguistic variety.

let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new AudioCtx();
  }
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

export interface FormantSynthParams {
  f1?: number;
  f2?: number;
  f3?: number;
  f1End?: number;
  f2End?: number;
  voiced?: boolean;
  nasal?: boolean;
  mode?: 'vowel' | 'fricative' | 'plosive' | 'nasal' | 'lateral' | 'rhotic' | 'non-pulmonic' | 'diphthong';
  noiseFreq?: number;
  noiseQ?: number;
  durationSec?: number;
}

export function playPhoneticSynthesis(params: FormantSynthParams): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const duration = params.durationSec ?? (params.mode === 'plosive' || params.mode === 'non-pulmonic' ? 0.24 : 0.55);
  const masterGain = ctx.createGain();
  masterGain.gain.setValueAtTime(0.0001, now);
  masterGain.gain.exponentialRampToValueAtTime(0.28, now + 0.03);
  masterGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  masterGain.connect(ctx.destination);

  const mode = params.mode ?? 'vowel';

  if (mode === 'vowel' || mode === 'diphthong' || mode === 'nasal' || mode === 'lateral') {
    // Glottal source (rich harmonic sawtooth at ~135 Hz)
    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(135, now);
    osc.frequency.linearRampToValueAtTime(124, now + duration);

    const f1 = ctx.createBiquadFilter();
    f1.type = 'bandpass';
    f1.frequency.setValueAtTime(params.f1 ?? 500, now);
    f1.Q.setValueAtTime(mode === 'nasal' ? 4 : 7, now);

    const f2 = ctx.createBiquadFilter();
    f2.type = 'bandpass';
    f2.frequency.setValueAtTime(params.f2 ?? 1500, now);
    f2.Q.setValueAtTime(9, now);

    const f3 = ctx.createBiquadFilter();
    f3.type = 'bandpass';
    f3.frequency.setValueAtTime(params.f3 ?? 2550, now);
    f3.Q.setValueAtTime(11, now);

    if (mode === 'diphthong' && params.f1End && params.f2End) {
      f1.frequency.exponentialRampToValueAtTime(params.f1End, now + duration * 0.85);
      f2.frequency.exponentialRampToValueAtTime(params.f2End, now + duration * 0.85);
    }

    const g1 = ctx.createGain();
    g1.gain.value = 1.0;
    const g2 = ctx.createGain();
    g2.gain.value = 0.55;
    const g3 = ctx.createGain();
    g3.gain.value = 0.25;

    osc.connect(f1).connect(g1).connect(masterGain);
    osc.connect(f2).connect(g2).connect(masterGain);
    osc.connect(f3).connect(g3).connect(masterGain);

    // Nasal murmur (~260 Hz) when nasalized or nasal consonant
    if (params.nasal || mode === 'nasal') {
      const nasalFilter = ctx.createBiquadFilter();
      nasalFilter.type = 'lowpass';
      nasalFilter.frequency.setValueAtTime(310, now);
      const nasalGain = ctx.createGain();
      nasalGain.gain.value = mode === 'nasal' ? 1.15 : 0.45;
      osc.connect(nasalFilter).connect(nasalGain).connect(masterGain);
    }

    osc.start(now);
    osc.stop(now + duration + 0.02);
    return;
  }

  if (mode === 'fricative') {
    const bufferSize = Math.floor(ctx.sampleRate * duration);
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(params.noiseFreq ?? 4500, now);
    filter.Q.setValueAtTime(params.noiseQ ?? 3.2, now);

    const noiseGain = ctx.createGain();
    noiseGain.gain.value = 0.85;
    noise.connect(filter).connect(noiseGain).connect(masterGain);
    noise.start(now);
    noise.stop(now + duration);

    if (params.voiced) {
      const voiceOsc = ctx.createOscillator();
      voiceOsc.type = 'sawtooth';
      voiceOsc.frequency.setValueAtTime(132, now);
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(380, now);
      const vg = ctx.createGain();
      vg.gain.value = 0.5;
      voiceOsc.connect(lp).connect(vg).connect(masterGain);
      voiceOsc.start(now);
      voiceOsc.stop(now + duration);
    }
    return;
  }

  if (mode === 'plosive' || mode === 'non-pulmonic') {
    // Brief pre-voicing if voiced
    const burstStart = params.voiced ? now + 0.06 : now + 0.02;
    if (params.voiced) {
      const voiceOsc = ctx.createOscillator();
      voiceOsc.type = 'sine';
      voiceOsc.frequency.setValueAtTime(125, now);
      const vg = ctx.createGain();
      vg.gain.setValueAtTime(0.45, now);
      vg.gain.exponentialRampToValueAtTime(0.01, now + 0.16);
      voiceOsc.connect(vg).connect(masterGain);
      voiceOsc.start(now);
      voiceOsc.stop(now + 0.18);
    }

    const burstDur = 0.06;
    const bufferSize = Math.floor(ctx.sampleRate * burstDur);
    const buf = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      ch[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.35));
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;

    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(params.noiseFreq ?? 1800, burstStart);
    bp.Q.setValueAtTime(1.8, burstStart);

    const bg = ctx.createGain();
    bg.gain.value = 1.2;
    src.connect(bp).connect(bg).connect(masterGain);
    src.start(burstStart);
    src.stop(burstStart + burstDur);
    return;
  }

  if (mode === 'rhotic') {
    // Amplitude-modulated trill/tap approximation (~26 Hz modulation on voiced vowel carrier)
    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(132, now);

    const lfo = ctx.createOscillator();
    lfo.frequency.setValueAtTime(26, now);
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 0.45;

    const modGain = ctx.createGain();
    modGain.gain.value = 0.55;
    lfo.connect(lfoGain).connect(modGain.gain);

    const f1 = ctx.createBiquadFilter();
    f1.type = 'bandpass';
    f1.frequency.setValueAtTime(480, now);
    f1.Q.setValueAtTime(5, now);

    osc.connect(f1).connect(modGain).connect(masterGain);
    lfo.start(now);
    osc.start(now);
    lfo.stop(now + duration);
    osc.stop(now + duration);
  }
}

export function playVoicingComparison(voiced: boolean): void {
  playPhoneticSynthesis({
    mode: 'fricative',
    voiced,
    noiseFreq: 4800,
    noiseQ: 3.5,
    durationSec: 0.65,
  });
}

export function playBioacousticDemo(species: 'songbird' | 'dolphin' | 'primate'): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  const gain = ctx.createGain();
  gain.connect(ctx.destination);

  if (species === 'songbird') {
    // Frequency-modulated syrinx whistle sequence
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(2200, now);
    osc.frequency.exponentialRampToValueAtTime(3900, now + 0.14);
    osc.frequency.exponentialRampToValueAtTime(2600, now + 0.28);
    osc.frequency.exponentialRampToValueAtTime(4400, now + 0.45);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.18, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.52);
    osc.connect(gain);
    osc.start(now);
    osc.stop(now + 0.55);
  } else if (species === 'dolphin') {
    // Signature whistle contour (6 kHz -> 9 kHz -> 7 kHz)
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(3400, now);
    osc.frequency.exponentialRampToValueAtTime(6200, now + 0.22);
    osc.frequency.exponentialRampToValueAtTime(4100, now + 0.48);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.15, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
    osc.connect(gain);
    osc.start(now);
    osc.stop(now + 0.58);
  } else {
    // Primate pant-hoot / bark formant call (low F0 + resonant burst)
    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(240, now);
    osc.frequency.exponentialRampToValueAtTime(165, now + 0.35);
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(750, now);
    bp.Q.setValueAtTime(3, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.24, now + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
    osc.connect(bp).connect(gain);
    osc.start(now);
    osc.stop(now + 0.45);
  }
}

export function playExperimentFeedback(correct: boolean): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  if (correct) {
    osc.frequency.setValueAtTime(523.25, now);
    osc.frequency.setValueAtTime(659.25, now + 0.08);
  } else {
    osc.frequency.setValueAtTime(260, now);
    osc.frequency.setValueAtTime(220, now + 0.09);
  }
  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(0.12, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24);
  osc.connect(gain).connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.26);
}

export function speakPortugueseWord(
  text: string,
  variety: 'pt-PT' | 'pt-BR' = 'pt-PT',
  rate = 0.88
): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return false;
  }
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();
    const exactVoice = voices.find((v) => v.lang.toLowerCase() === variety.toLowerCase());
    const ptVoice = voices.find((v) => v.lang.toLowerCase().startsWith('pt'));
    if (exactVoice) utterance.voice = exactVoice;
    else if (ptVoice) utterance.voice = ptVoice;
    utterance.lang = variety;
    utterance.rate = rate;
    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    return false;
  }
}
