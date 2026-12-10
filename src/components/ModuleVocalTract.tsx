import React, { useEffect, useState } from 'react';
import { Activity, Box, Layers, Pause, Play, Volume2 } from 'lucide-react';
import { ARTICULATION_PRESETS, VOCAL_ORGANS } from '../data/vocalTractData';
import { playPhoneticSynthesis, playVoicingComparison } from '../utils/acousticSynth';
import { Anatomy4DViewport } from './Anatomy4DViewport';
import { CloudObservationsPanel } from './CloudObservationsPanel';
import { ScientificImage } from './ScientificImage';

interface ModuleVocalTractProps {
  initialSelectedId?: string;
}

export const ModuleVocalTract: React.FC<ModuleVocalTractProps> = ({ initialSelectedId }) => {
  const [viewMode, setViewMode] = useState<'model4d' | 'atlas2d'>('model4d');
  const [selectedOrganId, setSelectedOrganId] = useState<string>(
    initialSelectedId || VOCAL_ORGANS[4].id
  );
  const [presetId, setPresetId] = useState<string>(ARTICULATION_PRESETS[0].id);
  const [animateAirflow, setAnimateAirflow] = useState<boolean>(true);
  const [phase, setPhase] = useState<number>(0);

  useEffect(() => {
    if (initialSelectedId && VOCAL_ORGANS.some((o) => o.id === initialSelectedId)) {
      setSelectedOrganId(initialSelectedId);
    }
  }, [initialSelectedId]);

  useEffect(() => {
    if (!animateAirflow) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      setPhase((now - start) / 1000);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [animateAirflow]);

  const selectedOrgan = VOCAL_ORGANS.find((o) => o.id === selectedOrganId) ?? VOCAL_ORGANS[0];
  const activePreset =
    ARTICULATION_PRESETS.find((p) => p.id === presetId) ?? ARTICULATION_PRESETS[0];

  const handlePlayPreset = () => {
    playPhoneticSynthesis({
      mode: activePreset.synthType,
      f1: activePreset.f1,
      f2: activePreset.f2,
      f3: activePreset.f3,
      voiced: activePreset.voicing === 'sonoro',
      nasal: activePreset.airflow === 'nasal',
      noiseFreq: activePreset.fricationHz,
    });
  };

  // Dynamic articulatory geometry offsets for the interactive SVG cross-section
  const velumRotate = activePreset.velumLowered ? 22 : -4;
  const lipGap = activePreset.lipAperture * 16;
  const vocalFoldVibration = activePreset.vocalFoldsVibrating
    ? Math.sin(phase * 38) * 3.2
    : 7.5;

  const isLarynxSelected = ['laringe', 'pregas-vocais', 'glote'].includes(selectedOrgan.id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="space-y-2 max-w-3xl">
          <p className="text-xs font-mono text-cyan-700">Módulo II · Anatomia e Fisiologia 4D da Fala</p>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
            Aparelho Fonador Humano
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            Explore as 17 estruturas anatómicas com ossos cervicais, cartilagens laríngeas,
            artérias carótidas, veias jugulares e circulação sanguínea 4D. Retire qualquer órgão do
            lugar e rode em 360° para inspeccionar todos os lados.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200 self-start">
          <button
            type="button"
            onClick={() => setViewMode('model4d')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              viewMode === 'model4d'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Box className="w-3.5 h-3.5" />
            Modelo 4D (Extrair &amp; 360°)
          </button>
          <button
            type="button"
            onClick={() => setViewMode('atlas2d')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              viewMode === 'atlas2d'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            Atlas Sagital Realista
          </button>
        </div>
      </div>

      {/* Main Split: Anatomical Atlas + Dynamic Simulator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Visual Column (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {viewMode === 'model4d' ? (
            <div className="space-y-3">
              <Anatomy4DViewport
                domain="vocal-tract"
                selectedId={selectedOrganId}
                parts={VOCAL_ORGANS.map((o) => ({ id: o.id, label: o.name }))}
                onSelectPart={setSelectedOrganId}
              />
              {/* Organ Selector Matrix */}
              <div className="p-4 bg-white border border-slate-200 rounded-xl flex flex-wrap gap-1.5">
                {VOCAL_ORGANS.map((organ) => {
                  const active = organ.id === selectedOrganId;
                  return (
                    <button
                      key={organ.id}
                      type="button"
                      onClick={() => setSelectedOrganId(organ.id)}
                      className={`px-2.5 py-1.5 rounded-md text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#0A1628] text-white border-[#0A1628]'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-cyan-600'
                      }`}
                    >
                      {organ.name}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-800">
                  Secção Sagital Realista (Ossos, Vasos e Órgãos) — 17 Estruturas
                </span>
                <span className="text-xs font-mono text-cyan-700">
                  {selectedOrgan.systemLabel}
                </span>
              </div>

              <div className="relative aspect-[4/3] w-full bg-slate-950">
                <ScientificImage
                  src="src/assets/images/vocal_tract_vascular_bones_1796893705522.jpg"
                  alt="Secção sagital hiper-realista da cabeça, pescoço e tórax mostrando vértebras cervicais, mandíbula, artérias, veias, laringe, traqueia, pulmões e diafragma"
                  className="w-full h-full object-cover"
                  fallbackTitle="Secção Sagital Realista do Aparelho Fonador"
                />

                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className="absolute inset-0 w-full h-full"
                  aria-label="Pontos anatómicos seleccionáveis do aparelho fonador"
                >
                  {VOCAL_ORGANS.map((organ) => {
                    const isSelected = organ.id === selectedOrganId;
                    return (
                      <g
                        key={organ.id}
                        className="cursor-pointer"
                        onClick={() => setSelectedOrganId(organ.id)}
                      >
                        {isSelected && (
                          <circle
                            cx={organ.svgPoint.x}
                            cy={organ.svgPoint.y}
                            r={3.8}
                            fill="#22D3EE"
                            opacity={0.35}
                          />
                        )}
                        <circle
                          cx={organ.svgPoint.x}
                          cy={organ.svgPoint.y}
                          r={isSelected ? 1.9 : 1.45}
                          fill={isSelected ? '#22D3EE' : '#FFFFFF'}
                          stroke="#0F172A"
                          strokeWidth={0.55}
                        />
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Organ Selector Matrix */}
              <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-wrap gap-1.5">
                {VOCAL_ORGANS.map((organ) => {
                  const active = organ.id === selectedOrganId;
                  return (
                    <button
                      key={organ.id}
                      type="button"
                      onClick={() => setSelectedOrganId(organ.id)}
                      className={`px-2.5 py-1.5 rounded-md text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-[#0A1628] text-white border-[#0A1628]'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-cyan-600'
                      }`}
                    >
                      {organ.name}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Dynamic Articulatory & Airflow Simulator */}
          <div className="bg-[#0A1628] text-slate-100 border border-slate-800 rounded-xl p-5 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="text-xs font-mono text-cyan-300">
                  Simulador Dinâmico de Produção da Fala
                </div>
                <h2 className="text-lg font-bold text-white mt-0.5">
                  Percurso do Ar, Pregas Vocais e Movimentos da Língua
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setAnimateAirflow((a) => !a)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200 whitespace-nowrap shrink-0"
                >
                  {animateAirflow ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  {animateAirflow ? 'Pausar Fluxo' : 'Animar Fluxo'}
                </button>
                <button
                  type="button"
                  onClick={handlePlayPreset}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-semibold whitespace-nowrap shrink-0"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  Ouvir {activePreset.ipa}
                </button>
              </div>
            </div>

            {/* Preset Sound Buttons */}
            <div className="flex flex-wrap gap-1.5">
              {ARTICULATION_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => {
                    setPresetId(preset.id);
                    playPhoneticSynthesis({
                      mode: preset.synthType,
                      f1: preset.f1,
                      f2: preset.f2,
                      f3: preset.f3,
                      voiced: preset.voicing === 'sonoro',
                      nasal: preset.airflow === 'nasal',
                      noiseFreq: preset.fricationHz,
                    });
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors whitespace-nowrap shrink-0 ${
                    preset.id === presetId
                      ? 'bg-cyan-500 text-slate-950 font-semibold'
                      : 'bg-slate-900 text-slate-300 border border-slate-700 hover:border-cyan-500'
                  }`}
                >
                  {preset.ipa} · {preset.label.split(' ')[0]}
                </button>
              ))}
            </div>

            {/* Dynamic SVG Cross-Section + Glottal View */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              <div className="md:col-span-8 bg-slate-950 rounded-lg border border-slate-800 p-3">
                <svg viewBox="0 0 360 250" className="w-full h-56" aria-label="Secção articulatória animada">
                  {/* Nasal Cavity */}
                  <path
                    d="M 65 72 Q 130 40 215 62 L 225 96 L 78 96 Z"
                    fill="#0F2942"
                    stroke="#38BDF8"
                    strokeOpacity="0.35"
                    strokeWidth="1.2"
                  />
                  <text x="125" y="68" fill="#7DD3FC" fontSize="9" fontFamily="monospace">
                    Cavidade Nasal
                  </text>

                  {/* Hard Palate */}
                  <path
                    d="M 78 104 Q 135 88 182 96"
                    fill="none"
                    stroke="#E2E8F0"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />

                  {/* Soft Palate (Velum) - Pivoting Valve */}
                  <g transform={`translate(182, 96) rotate(${velumRotate})`}>
                    <path
                      d="M 0 0 Q 26 4 38 22"
                      fill="none"
                      stroke={activePreset.velumLowered ? '#22D3EE' : '#94A3B8'}
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                  </g>

                  {/* Pharynx Wall & Trachea */}
                  <path
                    d="M 248 64 L 248 235"
                    stroke="#64748B"
                    strokeWidth="3"
                    fill="none"
                  />
                  <path
                    d="M 206 168 L 206 235"
                    stroke="#64748B"
                    strokeWidth="3"
                    fill="none"
                  />

                  {/* Dynamic Tongue Shape */}
                  <path
                    d={`M 90 ${145 - (35 - activePreset.tongueTip.y) * 1.4} Q ${
                      activePreset.tongueDorsum.x * 3.4
                    } ${activePreset.tongueDorsum.y * 3.3} 214 156 L 202 182 L 88 175 Z`}
                    fill="#0284C7"
                    fillOpacity="0.65"
                    stroke="#38BDF8"
                    strokeWidth="2"
                  />
                  <text x="132" y="156" fill="#E0F2FE" fontSize="10" fontWeight="600">
                    Língua
                  </text>

                  {/* Upper & Lower Lips */}
                  <ellipse
                    cx={68 - activePreset.lipRounding * 7}
                    cy={110 - lipGap * 0.45}
                    rx="9"
                    ry="7"
                    fill="#38BDF8"
                    fillOpacity="0.5"
                    stroke="#BAE6FD"
                  />
                  <ellipse
                    cx={68 - activePreset.lipRounding * 7}
                    cy={132 + lipGap * 0.45}
                    rx="9"
                    ry="7"
                    fill="#38BDF8"
                    fillOpacity="0.5"
                    stroke="#BAE6FD"
                  />

                  {/* Vocal Folds at Larynx */}
                  <rect
                    x="209"
                    y="186"
                    width={15 - vocalFoldVibration * 0.6}
                    height="9"
                    rx="3"
                    fill={activePreset.vocalFoldsVibrating ? '#22D3EE' : '#64748B'}
                  />
                  <rect
                    x={230 + vocalFoldVibration * 0.6}
                    y="186"
                    width={15 - vocalFoldVibration * 0.6}
                    height="9"
                    rx="3"
                    fill={activePreset.vocalFoldsVibrating ? '#22D3EE' : '#64748B'}
                  />

                  {/* Animated Airflow Particles */}
                  {[0, 1, 2, 3, 4, 5].map((i) => {
                    const p = ((phase * 0.8 + i / 6) % 1);
                    let cx = 227;
                    let cy = 232 - p * 105;
                    if (p > 0.45) {
                      const q = (p - 0.45) / 0.55;
                      if (activePreset.airflow === 'nasal') {
                        cx = 227 - q * 155;
                        cy = 122 - Math.sin(q * Math.PI) * 48;
                      } else {
                        cx = 227 - q * 165;
                        cy = 124 - Math.sin(q * Math.PI) * 14;
                      }
                    }
                    return (
                      <circle
                        key={i}
                        cx={cx}
                        cy={cy}
                        r="3.4"
                        fill={activePreset.airflow === 'nasal' ? '#34D399' : '#22D3EE'}
                        opacity={0.9}
                      />
                    );
                  })}
                </svg>
              </div>

              {/* Glottal Status & Voicing Comparison */}
              <div className="md:col-span-4 space-y-3">
                <div className="bg-slate-900 border border-slate-800 rounded-lg p-3.5 space-y-2">
                  <div className="text-xs font-mono text-cyan-300">Estado Fonatório</div>
                  <div className="text-sm font-bold text-white">
                    {activePreset.voicing === 'sonoro'
                      ? 'Som Sonoro (Pregas Vocais Vibram)'
                      : 'Som Surdo (Glote Aberta)'}
                  </div>
                  <div className="text-xs text-slate-300">
                    Fluxo: {activePreset.airflow === 'nasal' ? 'Oral + Nasal (Véu Baixo)' : 'Exclusivamente Oral (Véu Elevado)'}
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed pt-1">
                    {activePreset.description}
                  </p>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-lg p-3.5 space-y-2">
                  <div className="text-xs font-semibold text-slate-200">
                    Comparar Sonoro vs. Surdo
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setPresetId('cons-s');
                        playVoicingComparison(false);
                      }}
                      className="px-2.5 py-2 rounded-md bg-slate-800 hover:bg-slate-700 text-xs font-mono text-slate-200"
                    >
                      [s] Surdo
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setPresetId('cons-z');
                        playVoicingComparison(true);
                      }}
                      className="px-2.5 py-2 rounded-md bg-cyan-600 hover:bg-cyan-500 text-xs font-mono text-white"
                    >
                      [z] Sonoro
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Selected Organ Scientific Panel (5 cols) */}
        <aside className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-5 lg:sticky lg:top-20">
          <div className="border-b border-slate-200 pb-4 space-y-1">
            <div className="flex items-center gap-2 text-xs font-mono text-cyan-700">
              <Activity className="w-3.5 h-3.5" />
              {selectedOrgan.systemLabel}
            </div>
            <h2 className="text-2xl font-bold text-slate-900">{selectedOrgan.name}</h2>
          </div>

          <div className="space-y-4">
            <div>
              <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 mb-1">
                Localização Anatómica
              </h3>
              <p className="text-sm text-slate-800 leading-relaxed">{selectedOrgan.location}</p>
            </div>

            <div>
              <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 mb-1">
                Função Fisiológica Geral
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                {selectedOrgan.anatomicalFunction}
              </p>
            </div>

            <div>
              <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 mb-1">
                Participação na Produção dos Sons
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">{selectedOrgan.speechRole}</p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2">
              <h3 className="text-xs font-semibold text-slate-900">
                Sons e Processos Associados
              </h3>
              <ul className="space-y-1">
                {selectedOrgan.soundsProduced.map((sound) => (
                  <li key={sound} className="text-xs font-mono text-cyan-800">
                    · {sound}
                  </li>
                ))}
              </ul>
            </div>

            {isLarynxSelected && (
              <div className="rounded-lg overflow-hidden border border-slate-200 bg-slate-950">
                <ScientificImage
                  src="src/assets/images/larynx_cartilage_vessels_1796893704597.jpg"
                  alt="Detalhe anatómico realista da laringe humana: cartilagens tiróidea e cricóidea, osso hióide, músculos laríngeos, artérias, veias e pregas vocais"
                  className="w-full h-44 object-cover"
                  fallbackTitle="Detalhe Anatómico da Laringe"
                />
                <div className="px-3 py-2 bg-slate-900 text-[11px] text-slate-300 font-mono">
                  Cartilagens laríngeas, osso hióide, irrigação arterial/venosa e pregas vocais.
                </div>
              </div>
            )}

            <CloudObservationsPanel
              moduleId="vocal-tract"
              elementId={selectedOrgan.id}
              elementName={selectedOrgan.name}
            />
          </div>
        </aside>
      </div>
    </div>
  );
};
