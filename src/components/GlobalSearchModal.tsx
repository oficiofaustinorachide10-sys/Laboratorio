import React, { useMemo, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { BRAIN_REGIONS } from '../data/brainData';
import { CLINICAL_CONDITIONS } from '../data/clinicalData';
import { CONCEPTUAL_DISTINCTIONS } from '../data/foundations';
import { IPA_SYMBOLS } from '../data/ipaData';
import { LIBRARY_RESOURCES } from '../data/libraryAndTeachersData';
import { VOCAL_ORGANS } from '../data/vocalTractData';
import { VOWEL_NODES } from '../data/vowelTriangleData';
import { LabSectionId, SearchableItem } from '../types/lab';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (section: LabSectionId, itemId?: string) => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  isOpen,
  onClose,
  onNavigate,
}) => {
  const [query, setQuery] = useState('');

  const allItems = useMemo<SearchableItem[]>(() => {
    const list: SearchableItem[] = [];
    BRAIN_REGIONS.forEach((r) =>
      list.push({
        id: `brain-${r.id}`,
        title: r.name,
        category: 'Módulo I · Cérebro e Linguagem',
        description: r.anatomicalLocation,
        section: 'brain',
        targetItemId: r.id,
      })
    );
    VOCAL_ORGANS.forEach((o) =>
      list.push({
        id: `organ-${o.id}`,
        title: o.name,
        category: 'Módulo II · Aparelho Fonador',
        description: o.speechRole,
        section: 'vocal-tract',
        targetItemId: o.id,
      })
    );
    IPA_SYMBOLS.forEach((s) =>
      list.push({
        id: `ipa-${s.id}`,
        title: `[${s.symbol}] — ${s.classification}`,
        category: 'Módulo III · Quadro AFI',
        description: `Exemplo: ${s.portugueseExample} (${s.transcription})`,
        section: 'ipa',
        targetItemId: s.id,
      })
    );
    VOWEL_NODES.forEach((v) =>
      list.push({
        id: `vowel-${v.id}`,
        title: `Vogal [${v.symbol}] (${v.name})`,
        category: 'Módulo IV · Triângulo Vocálico',
        description: `F1 ${v.f1} Hz · F2 ${v.f2} Hz · Ex.: ${v.portugueseExample}`,
        section: 'vowel-triangle',
        targetItemId: v.id,
      })
    );
    CLINICAL_CONDITIONS.forEach((c) =>
      list.push({
        id: `clin-${c.id}`,
        title: c.name,
        category: 'Módulo VII · Dificuldades da Fala e Linguagem',
        description: c.primaryMechanism,
        section: 'disorders',
        targetItemId: c.id,
      })
    );
    CONCEPTUAL_DISTINCTIONS.forEach((d) =>
      list.push({
        id: `conc-${d.term}`,
        title: d.term,
        category: 'Fundamentos Científicos',
        description: d.definition,
        section: 'home',
      })
    );
    LIBRARY_RESOURCES.forEach((res) =>
      list.push({
        id: `lib-${res.id}`,
        title: res.title,
        category: `Biblioteca · ${res.category}`,
        description: res.summary,
        section: res.targetSection ?? 'library',
      })
    );
    return list;
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems.slice(0, 10);
    return allItems
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
      )
      .slice(0, 14);
  }, [query, allItems]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 flex items-start justify-center p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label="Pesquisar conteúdos do Laboratório Linguístico"
    >
      <div className="bg-white border border-slate-200 rounded-xl w-full max-w-2xl overflow-hidden shadow-2xl mt-8">
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200">
          <Search className="w-4 h-4 text-slate-500 shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Pesquisar regiões cerebrais, órgãos fonadores, símbolos AFI, vogais, afasia..."
            className="w-full text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
            aria-label="Fechar pesquisa"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto divide-y divide-slate-100">
          {results.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-500">
              Nenhum conteúdo encontrado para «{query}». Tente pesquisar por «Broca», «glote», «nasal» ou «afasia».
            </div>
          ) : (
            results.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onNavigate(item.section, item.targetItemId);
                  onClose();
                }}
                className="w-full text-left px-5 py-3.5 hover:bg-slate-50 transition-colors flex items-center justify-between gap-4"
              >
                <div className="min-w-0">
                  <div className="text-xs text-cyan-700 font-medium mb-0.5">{item.category}</div>
                  <div className="text-sm font-semibold text-slate-900 truncate">{item.title}</div>
                  <div className="text-xs text-slate-600 line-clamp-1 mt-0.5">{item.description}</div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
