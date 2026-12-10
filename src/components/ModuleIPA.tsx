import React, { useEffect, useMemo, useState } from 'react';
import { Filter, Info, Volume2 } from 'lucide-react';
import { IPA_MANNERS, IPA_PLACES, IPA_SYMBOLS } from '../data/ipaData';
import { playPhoneticSynthesis, speakPortugueseWord } from '../utils/acousticSynth';

interface ModuleIPAProps {
  initialSelectedId?: string;
}

export const ModuleIPA: React.FC<ModuleIPAProps> = ({ initialSelectedId }) => {
  const [selectedId, setSelectedId] = useState<string>(initialSelectedId || IPA_SYMBOLS[0].id);
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'pulmonic' | 'non-pulmonic' | 'vowel' | 'diphthong'>('all');
  const [voicingFilter, setVoicingFilter] = useState<'all' | 'surdo' | 'sonoro'>('all');
  const [nasalityFilter, setNasalityFilter] = useState<'all' | 'oral' | 'nasal'>('all');
  const [portugueseOnly, setPortugueseOnly] = useState<boolean>(false);
  const [speechNotice, setSpeechNotice] = useState<string | null>(null);

  useEffect(() => {
    if (initialSelectedId && IPA_SYMBOLS.some((s) => s.id === initialSelectedId)) {
      setSelectedId(initialSelectedId);
    }
  }, [initialSelectedId]);

  const filteredSymbols = useMemo(() => {
    return IPA_SYMBOLS.filter((s) => {
      if (categoryFilter !== 'all' && s.category !== categoryFilter) return false;
      if (voicingFilter !== 'all' && s.voicing !== voicingFilter) return false;
      if (nasalityFilter !== 'all' && s.nasality !== nasalityFilter) return false;
      if (portugueseOnly && !s.inPortuguese) return false;
      return true;
    });
  }, [categoryFilter, voicingFilter, nasalityFilter, portugueseOnly]);

  const selectedSymbol =
    IPA_SYMBOLS.find((s) => s.id === selectedId) ?? filteredSymbols[0] ?? IPA_SYMBOLS[0];

  const handlePlayAcoustic = () => {
    setSpeechNotice(null);
    playPhoneticSynthesis(selectedSymbol.synthConfig);
  };

  const handlePlayPortugueseExample = () => {
    const word = selectedSymbol.portugueseExample.split('/')[0].split('(')[0].trim();
    const varietyCode = selectedSymbol.variety.includes('PB') && !selectedSymbol.variety.includes('PE')
      ? 'pt-BR'
      : 'pt-PT';
    const ok = speakPortugueseWord(word, varietyCode);
    if (!ok) {
      setSpeechNotice('Síntese de voz do navegador indisponível neste dispositivo.');
    } else {
      setSpeechNotice(`Reproduzido por síntese de voz (${varietyCode}) como apoio didáctico à variedade indicada.`);
    }
  };

  const pulmonicMatches = (manner: string, place: string) =>
    filteredSymbols.filter(
      (s) => s.category === 'pulmonic' && s.manner === manner && s.place === place
    );

  const nonPulmonicList = filteredSymbols.filter((s) => s.category === 'non-pulmonic');
  const vowelList = filteredSymbols.filter((s) => s.category === 'vowel');
  const diphthongList = filteredSymbols.filter((s) => s.category === 'diphthong');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6 space-y-2 max-w-4xl">
        <p className="text-xs font-mono text-cyan-700">Módulo III · Fonética Articulatória e Transcrição</p>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
          Quadro Interactivo do Alfabeto Fonético Internacional (AFI)
        </h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          Organização científica por ponto e modo de articulação, sonoridade, nasalidade e
          mecanismo de corrente de ar. Na tabela pulmónica, os símbolos à esquerda representam sons
          surdos e os da direita representam sons sonoros.
        </p>
      </div>

      {/* Interactive Filter Toolbar */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 mr-1">
            <Filter className="w-3.5 h-3.5 text-cyan-700" />
            Categoria:
          </span>
          {(
            [
              ['all', 'Todos'],
              ['pulmonic', 'Pulmónicas'],
              ['non-pulmonic', 'Não Pulmónicas'],
              ['vowel', 'Vogais'],
              ['diphthong', 'Ditongos'],
            ] as const
          ).map(([val, label]) => (
            <button
              key={val}
              type="button"
              onClick={() => setCategoryFilter(val)}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                categoryFilter === val
                  ? 'bg-[#0A1628] text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            aria-label="Filtrar por sonoridade"
            value={voicingFilter}
            onChange={(e) => setVoicingFilter(e.target.value as 'all' | 'surdo' | 'sonoro')}
            className="px-3 py-1.5 rounded-md border border-slate-200 text-xs bg-white text-slate-800"
          >
            <option value="all">Sonoridade: Todas</option>
            <option value="surdo">Apenas Surdos</option>
            <option value="sonoro">Apenas Sonoros</option>
          </select>

          <select
            aria-label="Filtrar por nasalidade"
            value={nasalityFilter}
            onChange={(e) => setNasalityFilter(e.target.value as 'all' | 'oral' | 'nasal')}
            className="px-3 py-1.5 rounded-md border border-slate-200 text-xs bg-white text-slate-800"
          >
            <option value="all">Oral / Nasal: Todos</option>
            <option value="oral">Apenas Orais</option>
            <option value="nasal">Apenas Nasais</option>
          </select>

          <button
            type="button"
            onClick={() => setPortugueseOnly((p) => !p)}
            className={`px-3 py-1.5 rounded-md text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
              portugueseOnly
                ? 'bg-cyan-50 border-cyan-600 text-cyan-900'
                : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
            }`}
          >
            {portugueseOnly ? 'Apenas Português (Activo)' : 'Mostrar Só Português'}
          </button>
        </div>
      </div>

      {/* Main Split: IPA Tables (8 cols) + Symbol Inspector (4 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-6">
          {/* 1. Pulmonic Consonants 2D Matrix */}
          {(categoryFilter === 'all' || categoryFilter === 'pulmonic') && (
            <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
              <div className="px-4 py-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                <h2 className="text-sm font-bold text-slate-900">
                  Consoantes Pulmónicas (Ponto × Modo de Articulação)
                </h2>
                <span className="text-xs font-mono text-slate-500">
                  Esquerda: surda · Direita: sonora
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[680px]">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50/70">
                      <th className="p-2.5 text-[11px] font-mono text-slate-500">Modo \ Ponto</th>
                      {IPA_PLACES.map((place) => (
                        <th key={place} className="p-2.5 text-[11px] font-semibold text-slate-700 text-center">
                          {place}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {IPA_MANNERS.map((manner) => (
                      <tr key={manner}>
                        <td className="p-2.5 text-xs font-medium text-slate-800 bg-slate-50/40 whitespace-nowrap">
                          {manner}
                        </td>
                        {IPA_PLACES.map((place) => {
                          const items = pulmonicMatches(manner, place);
                          return (
                            <td key={place} className="p-1.5 text-center border-l border-slate-100">
                              {items.length === 0 ? (
                                <span className="text-slate-300 text-xs select-none">—</span>
                              ) : (
                                <div className="inline-flex items-center justify-center gap-1">
                                  {items.map((item) => {
                                    const active = item.id === selectedSymbol.id;
                                    return (
                                      <button
                                        key={item.id}
                                        type="button"
                                        onClick={() => {
                                          setSelectedId(item.id);
                                          playPhoneticSynthesis(item.synthConfig);
                                        }}
                                        title={`${item.classification} (${item.portugueseExample})`}
                                        className={`w-9 h-9 rounded-lg font-mono text-base font-semibold transition-colors ${
                                          active
                                            ? 'bg-cyan-600 text-white'
                                            : 'bg-slate-50 hover:bg-cyan-50 text-slate-900 border border-slate-200'
                                        }`}
                                      >
                                        {item.symbol}
                                      </button>
                                    );
                                  })}
                                </div>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* 2. Non-Pulmonic Consonants */}
          {(categoryFilter === 'all' || categoryFilter === 'non-pulmonic') &&
            nonPulmonicList.length > 0 && (
              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
                <div className="space-y-1">
                  <h2 className="text-sm font-bold text-slate-900">
                    Consoantes Não Pulmónicas (Cliques, Implosivas e Ejectivas)
                  </h2>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Produzidas sem fluxo aéreo pulmonar: recorrem a mecanismos glotálicos (subida ou
                    descida da laringe fechada) ou veláricos (rarefacção na cavidade oral). Não
                    ocorrem como fonemas no português padrão, mas integram o inventário AFI universal.
                  </p>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {nonPulmonicList.map((item) => {
                    const active = item.id === selectedSymbol.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setSelectedId(item.id);
                          playPhoneticSynthesis(item.synthConfig);
                        }}
                        className={`p-3 rounded-lg border text-left transition-colors ${
                          active
                            ? 'bg-[#0A1628] text-white border-[#0A1628]'
                            : 'bg-slate-50 hover:border-cyan-600 border-slate-200 text-slate-900'
                        }`}
                      >
                        <div className="font-mono text-xl font-bold">{item.symbol}</div>
                        <div className={`text-xs font-medium mt-1 ${active ? 'text-cyan-300' : 'text-slate-700'}`}>
                          {item.manner}
                        </div>
                        <div className={`text-[11px] ${active ? 'text-slate-300' : 'text-slate-500'}`}>
                          {item.place}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

          {/* 3. Vowels & Diphthongs */}
          {(categoryFilter === 'all' || categoryFilter === 'vowel' || categoryFilter === 'diphthong') && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {vowelList.length > 0 && (
                <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
                  <h2 className="text-sm font-bold text-slate-900">Vogais (Orais e Nasais)</h2>
                  <div className="grid grid-cols-4 gap-2">
                    {vowelList.map((item) => {
                      const active = item.id === selectedSymbol.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            setSelectedId(item.id);
                            playPhoneticSynthesis(item.synthConfig);
                          }}
                          className={`py-2.5 px-2 rounded-lg border text-center transition-colors ${
                            active
                              ? 'bg-cyan-600 text-white border-cyan-600'
                              : 'bg-slate-50 hover:bg-cyan-50 border-slate-200 text-slate-900'
                          }`}
                        >
                          <div className="font-mono text-lg font-bold">{item.symbol}</div>
                          <div className={`text-[10px] ${active ? 'text-cyan-100' : 'text-slate-500'}`}>
                            {item.nasality}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {diphthongList.length > 0 && (
                <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
                  <h2 className="text-sm font-bold text-slate-900">Ditongos (Orais e Nasais)</h2>
                  <div className="grid grid-cols-3 gap-2">
                    {diphthongList.map((item) => {
                      const active = item.id === selectedSymbol.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            setSelectedId(item.id);
                            playPhoneticSynthesis(item.synthConfig);
                          }}
                          className={`py-2.5 px-2 rounded-lg border text-center transition-colors ${
                            active
                              ? 'bg-cyan-600 text-white border-cyan-600'
                              : 'bg-slate-50 hover:bg-cyan-50 border-slate-200 text-slate-900'
                          }`}
                        >
                          <div className="font-mono text-base font-bold">{item.symbol}</div>
                          <div className={`text-[10px] ${active ? 'text-cyan-100' : 'text-slate-500'}`}>
                            {item.nasality}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Symbol Detail Inspector (4 cols) */}
        <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-6 space-y-5 lg:sticky lg:top-20">
          <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
            <div>
              <p className="text-xs font-mono text-cyan-700">Símbolo AFI Seleccionado</p>
              <div className="text-5xl font-mono font-bold text-slate-900 mt-1">
                [{selectedSymbol.symbol}]
              </div>
            </div>
            <div className="text-right text-xs text-slate-500 space-y-1">
              <div className="font-mono">{selectedSymbol.voicing}</div>
              <div className="font-mono">{selectedSymbol.nasality}</div>
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-slate-500">
                Classificação Fonética
              </div>
              <p className="text-sm font-semibold text-slate-900 mt-0.5">
                {selectedSymbol.classification}
              </p>
            </div>

            <div>
              <div className="text-xs font-mono uppercase tracking-wider text-slate-500">
                Descrição Articulatória
              </div>
              <p className="text-sm text-slate-700 leading-relaxed mt-0.5">
                {selectedSymbol.articulatoryDescription}
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 space-y-1.5">
              <div className="text-xs font-mono text-slate-500">Exemplo e Transcrição</div>
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-base font-bold text-slate-900">
                  {selectedSymbol.portugueseExample}
                </span>
                <span className="text-sm font-mono text-cyan-800 font-semibold">
                  {selectedSymbol.transcription}
                </span>
              </div>
              <div className="text-xs text-slate-600">
                Variedade identificada: <strong>{selectedSymbol.variety}</strong>
              </div>
            </div>
          </div>

          {/* Transparent Audio Controls */}
          <div className="space-y-2.5 pt-2 border-t border-slate-200">
            <button
              type="button"
              onClick={handlePlayAcoustic}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#0A1628] hover:bg-slate-800 text-white text-xs font-semibold transition-colors"
            >
              <Volume2 className="w-4 h-4 text-cyan-400" />
              Ouvir Síntese Acústica [{selectedSymbol.symbol}]
            </button>

            {selectedSymbol.inPortuguese && (
              <button
                type="button"
                onClick={handlePlayPortugueseExample}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-800 text-xs font-medium transition-colors"
              >
                <Volume2 className="w-4 h-4 text-cyan-700" />
                Ouvir Palavra Exemplo (Síntese Vocal)
              </button>
            )}

            <div className="flex items-start gap-2 text-[11px] text-slate-500 leading-relaxed pt-1">
              <Info className="w-3.5 h-3.5 text-cyan-700 shrink-0 mt-0.5" />
              <span>
                Nota metodológica: o áudio acústico é gerado por filtragem de formantes/ruído em
                Web Audio API como modelo didáctico; a pronúncia de palavras utiliza a síntese de voz
                do sistema para a variedade indicada, não substituindo gravações humanas de corpus.
              </span>
            </div>
            {speechNotice && (
              <p className="text-[11px] font-medium text-cyan-800 bg-cyan-50 border border-cyan-200 rounded-md p-2">
                {speechNotice}
              </p>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
};
