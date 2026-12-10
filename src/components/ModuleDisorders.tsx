import React, { useState } from 'react';
import { AlertCircle, Stethoscope } from 'lucide-react';
import {
  CLINICAL_CONDITIONS,
  SPEECH_LANGUAGE_VOICE_COMPARISON,
} from '../data/clinicalData';

interface ModuleDisordersProps {
  initialSelectedId?: string;
}

export const ModuleDisorders: React.FC<ModuleDisordersProps> = ({ initialSelectedId }) => {
  const [selectedId, setSelectedId] = useState<string>(
    initialSelectedId || CLINICAL_CONDITIONS[0].id
  );

  const selected =
    CLINICAL_CONDITIONS.find((c) => c.id === selectedId) ?? CLINICAL_CONDITIONS[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Header + Mandatory Educational Non-Diagnostic Notice */}
      <div className="space-y-4 border-b border-slate-200 pb-6">
        <div className="space-y-2 max-w-4xl">
          <p className="text-xs font-mono text-cyan-700">Módulo VII · Educação Clínica e Ciências da Fala</p>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
            Dificuldades da Fala e da Linguagem
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            Compreenda a natureza distinta das afasias, apraxia da fala, disartria, perturbações dos
            sons da fala e perturbação do desenvolvimento da linguagem, relacionando cada condição
            com o nível anatómico e funcional envolvido.
          </p>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3 max-w-4xl">
          <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
          <div className="text-xs text-amber-950 leading-relaxed">
            <strong>Nota Ética e Académica:</strong> Esta secção tem carácter exclusivamente
            educativo e informativo. Não realiza avaliações clínicas nem substitui o diagnóstico
            efectuado por Terapeutas da Fala, Neurologistas ou equipas clínicas especializadas.
          </div>
        </div>
      </div>

      {/* Interactive Anatomical Cascade & Condition Selector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 space-y-4">
          <h2 className="text-sm font-bold text-slate-900">
            Seleccione uma Condição para Inspeccionar
          </h2>
          <div className="space-y-2">
            {CLINICAL_CONDITIONS.map((cond) => {
              const active = cond.id === selected.id;
              return (
                <button
                  key={cond.id}
                  type="button"
                  onClick={() => setSelectedId(cond.id)}
                  className={`w-full text-left p-4 rounded-xl border transition-colors ${
                    active
                      ? 'bg-[#0A1628] text-white border-[#0A1628]'
                      : 'bg-white text-slate-900 border-slate-200 hover:border-cyan-600'
                  }`}
                >
                  <div className={`text-[11px] font-mono ${active ? 'text-cyan-300' : 'text-cyan-700'}`}>
                    {cond.domain}
                  </div>
                  <div className="text-sm font-bold mt-0.5">{cond.name}</div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-6">
          {/* Animated Neuro-Anatomical Cascade Diagram */}
          <div className="bg-slate-950 rounded-xl p-4 border border-slate-800 text-slate-100 space-y-3">
            <div className="flex items-center justify-between text-xs font-mono text-cyan-300">
              <span>Localização Funcional na Cadeia da Comunicação</span>
              <span>{selected.domain}</span>
            </div>
            <svg viewBox="0 0 560 120" className="w-full h-28" aria-label="Cadeia neuroanatómica da comunicação">
              {[
                { id: 'cortex', x: 20, label: '1. Redes Corticais', sub: 'Linguagem' },
                { id: 'planning', x: 155, label: '2. Programação', sub: 'Planos Motores' },
                { id: 'neuromuscular', x: 290, label: '3. Vias & Músculos', sub: 'Execução' },
                { id: 'articulators', x: 425, label: '4. Articuladores', sub: 'Fala & Voz' },
              ].map((box, idx) => {
                const isFocus =
                  selected.anatomicalFocus === box.id ||
                  (selected.anatomicalFocus === 'development' && idx === 0);
                return (
                  <g key={box.id}>
                    <rect
                      x={box.x}
                      y="24"
                      width="115"
                      height="68"
                      rx="8"
                      fill={isFocus ? '#0891B2' : '#0F172A'}
                      fillOpacity={isFocus ? 0.32 : 1}
                      stroke={isFocus ? '#22D3EE' : '#334155'}
                      strokeWidth={isFocus ? 2.2 : 1.2}
                    />
                    <text x={box.x + 57} y="52" textAnchor="middle" fill="#F8FAFC" fontSize="11" fontWeight="700">
                      {box.label}
                    </text>
                    <text x={box.x + 57} y="70" textAnchor="middle" fill={isFocus ? '#67E8F9' : '#94A3B8'} fontSize="10">
                      {box.sub}
                    </text>
                    {idx < 3 && (
                      <line
                        x1={box.x + 115}
                        y1="58"
                        x2={box.x + 135}
                        y2="58"
                        stroke="#38BDF8"
                        strokeWidth="2"
                      />
                    )}
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="space-y-4">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-3">
              <div>
                <div className="text-xs font-mono text-cyan-700">{selected.domain}</div>
                <h2 className="text-xl font-bold text-slate-900 mt-0.5">{selected.name}</h2>
              </div>
              <Stethoscope className="w-5 h-5 text-cyan-700 shrink-0" />
            </div>

            <div>
              <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 mb-1">
                Mecanismo Principal
              </h3>
              <p className="text-sm text-slate-800 leading-relaxed">{selected.primaryMechanism}</p>
            </div>

            <div>
              <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 mb-1.5">
                Características Observáveis
              </h3>
              <ul className="space-y-1.5">
                {selected.characteristics.map((ch) => (
                  <li key={ch} className="text-sm text-slate-700 leading-relaxed flex gap-2">
                    <span className="text-cyan-700 font-bold" aria-hidden="true">·</span>
                    <span>{ch}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 mb-1.5">
                Possíveis Causas Documentadas
              </h3>
              <ul className="space-y-1">
                {selected.possibleCauses.map((cause) => (
                  <li key={cause} className="text-xs text-slate-700 flex gap-2">
                    <span className="text-slate-400" aria-hidden="true">·</span>
                    <span>{cause}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4">
              <div className="text-xs font-bold text-slate-900 mb-1">Distinção Fundamental</div>
              <p className="text-xs text-slate-700 leading-relaxed">{selected.keyDistinction}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Speech vs Language vs Voice Table */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-5 py-4 bg-slate-50 border-b border-slate-200">
          <h2 className="text-base font-bold text-slate-900">
            Distinção Científica: Voz vs. Fala vs. Linguagem
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[650px]">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/60 text-xs text-slate-700">
                <th className="p-3.5 font-semibold">Dimensão</th>
                <th className="p-3.5 font-semibold">Base Anatómica</th>
                <th className="p-3.5 font-semibold">Função na Comunicação</th>
                <th className="p-3.5 font-semibold">Exemplos de Alterações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-xs">
              {SPEECH_LANGUAGE_VOICE_COMPARISON.map((row) => (
                <tr key={row.dimension} className="align-top">
                  <td className="p-3.5 font-bold text-cyan-900">{row.dimension}</td>
                  <td className="p-3.5 text-slate-700">{row.anatomy}</td>
                  <td className="p-3.5 text-slate-700">{row.function}</td>
                  <td className="p-3.5 text-slate-700">{row.exampleDifficulty}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
