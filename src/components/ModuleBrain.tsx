import React, { useEffect, useState } from 'react';
import { Brain, Layers, Network, Pause, Play, RotateCcw, SkipForward } from 'lucide-react';
import { BRAIN_REGIONS, NEURAL_PATHWAYS } from '../data/brainData';
import { Anatomy4DViewport } from './Anatomy4DViewport';
import { CloudObservationsPanel } from './CloudObservationsPanel';
import { ScientificImage } from './ScientificImage';

interface ModuleBrainProps {
  initialSelectedId?: string;
}

export const ModuleBrain: React.FC<ModuleBrainProps> = ({ initialSelectedId }) => {
  const [viewMode, setViewMode] = useState<'atlas2d' | 'model4d'>('model4d');
  const [selectedId, setSelectedId] = useState<string>(initialSelectedId || BRAIN_REGIONS[0].id);
  const [pathwayId, setPathwayId] = useState<string>(NEURAL_PATHWAYS[0].id);
  const [stepIndex, setStepIndex] = useState<number>(0);
  const [isAnimating, setIsAnimating] = useState<boolean>(false);

  useEffect(() => {
    if (initialSelectedId && BRAIN_REGIONS.some((r) => r.id === initialSelectedId)) {
      setSelectedId(initialSelectedId);
    }
  }, [initialSelectedId]);

  const activePathway = NEURAL_PATHWAYS.find((p) => p.id === pathwayId) ?? NEURAL_PATHWAYS[0];
  const currentStep = activePathway.steps[stepIndex] ?? activePathway.steps[0];
  const selectedRegion = BRAIN_REGIONS.find((r) => r.id === selectedId) ?? BRAIN_REGIONS[0];

  useEffect(() => {
    if (!isAnimating) return;
    const timer = window.setInterval(() => {
      setStepIndex((prev) => {
        const next = prev + 1;
        if (next >= activePathway.steps.length) {
          setIsAnimating(false);
          return 0;
        }
        setSelectedId(activePathway.steps[next].regionId);
        return next;
      });
    }, 1800);
    return () => clearInterval(timer);
  }, [isAnimating, activePathway]);

  const handleSelectRegion = (id: string) => {
    setSelectedId(id);
    setIsAnimating(false);
    const matchingStep = activePathway.steps.findIndex((s) => s.regionId === id);
    if (matchingStep !== -1) {
      setStepIndex(matchingStep);
    }
  };

  const regionById = (id: string) => BRAIN_REGIONS.find((r) => r.id === id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="space-y-2 max-w-3xl">
          <p className="text-xs font-mono text-cyan-700">Módulo I · Neurolinguística 4D</p>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
            Cérebro e Linguagem: Redes Neurais Interligadas
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            Inspeccione o hemisfério esquerdo com vascularização arterial e venosa, ossos cranianos,
            fluxo sanguíneo em tempo real e extracção 4D de cada região cortical para rotação
            completa em todos os ângulos.
          </p>
        </div>

        {/* Mode Switch */}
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
            <Brain className="w-3.5 h-3.5" />
            Dissecção 4D (Extrair &amp; 360°)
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
            Atlas Vascular &amp; Ósseo 2D
          </button>
        </div>
      </div>

      {/* Main Split Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Interactive Visual Stage (7 cols) */}
        <div className="lg:col-span-7 space-y-5">
          {viewMode === 'atlas2d' ? (
            <div className="relative bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="relative aspect-[4/3] w-full bg-slate-950">
                <ScientificImage
                  src="src/assets/images/brain_vascular_bones_1796893704901.jpg"
                  alt="Atlas anatómico hiper-realista do cérebro humano com ossos cranianos, artérias cerebrais, veias corticais e substância branca"
                  className="w-full h-full object-cover"
                  fallbackTitle="Hemisfério Esquerdo — Vascularização e Crânio"
                />

                {/* Calibrated Neural Network SVG Overlay */}
                <svg
                  viewBox="0 0 100 100"
                  preserveAspectRatio="none"
                  className="absolute inset-0 w-full h-full"
                  aria-label="Mapa interactivo das regiões e vias da linguagem"
                >
                  {/* Neural Tract Connections */}
                  {activePathway.connections.map(([fromId, toId], idx) => {
                    const a = regionById(fromId);
                    const b = regionById(toId);
                    if (!a || !b) return null;
                    const isCurrentEdge =
                      currentStep?.regionId === fromId || currentStep?.regionId === toId;
                    const midX = (a.coordinates2D.x + b.coordinates2D.x) / 2;
                    const midY = Math.min(a.coordinates2D.y, b.coordinates2D.y) - 6;
                    return (
                      <path
                        key={`${fromId}-${toId}-${idx}`}
                        d={`M ${a.coordinates2D.x} ${a.coordinates2D.y} Q ${midX} ${midY} ${b.coordinates2D.x} ${b.coordinates2D.y}`}
                        fill="none"
                        stroke={isCurrentEdge ? '#22D3EE' : '#38BDF8'}
                        strokeWidth={isCurrentEdge ? 1.2 : 0.7}
                        strokeDasharray={fromId === 'arcuate-fasciculus' || toId === 'arcuate-fasciculus' ? '2 1.2' : undefined}
                        opacity={isCurrentEdge ? 0.95 : 0.65}
                      />
                    );
                  })}

                  {/* Interactive Cortical Region Hotspots */}
                  {BRAIN_REGIONS.map((region) => {
                    const isSelected = region.id === selectedId;
                    const isStepActive = isAnimating && currentStep?.regionId === region.id;
                    return (
                      <g
                        key={region.id}
                        className="cursor-pointer"
                        onClick={() => handleSelectRegion(region.id)}
                      >
                        {(isSelected || isStepActive) && (
                          <circle
                            cx={region.coordinates2D.x}
                            cy={region.coordinates2D.y}
                            r={4.8}
                            fill="#22D3EE"
                            opacity={0.35}
                          />
                        )}
                        <circle
                          cx={region.coordinates2D.x}
                          cy={region.coordinates2D.y}
                          r={isSelected ? 2.7 : 2.1}
                          fill={isSelected ? '#22D3EE' : '#FFFFFF'}
                          stroke="#0F172A"
                          strokeWidth={0.75}
                        />
                        <text
                          x={region.coordinates2D.x}
                          y={region.coordinates2D.y - 3.6}
                          textAnchor="middle"
                          fontSize="2.7"
                          fontWeight="700"
                          fill="#F8FAFC"
                          stroke="#0F172A"
                          strokeWidth="0.35"
                          paintOrder="stroke"
                          className="select-none"
                        >
                          {region.name.replace('Área de ', '').replace(' Primário', '')}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
              <div className="px-4 py-3 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
                <span>Corte neuro-vascular e ósseo realista · Clique em qualquer região</span>
                <span className="font-mono text-cyan-700">Rede Perissilviana</span>
              </div>
            </div>
          ) : (
            <Anatomy4DViewport
              domain="brain"
              selectedId={selectedId}
              parts={BRAIN_REGIONS.map((r) => ({ id: r.id, label: r.name }))}
              onSelectPart={handleSelectRegion}
              activePathwayId={isAnimating ? currentStep?.regionId : null}
            />
          )}

          {/* Region Selector Strip */}
          <div className="flex flex-wrap gap-2">
            {BRAIN_REGIONS.map((region) => {
              const active = region.id === selectedId;
              return (
                <button
                  key={region.id}
                  type="button"
                  onClick={() => handleSelectRegion(region.id)}
                  className={`px-3 py-2 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#0A1628] text-white border-[#0A1628]'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-cyan-600'
                  }`}
                >
                  {region.name}
                </button>
              );
            })}
          </div>

          {/* Animated Language Pathway Simulator */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-cyan-700">
                  <Network className="w-3.5 h-3.5" />
                  Animação do Percurso da Linguagem
                </div>
                <h2 className="text-base font-bold text-slate-900 mt-0.5">
                  {activePathway.title}
                </h2>
              </div>

              <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start">
                {NEURAL_PATHWAYS.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      setPathwayId(p.id);
                      setStepIndex(0);
                      setIsAnimating(false);
                      setSelectedId(p.steps[0].regionId);
                    }}
                    className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      pathwayId === p.id
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {p.id === 'comprehension-to-production' ? 'Compreensão → Fala' : 'Repetição Dorsal'}
                  </button>
                ))}
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">{activePathway.description}</p>

            {/* Playback Controls */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  if (!isAnimating) setSelectedId(activePathway.steps[stepIndex].regionId);
                  setIsAnimating((a) => !a);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                {isAnimating ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {isAnimating ? 'Pausar Percurso' : 'Simular Percurso'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsAnimating(false);
                  const next = (stepIndex + 1) % activePathway.steps.length;
                  setStepIndex(next);
                  setSelectedId(activePathway.steps[next].regionId);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-medium transition-colors whitespace-nowrap shrink-0"
              >
                <SkipForward className="w-3.5 h-3.5" />
                Passo Seguinte
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsAnimating(false);
                  setStepIndex(0);
                  setSelectedId(activePathway.steps[0].regionId);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-medium transition-colors whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reiniciar
              </button>
            </div>

            {/* Step Timeline */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
              {activePathway.steps.map((step, idx) => {
                const isActive = idx === stepIndex;
                return (
                  <button
                    key={step.title}
                    type="button"
                    onClick={() => {
                      setIsAnimating(false);
                      setStepIndex(idx);
                      setSelectedId(step.regionId);
                    }}
                    className={`text-left p-3 rounded-lg border transition-colors ${
                      isActive
                        ? 'bg-cyan-50/70 border-cyan-500'
                        : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-xs font-bold text-slate-900">{step.title}</span>
                      <span className="text-[11px] font-mono tabular-nums text-cyan-700">
                        {step.timingMs}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{step.detail}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Scientific Structure Inspector (5 cols) */}
        <aside className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-5 lg:sticky lg:top-20">
          <div className="space-y-1.5 pb-4 border-b border-slate-200">
            <div className="text-xs font-mono text-cyan-700">
              Estrutura Seleccionada · {selectedRegion.brodmann}
            </div>
            <h2 className="text-2xl font-bold text-slate-900">{selectedRegion.name}</h2>
            <p className="text-xs text-slate-500">{selectedRegion.networkRole}</p>
          </div>

          <div className="space-y-4">
            <div>
              <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 mb-1">
                1. Localização Anatómica
              </h3>
              <p className="text-sm text-slate-800 leading-relaxed">
                {selectedRegion.anatomicalLocation}
              </p>
            </div>

            <div>
              <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 mb-1.5">
                2. Funções Relacionadas com a Linguagem
              </h3>
              <ul className="space-y-1.5">
                {selectedRegion.languageFunctions.map((fn) => (
                  <li key={fn} className="text-sm text-slate-700 leading-relaxed flex gap-2">
                    <span className="text-cyan-600 font-bold" aria-hidden="true">·</span>
                    <span>{fn}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 mb-1">
                3. Explicação Científica &amp; Integração em Rede
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                {selectedRegion.scientificExplanation}
              </p>
            </div>

            {/* Highlighted Mini Schematic Illustration */}
            <div className="bg-slate-950 text-slate-100 rounded-lg p-4 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs font-mono text-cyan-300">
                <span>Ilustração Destacada na Rede</span>
                <span>{selectedRegion.pathwayStepLabel}</span>
              </div>
              <svg viewBox="0 0 220 95" className="w-full h-24" aria-hidden="true">
                <path
                  d="M 24 62 C 18 28, 60 12, 118 14 C 166 16, 198 34, 194 60 C 190 78, 162 84, 134 78 C 118 74, 102 62, 74 68 C 46 74, 28 76, 24 62 Z"
                  fill="#0F223D"
                  stroke="#334155"
                  strokeWidth="1.5"
                />
                {BRAIN_REGIONS.map((r) => {
                  const cx = 20 + r.coordinates2D.x * 1.8;
                  const cy = 10 + r.coordinates2D.y * 0.9;
                  const active = r.id === selectedRegion.id;
                  return (
                    <g key={r.id}>
                      {active && (
                        <circle cx={cx} cy={cy} r={10} fill={r.colorHex} opacity={0.35} />
                      )}
                      <circle
                        cx={cx}
                        cy={cy}
                        r={active ? 5.5 : 3}
                        fill={active ? '#22D3EE' : '#64748B'}
                      />
                    </g>
                  );
                })}
              </svg>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Princípio neurobiológico: o processamento linguístico depende do fluxo paralelo e
                bidireccional entre os nós desta rede, nunca de centros isolados.
              </p>
            </div>

            <CloudObservationsPanel
              moduleId="brain"
              elementId={selectedRegion.id}
              elementName={selectedRegion.name}
            />
          </div>
        </aside>
      </div>
    </div>
  );
};
