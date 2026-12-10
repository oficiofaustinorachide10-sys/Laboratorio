import React, { useState } from 'react';
import { Volume2 } from 'lucide-react';
import {
  EVOLUTION_MILESTONES,
  HOCKETT_COMPARISON,
  SPECIES_PROFILES,
} from '../data/comparativeData';
import { SCIENTIFIC_VIDEOS } from '../data/libraryAndTeachersData';
import { playBioacousticDemo, playPhoneticSynthesis } from '../utils/acousticSynth';
import { ScientificImage } from './ScientificImage';
import { ScientificVideoPlayer } from './ScientificVideoPlayer';

export const ModuleComparative: React.FC = () => {
  const [selectedSpeciesId, setSelectedSpeciesId] = useState<'primate' | 'dolphin' | 'songbird' | 'human'>('primate');
  const activeProfile =
    SPECIES_PROFILES.find((s) => s.id === selectedSpeciesId) ?? SPECIES_PROFILES[0];
  const comparativeVideo = SCIENTIFIC_VIDEOS.find((v) => v.id === 'vid-evolucao-animal') ?? SCIENTIFIC_VIDEOS[0];

  const handlePlaySpeciesAudio = () => {
    if (activeProfile.bioacousticType) {
      playBioacousticDemo(activeProfile.bioacousticType);
    } else {
      playPhoneticSynthesis({ mode: 'vowel', f1: 750, f2: 1280, f3: 2500, voiced: true });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      {/* Header with Central Question */}
      <div className="border-b border-slate-200 pb-6 space-y-3 max-w-4xl">
        <p className="text-xs font-mono text-cyan-700">Módulo V · Linguística Comparada e Bioacústica</p>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight [text-wrap:balance]">
          Linguagem Humana e Comunicação Animal
        </h1>
        <p className="text-lg font-semibold text-cyan-800">
          Questão central: «Por que razão os outros animais não falam como os seres humanos?»
        </p>
        <p className="text-sm text-slate-600 leading-relaxed">
          Muitas espécies animais possuem comunicação rica, cognição social avançada e aprendizagem
          vocal. A diferença não está em «os animais não comunicarem», mas na convergência única de
          controlo cortical laríngeo, sintaxe recursiva e produtividade simbólica aberta no Homo sapiens.
        </p>
      </div>

      {/* Interactive Species Comparator */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-center gap-2">
          {SPECIES_PROFILES.map((sp) => (
            <button
              key={sp.id}
              type="button"
              onClick={() => setSelectedSpeciesId(sp.id)}
              className={`px-4 py-2 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
                selectedSpeciesId === sp.id
                  ? 'bg-[#0A1628] text-white border-[#0A1628]'
                  : 'bg-white text-slate-700 border-slate-200 hover:border-cyan-600'
              }`}
            >
              {sp.speciesTitle}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="lg:col-span-5 relative min-h-[280px] bg-slate-900">
            <ScientificImage
              src={activeProfile.imagePath}
              alt={`Fotografia científica de ${activeProfile.speciesTitle}`}
              className="w-full h-full object-cover"
              fallbackTitle={activeProfile.speciesTitle}
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent p-4">
              <div className="text-xs font-mono text-cyan-300 italic">{activeProfile.scientificName}</div>
              <div className="text-base font-bold text-white">{activeProfile.speciesTitle}</div>
            </div>
          </div>

          <div className="lg:col-span-7 p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
              <h2 className="text-xl font-bold text-slate-900">{activeProfile.speciesTitle}</h2>
              <button
                type="button"
                onClick={handlePlaySpeciesAudio}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <Volume2 className="w-3.5 h-3.5" />
                {activeProfile.bioacousticType ? 'Ouvir Padrão Bioacústico Sintético' : 'Ouvir Formante Humano [a]'}
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 space-y-1">
                <div className="font-mono text-cyan-800 font-semibold">Órgão &amp; Anatomia Vocal</div>
                <p className="text-slate-700 leading-relaxed">{activeProfile.vocalOrgan}</p>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 space-y-1">
                <div className="font-mono text-cyan-800 font-semibold">Aprendizagem Vocal</div>
                <p className="text-slate-700 leading-relaxed">{activeProfile.vocalLearning}</p>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 space-y-1">
                <div className="font-mono text-cyan-800 font-semibold">Capacidades Cognitivas</div>
                <p className="text-slate-700 leading-relaxed">{activeProfile.cognitiveAbilities}</p>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 space-y-1">
                <div className="font-mono text-cyan-800 font-semibold">Sistema Comunicativo</div>
                <p className="text-slate-700 leading-relaxed">{activeProfile.communicationSystem}</p>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="text-xs font-semibold text-slate-900">Limites estruturais face à linguagem humana</div>
              <p className="text-xs text-slate-700 leading-relaxed">{activeProfile.structuralLimits}</p>
            </div>

            <ul className="space-y-1 pt-2 border-t border-slate-200">
              {activeProfile.keyFacts.map((fact) => (
                <li key={fact} className="text-xs text-slate-600 flex gap-2">
                  <span className="text-cyan-700 font-bold" aria-hidden="true">·</span>
                  <span>{fact}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Evolutionary Milestones */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-slate-900">
          Factores Evolutivos da Linguagem Humana
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {EVOLUTION_MILESTONES.map((m, idx) => (
            <div key={m.id} className="bg-white border border-slate-200 rounded-xl p-5 space-y-2">
              <div className="text-xs font-mono text-cyan-700">0{idx + 1}. Marco Evolutivo</div>
              <h3 className="text-sm font-bold text-slate-900">{m.title}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{m.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Hockett Comparison Table */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-5 py-4 bg-slate-50 border-b border-slate-200">
          <h2 className="text-base font-bold text-slate-900">
            Quadro Comparativo: Propriedades Estruturais da Comunicação
          </h2>
          <p className="text-xs text-slate-600 mt-0.5">
            Baseado nas propriedades de desenho de Charles Hockett e na biolinguística contemporânea.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[700px]">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/60">
                <th className="p-3.5 text-xs font-semibold text-slate-700">Propriedade</th>
                <th className="p-3.5 text-xs font-semibold text-slate-700">Linguagem Humana</th>
                <th className="p-3.5 text-xs font-semibold text-slate-700">Primatas Não Humanos</th>
                <th className="p-3.5 text-xs font-semibold text-slate-700">Golfinhos e Aves Canoras</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-xs">
              {HOCKETT_COMPARISON.map((row) => (
                <tr key={row.feature} className="align-top">
                  <td className="p-3.5">
                    <div className="font-bold text-slate-900">{row.feature}</div>
                    <div className="text-slate-500 mt-0.5">{row.description}</div>
                  </td>
                  <td className="p-3.5 font-medium text-cyan-900 bg-cyan-50/40">{row.humanLanguage}</td>
                  <td className="p-3.5 text-slate-700">{row.nonHumanPrimates}</td>
                  <td className="p-3.5 text-slate-700">{row.dolphinsSongbirds}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Educational Video */}
      <section className="space-y-4">
        <div className="space-y-1">
          <p className="text-xs font-mono text-cyan-700">Vídeo Educativo Integrado</p>
          <h2 className="text-xl font-bold text-slate-900">{comparativeVideo.title}</h2>
        </div>
        <ScientificVideoPlayer video={comparativeVideo} />
      </section>
    </div>
  );
};
