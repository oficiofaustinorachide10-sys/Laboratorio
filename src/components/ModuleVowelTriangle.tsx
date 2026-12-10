import React, { useEffect, useMemo, useState } from 'react';
import { Volume2 } from 'lucide-react';
import { VOWEL_NODES } from '../data/vowelTriangleData';
import { playPhoneticSynthesis } from '../utils/acousticSynth';

interface ModuleVowelTriangleProps {
  initialSelectedId?: string;
}

export const ModuleVowelTriangle: React.FC<ModuleVowelTriangleProps> = ({ initialSelectedId }) => {
  const [modelType, setModelType] = useState<'triangle' | 'quadrilateral'>('triangle');
  const [nasalityFilter, setNasalityFilter] = useState<'all' | 'oral' | 'nasal'>('all');
  const [selectedId, setSelectedId] = useState<string>(initialSelectedId || VOWEL_NODES[0].id);

  useEffect(() => {
    if (initialSelectedId && VOWEL_NODES.some((v) => v.id === initialSelectedId)) {
      setSelectedId(initialSelectedId);
    }
  }, [initialSelectedId]);

  const visibleVowels = useMemo(() => {
    return VOWEL_NODES.filter((v) => {
      if (nasalityFilter === 'oral') return v.nasality === 'oral';
      if (nasalityFilter === 'nasal') return v.nasality === 'nasal';
      return true;
    });
  }, [nasalityFilter]);

  const selectedVowel =
    VOWEL_NODES.find((v) => v.id === selectedId) ?? visibleVowels[0] ?? VOWEL_NODES[0];

  const handleSelectVowel = (id: string) => {
    setSelectedId(id);
    const v = VOWEL_NODES.find((item) => item.id === id);
    if (v) {
      playPhoneticSynthesis({
        mode: 'vowel',
        f1: v.f1,
        f2: v.f2,
        f3: v.f3,
        nasal: v.nasality === 'nasal',
        voiced: true,
      });
    }
  };

  // Dynamic tongue & lip SVG geometry derived from selectedVowel ratios
  const tongueApexX = 76 + (1 - selectedVowel.tongueFrontRatio) * 38;
  const tongueApexY = 148 - selectedVowel.tongueHeightRatio * 56;
  const tongueDorsumX = 135 + (1 - selectedVowel.tongueFrontRatio) * 52;
  const tongueDorsumY = 148 - selectedVowel.tongueHeightRatio * 64;
  const lipProtrude = selectedVowel.lipRoundingRatio * 12;
  const lipVerticalGap = (1 - selectedVowel.tongueHeightRatio) * 18 + 6;
  const velumDrop = selectedVowel.nasality === 'nasal' ? 18 : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="space-y-2 max-w-3xl">
          <p className="text-xs font-mono text-cyan-700">Módulo IV · Sistema Vocálico e Acústica</p>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
            Triângulo e Quadrilátero Vocálico Interactivo
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            Explore as vogais anteriores, centrais e posteriores, abertas, médias e fechadas, orais e
            nasais. Seleccione qualquer vogal para observar a postura dinâmica da língua, o
            arredondamento dos lábios e as frequências formânticas (F1 e F2).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200">
            <button
              type="button"
              onClick={() => setModelType('triangle')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                modelType === 'triangle'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Triângulo (Português)
            </button>
            <button
              type="button"
              onClick={() => setModelType('quadrilateral')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                modelType === 'quadrilateral'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Quadrilátero AFI
            </button>
          </div>

          <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg border border-slate-200">
            {(['all', 'oral', 'nasal'] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setNasalityFilter(f)}
                className={`px-2.5 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  nasalityFilter === f
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {f === 'all' ? 'Todas' : f === 'oral' ? 'Orais' : 'Nasais'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Interactive Vowel Space Diagram (7 cols) */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-900">
              {modelType === 'triangle'
                ? 'Triângulo Vocálico do Português (Altura × Anterioridade)'
                : 'Quadrilátero Vocálico Cardinal AFI (Espaço Acústico F1 × F2)'}
            </h2>
            <span className="text-xs font-mono text-cyan-700">Clique numa vogal para ouvir</span>
          </div>

          <div className="relative bg-slate-50 border border-slate-200 rounded-xl p-4">
            <svg viewBox="0 0 100 100" className="w-full max-h-[390px]" aria-label="Espaço vocálico interactivo">
              {/* Top Axis Labels */}
              <text x="16" y="6" fontSize="3.2" fontWeight="600" fill="#475569" textAnchor="middle">
                Anterior
              </text>
              <text x="52" y="6" fontSize="3.2" fontWeight="600" fill="#475569" textAnchor="middle">
                Central
              </text>
              <text x="86" y="6" fontSize="3.2" fontWeight="600" fill="#475569" textAnchor="middle">
                Posterior
              </text>

              {/* Left Height Labels */}
              <text x="2" y="16" fontSize="2.7" fill="#64748B">Fechada</text>
              <text x="2" y="41" fontSize="2.7" fill="#64748B">Semifechada</text>
              <text x="2" y="65" fontSize="2.7" fill="#64748B">Semiaberta</text>
              <text x="2" y="87" fontSize="2.7" fill="#64748B">Aberta</text>

              {/* Horizontal Gridlines */}
              {[15, 40, 64, 86].map((y) => (
                <line
                  key={y}
                  x1="12"
                  y1={y}
                  x2="92"
                  y2={y}
                  stroke="#CBD5E1"
                  strokeWidth="0.4"
                  strokeDasharray="1.5 1.5"
                />
              ))}

              {/* Triangle or Quadrilateral Boundary */}
              {modelType === 'triangle' ? (
                <polygon
                  points="16,15 87,15 52,86"
                  fill="#E0F2FE"
                  fillOpacity="0.28"
                  stroke="#0284C7"
                  strokeWidth="0.7"
                />
              ) : (
                <polygon
                  points="14,15 84,15 84,86 46,86"
                  fill="#E0F2FE"
                  fillOpacity="0.28"
                  stroke="#0284C7"
                  strokeWidth="0.7"
                />
              )}

              {/* Vowel Nodes */}
              {visibleVowels.map((v) => {
                const pos = modelType === 'triangle' ? v.trianglePos : v.quadPos;
                const isSelected = v.id === selectedVowel.id;
                const isNasal = v.nasality === 'nasal';
                return (
                  <g
                    key={v.id}
                    className="cursor-pointer"
                    onClick={() => handleSelectVowel(v.id)}
                  >
                    {isSelected && (
                      <circle cx={pos.x} cy={pos.y} r="6.2" fill="#0891B2" opacity="0.2" />
                    )}
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r={isSelected ? 4.3 : 3.5}
                      fill={isSelected ? '#0284C7' : isNasal ? '#0F766E' : '#FFFFFF'}
                      stroke={isSelected ? '#0A1628' : isNasal ? '#0F766E' : '#0284C7'}
                      strokeWidth="0.7"
                    />
                    <text
                      x={pos.x}
                      y={pos.y + 1.4}
                      textAnchor="middle"
                      fontSize="3.8"
                      fontFamily="monospace"
                      fontWeight="700"
                      fill={isSelected || isNasal ? '#FFFFFF' : '#0F172A'}
                    >
                      {v.symbol}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Legend */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
            <div className="flex items-center gap-4">
              <span>Círculo branco: Vogal oral</span>
              <span className="text-teal-700 font-medium">Círculo verde-petróleo: Vogal nasal</span>
            </div>
            <span className="font-mono text-slate-500">Eixo Y ≈ F1 · Eixo X ≈ F2</span>
          </div>
        </div>

        {/* Right: Articulatory Animation + Acoustic Details (5 cols) */}
        <aside className="lg:col-span-5 space-y-5">
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-5">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <p className="text-xs font-mono text-cyan-700">Vogal Seleccionada</p>
                <div className="flex items-baseline gap-3 mt-1">
                  <span className="text-4xl font-mono font-bold text-slate-900">
                    [{selectedVowel.symbol}]
                  </span>
                  <span className="text-sm font-semibold text-slate-700">
                    {selectedVowel.name}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleSelectVowel(selectedVowel.id)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <Volume2 className="w-4 h-4" />
                Ouvir Formantes
              </button>
            </div>

            {/* Animated Articulatory Position + Lip Shape */}
            <div className="bg-[#0A1628] rounded-xl p-4 border border-slate-800 text-slate-100 space-y-3">
              <div className="flex items-center justify-between text-xs font-mono text-cyan-300">
                <span>Postura Articulatória em Tempo Real</span>
                <span>{selectedVowel.nasality === 'nasal' ? 'Véu Abaixo (Nasal)' : 'Véu Elevado (Oral)'}</span>
              </div>

              <div className="grid grid-cols-3 gap-3 items-center">
                {/* Sagittal Oral Tract Animation */}
                <svg viewBox="0 0 260 190" className="col-span-2 w-full h-44 bg-slate-950 rounded-lg border border-slate-800">
                  {/* Palate Roof */}
                  <path d="M 55 72 Q 115 50 175 62" fill="none" stroke="#E2E8F0" strokeWidth="4" strokeLinecap="round" />
                  {/* Dynamic Velum */}
                  <path
                    d={`M 175 62 Q 196 ${68 + velumDrop} 206 ${84 + velumDrop}`}
                    fill="none"
                    stroke={selectedVowel.nasality === 'nasal' ? '#34D399' : '#94A3B8'}
                    strokeWidth="4.5"
                    strokeLinecap="round"
                    style={{ transition: 'all 220ms ease-out' }}
                  />
                  {/* Nasal Cavity Hint */}
                  <path d="M 52 44 Q 120 26 196 46" fill="none" stroke="#334155" strokeWidth="2" />
                  {selectedVowel.nasality === 'nasal' && (
                    <text x="105" y="42" fill="#34D399" fontSize="9" fontFamily="monospace">
                      Ressonância Nasal Activa
                    </text>
                  )}

                  {/* Dynamic Tongue Curve */}
                  <path
                    d={`M 66 155 Q ${tongueApexX} ${tongueApexY} ${tongueDorsumX} ${tongueDorsumY} T 206 146 L 200 174 L 66 174 Z`}
                    fill="#0284C7"
                    fillOpacity="0.68"
                    stroke="#38BDF8"
                    strokeWidth="2.2"
                    style={{ transition: 'all 220ms ease-out' }}
                  />

                  {/* Dynamic Lips */}
                  <ellipse
                    cx={48 - lipProtrude}
                    cy={82 - lipVerticalGap * 0.3}
                    rx="7.5"
                    ry="6"
                    fill="#38BDF8"
                    style={{ transition: 'all 220ms ease-out' }}
                  />
                  <ellipse
                    cx={48 - lipProtrude}
                    cy={100 + lipVerticalGap * 0.65}
                    rx="7.5"
                    ry="6"
                    fill="#38BDF8"
                    style={{ transition: 'all 220ms ease-out' }}
                  />
                </svg>

                {/* Front Lip Rounding Indicator */}
                <div className="bg-slate-950 rounded-lg border border-slate-800 h-44 flex flex-col items-center justify-center p-2">
                  <span className="text-[10px] font-mono text-slate-400 mb-2">Visão Frontal Lábios</span>
                  <svg viewBox="0 0 80 60" className="w-20 h-16">
                    <ellipse
                      cx="40"
                      cy="30"
                      rx={28 - selectedVowel.lipRoundingRatio * 14}
                      ry={7 + (1 - selectedVowel.tongueHeightRatio) * 11 + selectedVowel.lipRoundingRatio * 4}
                      fill="#071224"
                      stroke="#38BDF8"
                      strokeWidth="3.5"
                      style={{ transition: 'all 220ms ease-out' }}
                    />
                  </svg>
                  <span className="text-[11px] font-mono text-cyan-300 text-center mt-2">
                    {selectedVowel.rounding}
                  </span>
                </div>
              </div>
            </div>

            {/* Acoustic Formants & Articulation Matrix */}
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
                <div className="text-[11px] font-mono text-slate-500">F1 (Altura)</div>
                <div className="text-lg font-mono font-bold tabular-nums text-slate-900">
                  {selectedVowel.f1} Hz
                </div>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
                <div className="text-[11px] font-mono text-slate-500">F2 (Avanço)</div>
                <div className="text-lg font-mono font-bold tabular-nums text-slate-900">
                  {selectedVowel.f2} Hz
                </div>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
                <div className="text-[11px] font-mono text-slate-500">F3</div>
                <div className="text-lg font-mono font-bold tabular-nums text-slate-900">
                  {selectedVowel.f3} Hz
                </div>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-500">Altura / Posterioridade:</span>
                <span className="font-semibold text-slate-900 capitalize">
                  {selectedVowel.height} · {selectedVowel.backness}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Exemplo em Português:</span>
                <span className="font-semibold text-slate-900">
                  {selectedVowel.portugueseExample} <span className="font-mono text-cyan-700">{selectedVowel.transcription}</span>
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Variedade:</span>
                <span className="text-slate-700">{selectedVowel.variety}</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
