import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { ScientificVideoItem } from '../types/lab';
import { playBioacousticDemo, playPhoneticSynthesis } from '../utils/acousticSynth';
import { resolveAssetUrl } from '../utils/assetUrl';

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
  const imagesRef = useRef<Record<string, HTMLImageElement>>({});
  const [imagesLoaded, setImagesLoaded] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [speed, setSpeed] = useState<1 | 1.5>(1);
  const lastChapterRef = useRef<number>(-1);

  useEffect(() => {
    const sources: Record<string, string> = {
      brain: resolveAssetUrl('src/assets/images/brain_vascular_bones_1796893704901.jpg'),
      tract: resolveAssetUrl('src/assets/images/vocal_tract_vascular_bones_1796893705522.jpg'),
      larynx: resolveAssetUrl('src/assets/images/larynx_cartilage_vessels_1796893704597.jpg'),
      welcome: resolveAssetUrl('src/assets/images/welcome_lab_realism_1796893703002.jpg'),
    };
    Object.entries(sources).forEach(([key, src]) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        imagesRef.current[key] = img;
        setImagesLoaded((n) => n + 1);
      };
      img.src = src;
    });
  }, []);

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

  // Render high-resolution animated scientific visualization onto HTML5 Canvas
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
    bgGrad.addColorStop(0, '#050C18');
    bgGrad.addColorStop(1, '#0C1D36');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, w, h);

    const state = activeChapter?.visualState ?? 'brain';

    // Blend photorealistic anatomical backdrop layer matching current chapter
    const bgKey =
      state === 'brain' || state === 'dorsal' || state === 'ventral'
        ? 'brain'
        : state === 'glottis'
        ? 'larynx'
        : state === 'airflow'
        ? 'tract'
        : 'welcome';
    const bgImg = imagesRef.current[bgKey];
    if (bgImg && bgImg.complete) {
      ctx.save();
      const scale = Math.max(w / bgImg.width, h / bgImg.height) * (1 + Math.sin(t * 0.4) * 0.02);
      const dw = bgImg.width * scale;
      const dh = bgImg.height * scale;
      ctx.globalAlpha = state === 'comparative' || state === 'waveform' || state === 'vowel-i' ? 0.24 : 0.48;
      ctx.drawImage(bgImg, (w - dw) / 2, (h - dh) / 2, dw, dh);
      ctx.restore();

      const vignette = ctx.createRadialGradient(w * 0.5, h * 0.5, w * 0.12, w * 0.5, h * 0.5, w * 0.65);
      vignette.addColorStop(0, 'rgba(5, 12, 24, 0.18)');
      vignette.addColorStop(1, 'rgba(5, 12, 24, 0.88)');
      ctx.fillStyle = vignette;
      ctx.fillRect(0, 0, w, h);
    }

    // Subtle calibration grid
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.09)';
    ctx.lineWidth = 1;
    const grid = 64;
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

    if (state === 'brain' || state === 'dorsal' || state === 'ventral') {
      const nodes = [
        { x: w * 0.24, y: h * 0.42, label: 'Pré-Frontal' },
        { x: w * 0.35, y: h * 0.47, label: 'Broca (BA 44/45)' },
        { x: w * 0.48, y: h * 0.32, label: 'Córtex Motor' },
        { x: w * 0.54, y: h * 0.58, label: 'Córtex Auditivo' },
        { x: w * 0.66, y: h * 0.51, label: 'Wernicke (BA 22)' },
        { x: w * 0.74, y: h * 0.34, label: 'Giro Angular' },
      ];
      const edges: [number, number][] = [
        [3, 4],
        [4, 5],
        [5, 0],
        [4, 1],
        [0, 1],
        [1, 2],
      ];

      // Animated vascular arterial stream rising through carotid -> MCA
      ctx.save();
      ctx.strokeStyle = 'rgba(220, 38, 38, 0.55)';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(w * 0.42, h * 0.96);
      ctx.bezierCurveTo(w * 0.4, h * 0.72, w * 0.46, h * 0.54, w * 0.5, h * 0.36);
      ctx.stroke();
      for (let i = 0; i < 6; i++) {
        const bp = (t * 0.65 + i / 6) % 1;
        const bx = w * 0.42 + Math.sin(bp * 2.5) * 28;
        const by = h * 0.96 - bp * h * 0.6;
        ctx.fillStyle = '#EF4444';
        ctx.beginPath();
        ctx.arc(bx, by, 4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      edges.forEach(([a, b], i) => {
        const na = nodes[a];
        const nb = nodes[b];
        const isDorsal = (a === 4 && b === 1) || (a === 1 && b === 2);
        const highlight =
          (state === 'dorsal' && isDorsal) || (state === 'ventral' && !isDorsal) || state === 'brain';

        ctx.strokeStyle = highlight ? 'rgba(34, 211, 238, 0.9)' : 'rgba(148, 163, 184, 0.28)';
        ctx.lineWidth = highlight ? 3.5 : 1.8;
        ctx.beginPath();
        ctx.moveTo(na.x, na.y);
        const cx = (na.x + nb.x) / 2;
        const cy = Math.min(na.y, nb.y) - 52;
        ctx.quadraticCurveTo(cx, cy, nb.x, nb.y);
        ctx.stroke();

        if (highlight) {
          const p = (t * 0.8 + i * 0.22) % 1;
          const px = (1 - p) * (1 - p) * na.x + 2 * (1 - p) * p * cx + p * p * nb.x;
          const py = (1 - p) * (1 - p) * na.y + 2 * (1 - p) * p * cy + p * p * nb.y;
          ctx.fillStyle = '#38BDF8';
          ctx.beginPath();
          ctx.arc(px, py, 7, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      nodes.forEach((n) => {
        ctx.fillStyle = '#071121';
        ctx.strokeStyle = '#22D3EE';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(n.x, n.y, 13, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#F8FAFC';
        ctx.font = '600 17px "IBM Plex Mono", monospace';
        ctx.fillText(n.label, n.x - 52, n.y + 34);
      });
    } else if (state === 'airflow' || state === 'glottis') {
      const centerX = w * 0.5;
      ctx.strokeStyle = 'rgba(203, 213, 225, 0.45)';
      ctx.lineWidth = 2.5;
      ctx.strokeRect(centerX - 120, h * 0.16, 240, h * 0.66);

      // Animated rising air particles
      for (let i = 0; i < 24; i++) {
        const px = centerX - 75 + ((i * 29) % 150);
        const py = h * 0.78 - (((t * 150 + i * 45) % (h * 0.58)));
        ctx.fillStyle = 'rgba(56, 189, 248, 0.82)';
        ctx.beginPath();
        ctx.arc(px, py, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Vocal folds oscillating at larynx level
      const gap = state === 'glottis' ? 10 + Math.sin(t * 28) * 8 : 26;
      ctx.fillStyle = '#E11D48';
      ctx.strokeStyle = '#FDA4AF';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(centerX - 110, h * 0.48, 100 - gap, 26, 8);
      ctx.roundRect(centerX + 10 + gap, h * 0.48, 100 - gap, 26, 8);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#F8FAFC';
      ctx.font = '600 19px "IBM Plex Mono", monospace';
      ctx.fillText(
        state === 'glottis'
          ? 'Ciclo Glótico · Pregas Vocais em Vibração (Efeito Bernoulli)'
          : 'Fluxo Pulmonar Egressivo · Pressão Subglótica & Vascularização',
        w * 0.18,
        h * 0.11
      );
    } else if (state === 'comparative') {
      const tracks = [
        { label: 'Ave Canora (Siringe)', yBase: h * 0.28, color: '#38BDF8', freq: 14, amp: 36 },
        { label: 'Golfinho (Assobio Assinatura)', yBase: h * 0.5, color: '#22D3EE', freq: 6, amp: 44 },
        { label: 'Fala Humana (Formantes F1/F2)', yBase: h * 0.74, color: '#60A5FA', freq: 20, amp: 28 },
      ];
      tracks.forEach((tr) => {
        ctx.fillStyle = '#F1F5F9';
        ctx.font = '600 18px "IBM Plex Mono", monospace';
        ctx.fillText(tr.label, 52, tr.yBase - 40);
        ctx.strokeStyle = tr.color;
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        for (let x = 52; x < w - 52; x += 5) {
          const norm = x / w;
          const y = tr.yBase + Math.sin(norm * tr.freq + t * 3.5) * tr.amp * Math.cos(norm * 4 - t);
          if (x === 52) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      });
    } else {
      ctx.strokeStyle = '#22D3EE';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      const midY = h * 0.4;
      for (let x = 60; x < w - 60; x += 4) {
        const phase = (x - 60) * 0.032 + t * 7;
        const y = midY + (Math.sin(phase) * 46 + Math.sin(phase * 2.7) * 24 + Math.cos(phase * 4.2) * 14);
        if (x === 60) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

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
        const bx = w * 0.2 + idx * 290;
        const bh = 115 * f.hRatio;
        ctx.fillStyle = 'rgba(56, 189, 248, 0.85)';
        ctx.fillRect(bx, h * 0.8 - bh, 125, bh);
        ctx.fillStyle = '#F8FAFC';
        ctx.font = '600 18px "IBM Plex Mono", monospace';
        ctx.fillText(f.label, bx, h * 0.87);
      });
    }
  }, [currentTime, activeChapter, imagesLoaded]);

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
          width={1280}
          height={620}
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
