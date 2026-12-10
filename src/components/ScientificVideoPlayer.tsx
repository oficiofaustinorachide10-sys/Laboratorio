import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { ScientificVideoItem } from '../types/lab';
import { playBioacousticDemo, playPhoneticSynthesis } from '../utils/acousticSynth';

interface ScientificVideoPlayerProps {
  video: ScientificVideoItem;
}

function formatTime(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const ScientificVideoPlayer: React.FC<ScientificVideoPlayerProps> = ({ video }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [speed, setSpeed] = useState<1 | 1.5>(1);
  const lastChapterRef = useRef<number>(-1);

  const activeChapterIndex = video.chapters.reduce((acc, ch, idx) => {
    return currentTime >= ch.timeSec ? idx : acc;
  }, 0);
  const activeChapter = video.chapters[activeChapterIndex] ?? video.chapters[0];

  // Trigger subtle calibrated acoustic demonstration when entering a new chapter during playback
  useEffect(() => {
    if (!isPlaying || !soundEnabled) return;
    if (lastChapterRef.current === activeChapterIndex) return;
    lastChapterRef.current = activeChapterIndex;

    const state = activeChapter?.visualState;
    if (state === 'vowel-i') {
      playPhoneticSynthesis({ mode: 'vowel', f1: 280, f2: 2250, f3: 2950, durationSec: 0.55 });
    } else if (state === 'waveform') {
      playPhoneticSynthesis({ mode: 'vowel', f1: 760, f2: 1280, f3: 2500, durationSec: 0.5 });
    } else if (state === 'glottis') {
      playPhoneticSynthesis({ mode: 'fricative', voiced: true, noiseFreq: 4200, durationSec: 0.45 });
    } else if (state === 'comparative') {
      playBioacousticDemo('songbird');
    }
  }, [activeChapterIndex, activeChapter, isPlaying, soundEnabled]);

  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let prev = performance.now();

    const step = (now: number) => {
      const dt = ((now - prev) / 1000) * speed;
      prev = now;
      setCurrentTime((t) => {
        const next = t + dt;
        if (next >= video.durationSec) {
          setIsPlaying(false);
          return video.durationSec;
        }
        return next;
      });
      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, speed, video.durationSec]);

  // Render animated scientific visualization onto HTML5 Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    const t = currentTime;

    // Deep scientific navy background
    const bgGrad = ctx.createLinearGradient(0, 0, w, h);
    bgGrad.addColorStop(0, '#071121');
    bgGrad.addColorStop(1, '#0F223D');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    // Subtle calibration grid
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.1)';
    ctx.lineWidth = 1;
    const grid = 40;
    for (let x = 0; x < w; x += grid) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y < h; y += grid) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    const state = activeChapter?.visualState ?? 'brain';

    if (state === 'brain' || state === 'dorsal' || state === 'ventral') {
      // Neural network nodes + animated action potential pulses
      const nodes = [
        { x: w * 0.25, y: h * 0.44, label: 'Pré-Frontal' },
        { x: w * 0.36, y: h * 0.48, label: 'Broca (BA 44/45)' },
        { x: w * 0.48, y: h * 0.34, label: 'Córtex Motor' },
        { x: w * 0.54, y: h * 0.56, label: 'Córtex Auditivo' },
        { x: w * 0.65, y: h * 0.52, label: 'Wernicke (BA 22)' },
        { x: w * 0.72, y: h * 0.36, label: 'Giro Angular' },
      ];
      const edges: [number, number][] = [
        [3, 4],
        [4, 5],
        [5, 0],
        [4, 1],
        [0, 1],
        [1, 2],
      ];

      // Brain outline silhouette
      ctx.save();
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
      ctx.fillStyle = 'rgba(14, 116, 144, 0.12)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(w * 0.5, h * 0.47, w * 0.3, h * 0.31, -0.08, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      edges.forEach(([a, b], i) => {
        const na = nodes[a];
        const nb = nodes[b];
        const isDorsal = (a === 4 && b === 1) || (a === 1 && b === 2);
        const highlight =
          (state === 'dorsal' && isDorsal) || (state === 'ventral' && !isDorsal) || state === 'brain';

        ctx.strokeStyle = highlight ? 'rgba(34, 211, 238, 0.75)' : 'rgba(148, 163, 184, 0.25)';
        ctx.lineWidth = highlight ? 2.5 : 1.5;
        ctx.beginPath();
        ctx.moveTo(na.x, na.y);
        const cx = (na.x + nb.x) / 2;
        const cy = Math.min(na.y, nb.y) - 34;
        ctx.quadraticCurveTo(cx, cy, nb.x, nb.y);
        ctx.stroke();

        // Moving signal pulse along quadratic curve
        if (highlight) {
          const p = (t * 0.8 + i * 0.22) % 1;
          const px = (1 - p) * (1 - p) * na.x + 2 * (1 - p) * p * cx + p * p * nb.x;
          const py = (1 - p) * (1 - p) * na.y + 2 * (1 - p) * p * cy + p * p * nb.y;
          ctx.fillStyle = '#38BDF8';
          ctx.beginPath();
          ctx.arc(px, py, 5, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      nodes.forEach((n) => {
        ctx.fillStyle = '#0B192E';
        ctx.strokeStyle = '#22D3EE';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(n.x, n.y, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#E2E8F0';
        ctx.font = '500 12px "IBM Plex Mono", monospace';
        ctx.fillText(n.label, n.x - 36, n.y + 24);
      });
    } else if (state === 'airflow' || state === 'glottis') {
      // Subglottic airflow & vocal fold oscillation
      const centerX = w * 0.5;
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.45)';
      ctx.lineWidth = 2;
      ctx.strokeRect(centerX - 75, h * 0.16, 150, h * 0.64);

      // Animated rising air particles
      for (let i = 0; i < 18; i++) {
        const px = centerX - 45 + ((i * 23) % 90);
        const py = h * 0.78 - (((t * 110 + i * 35) % (h * 0.58)));
        ctx.fillStyle = 'rgba(56, 189, 248, 0.72)';
        ctx.beginPath();
        ctx.arc(px, py, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Vocal folds oscillating at larynx level
      const gap = state === 'glottis' ? 6 + Math.sin(t * 28) * 5 : 18;
      ctx.fillStyle = '#0284C7';
      ctx.beginPath();
      ctx.roundRect(centerX - 72, h * 0.48, 66 - gap, 18, 6);
      ctx.roundRect(centerX + 6 + gap, h * 0.48, 66 - gap, 18, 6);
      ctx.fill();

      ctx.fillStyle = '#E2E8F0';
      ctx.font = '600 13px "IBM Plex Mono", monospace';
      ctx.fillText(
        state === 'glottis' ? 'Ciclo Glótico · Pregas Vocais em Vibração (Efeito Bernoulli)' : 'Fluxo Pulmonar Egressivo · Pressão Subglótica',
        w * 0.22,
        h * 0.11
      );
    } else if (state === 'comparative') {
      // Comparative spectrogram curves for bird, dolphin, human
      const tracks = [
        { label: 'Ave Canora (Siringe)', yBase: h * 0.28, color: '#38BDF8', freq: 14, amp: 24 },
        { label: 'Golfinho (Assobio Assinatura)', yBase: h * 0.5, color: '#22D3EE', freq: 6, amp: 30 },
        { label: 'Fala Humana (Formantes F1/F2)', yBase: h * 0.72, color: '#60A5FA', freq: 20, amp: 18 },
      ];
      tracks.forEach((tr) => {
        ctx.fillStyle = '#CBD5E1';
        ctx.font = '500 12px "IBM Plex Mono", monospace';
        ctx.fillText(tr.label, 36, tr.yBase - 26);
        ctx.strokeStyle = tr.color;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        for (let x = 36; x < w - 36; x += 4) {
          const norm = x / w;
          const y = tr.yBase + Math.sin(norm * tr.freq + t * 3.5) * tr.amp * Math.cos(norm * 4 - t);
          if (x === 36) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      });
    } else {
      // Acoustic waveform + formant bars
      ctx.strokeStyle = '#22D3EE';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      const midY = h * 0.42;
      for (let x = 40; x < w - 40; x += 3) {
        const phase = (x - 40) * 0.045 + t * 7;
        const y = midY + (Math.sin(phase) * 32 + Math.sin(phase * 2.7) * 18 + Math.cos(phase * 4.2) * 10);
        if (x === 40) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Formant spectrum bars
      const formants =
        state === 'vowel-i'
          ? [
              { label: 'F1 (280 Hz)', hRatio: 0.75 },
              { label: 'F2 (2250 Hz)', hRatio: 0.55 },
              { label: 'F3 (2950 Hz)', hRatio: 0.35 },
            ]
          : [
              { label: 'F1 (760 Hz)', hRatio: 0.8 },
              { label: 'F2 (1280 Hz)', hRatio: 0.65 },
              { label: 'F3 (2500 Hz)', hRatio: 0.4 },
            ];
      formants.forEach((f, idx) => {
        const bx = w * 0.2 + idx * 180;
        const bh = 70 * f.hRatio;
        ctx.fillStyle = 'rgba(56, 189, 248, 0.8)';
        ctx.fillRect(bx, h * 0.78 - bh, 80, bh);
        ctx.fillStyle = '#E2E8F0';
        ctx.font = '500 12px "IBM Plex Mono", monospace';
        ctx.fillText(f.label, bx, h * 0.84);
      });
    }
  }, [currentTime, activeChapter]);

  const handleRestart = () => {
    lastChapterRef.current = -1;
    setCurrentTime(0);
    setIsPlaying(true);
  };

  return (
    <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden text-slate-100">
      <div className="relative">
        <canvas
          ref={canvasRef}
          width={800}
          height={380}
          className="w-full h-auto block aspect-[16/8]"
          aria-label={`Animação científica: ${video.title}`}
        />
        <div className="bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent px-5 py-4">
          <p className="text-xs font-mono text-cyan-300 mb-1">
            {activeChapter?.title}
          </p>
          <p className="text-sm text-slate-100 leading-relaxed max-w-3xl">
            {activeChapter?.caption}
          </p>
        </div>
      </div>

      {/* Interactive Player Controls */}
      <div className="px-5 py-3.5 bg-slate-900 border-t border-slate-800 flex flex-col gap-3">
        <div className="flex items-center gap-3">
          <input
            type="range"
            min={0}
            max={video.durationSec}
            step={0.5}
            value={currentTime}
            onChange={(e) => setCurrentTime(Number(e.target.value))}
            aria-label="Linha temporal do vídeo educativo"
            className="w-full accent-cyan-400 cursor-pointer"
          />
          <span className="text-xs font-mono tabular-nums text-slate-300 whitespace-nowrap shrink-0">
            {formatTime(currentTime)} / {formatTime(video.durationSec)}
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (currentTime >= video.durationSec) {
                  handleRestart();
                } else {
                  setIsPlaying((p) => !p);
                }
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-medium transition-colors whitespace-nowrap shrink-0"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {isPlaying ? 'Pausar' : 'Reproduzir Vídeo'}
            </button>
            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium transition-colors whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reiniciar
            </button>
            <button
              type="button"
              onClick={() => setSoundEnabled((s) => !s)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium transition-colors whitespace-nowrap shrink-0"
              aria-label={soundEnabled ? 'Silenciar demonstração acústica' : 'Activar demonstração acústica'}
            >
              {soundEnabled ? <Volume2 className="w-3.5 h-3.5 text-cyan-400" /> : <VolumeX className="w-3.5 h-3.5" />}
              {soundEnabled ? 'Som Activo' : 'Sem Som'}
            </button>
            <button
              type="button"
              onClick={() => setSpeed((s) => (s === 1 ? 1.5 : 1))}
              className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono tabular-nums transition-colors whitespace-nowrap shrink-0"
            >
              {speed}x
            </button>
          </div>

          {/* Chapter quick jump */}
          <div className="flex flex-wrap items-center gap-1.5">
            {video.chapters.map((ch, idx) => (
              <button
                key={ch.title}
                type="button"
                onClick={() => {
                  lastChapterRef.current = -1;
                  setCurrentTime(ch.timeSec);
                }}
                className={`px-2.5 py-1.5 rounded-md text-xs transition-colors whitespace-nowrap shrink-0 ${
                  idx === activeChapterIndex
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                    : 'bg-slate-800 text-slate-300 hover:text-white'
                }`}
              >
                Cap. {idx + 1}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
