import React, { useMemo, useState } from 'react';
import { BookOpen, Download, FileText, Play, Printer, Search, X } from 'lucide-react';
import { BIBLIOGRAPHIC_REFERENCES } from '../data/foundations';
import { LIBRARY_RESOURCES, SCIENTIFIC_VIDEOS } from '../data/libraryAndTeachersData';
import { LabSectionId, LibraryResource, ScientificVideoItem } from '../types/lab';
import { ScientificVideoPlayer } from './ScientificVideoPlayer';

interface ModuleLibraryProps {
  onNavigate: (section: LabSectionId) => void;
}

const CATEGORIES = [
  'Todos',
  'Vídeos Educativos',
  'Animações Anatómicas',
  'Atlas do Cérebro e Aparelho Fonador',
  'Quadros Fonéticos',
  'Documentos e Guias PDF',
  'Materiais de Alfabetização',
] as const;

export const ModuleLibrary: React.FC<ModuleLibraryProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeVideo, setActiveVideo] = useState<ScientificVideoItem | null>(SCIENTIFIC_VIDEOS[0]);
  const [openDossier, setOpenDossier] = useState<LibraryResource | null>(null);

  const filteredResources = useMemo(() => {
    return LIBRARY_RESOURCES.filter((res) => {
      if (selectedCategory !== 'Todos' && res.category !== selectedCategory) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        return (
          res.title.toLowerCase().includes(q) ||
          res.summary.toLowerCase().includes(q) ||
          res.category.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [selectedCategory, searchQuery]);

  const handleDownloadDossier = (res: LibraryResource) => {
    if (!res.printableContent) return;
    const text = [
      res.title,
      res.printableContent.subtitle,
      '',
      ...res.printableContent.sections.flatMap((s) => [s.heading, s.body, '']),
      'Referências Bibliográficas:',
      ...res.printableContent.references,
    ].join('\n');
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${res.id}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6 space-y-2 max-w-4xl">
        <p className="text-xs font-mono text-cyan-700">Acervo Científico · Vídeos, Atlas e Documentos</p>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
          Biblioteca Multimédia e Referências
        </h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          Reúne todos os vídeos educativos interactivos com leitor integrado, atlas anatómicos,
          quadros fonéticos, dossiers imprimíveis em PDF e bibliografia académica verificável.
        </p>
      </div>

      {/* Video Player Theater */}
      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <p className="text-xs font-mono text-cyan-700">Secção de Vídeos Educativos</p>
            <h2 className="text-xl font-bold text-slate-900">
              {activeVideo ? activeVideo.title : 'Leitor Científico'}
            </h2>
          </div>
          {activeVideo && (
            <span className="text-xs font-mono text-slate-500">
              {activeVideo.category} · {activeVideo.durationSec}s
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8">
            {activeVideo && <ScientificVideoPlayer video={activeVideo} />}
          </div>
          <div className="lg:col-span-4 space-y-2.5">
            <div className="text-xs font-semibold text-slate-800 mb-1">
              Catálogo de Vídeos ({SCIENTIFIC_VIDEOS.length})
            </div>
            {SCIENTIFIC_VIDEOS.map((vid) => {
              const isSelected = activeVideo?.id === vid.id;
              return (
                <button
                  key={vid.id}
                  type="button"
                  onClick={() => setActiveVideo(vid)}
                  className={`w-full text-left p-4 rounded-xl border transition-colors ${
                    isSelected
                      ? 'bg-[#0A1628] text-white border-[#0A1628]'
                      : 'bg-white text-slate-900 border-slate-200 hover:border-cyan-600'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[11px] font-mono mb-1">
                    <span className={isSelected ? 'text-cyan-300' : 'text-cyan-700'}>
                      {vid.category}
                    </span>
                    <span className="tabular-nums">{vid.durationSec}s</span>
                  </div>
                  <div className="text-sm font-bold flex items-start gap-2">
                    <Play className="w-3.5 h-3.5 mt-1 shrink-0 text-cyan-500" />
                    <span>{vid.title}</span>
                  </div>
                  <p className={`text-xs mt-1.5 line-clamp-2 ${isSelected ? 'text-slate-300' : 'text-slate-600'}`}>
                    {vid.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Filter & Resource Archive */}
      <section className="space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white border border-slate-200 rounded-xl p-4">
          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  selectedCategory === cat
                    ? 'bg-[#0A1628] text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-64 shrink-0">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filtrar biblioteca..."
              className="w-full pl-9 pr-3 py-1.5 text-xs rounded-lg border border-slate-200 focus:outline-none focus:border-cyan-600"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredResources.map((res) => (
            <div
              key={res.id}
              className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="text-[11px] font-mono text-cyan-700">{res.category}</div>
                <h3 className="text-base font-bold text-slate-900">{res.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{res.summary}</p>
              </div>
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <span className="text-[11px] text-slate-500 truncate">{res.sourceNote}</span>
                {res.videoId ? (
                  <button
                    type="button"
                    onClick={() => {
                      const v = SCIENTIFIC_VIDEOS.find((item) => item.id === res.videoId);
                      if (v) setActiveVideo(v);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-cyan-600 text-white text-xs font-semibold whitespace-nowrap shrink-0"
                  >
                    <Play className="w-3 h-3" />
                    Reproduzir
                  </button>
                ) : res.printableContent ? (
                  <button
                    type="button"
                    onClick={() => setOpenDossier(res)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#0A1628] text-white text-xs font-semibold whitespace-nowrap shrink-0"
                  >
                    <FileText className="w-3 h-3" />
                    Abrir Dossier
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => res.targetSection && onNavigate(res.targetSection)}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-300 text-slate-800 hover:bg-slate-50 text-xs font-semibold whitespace-nowrap shrink-0"
                  >
                    <BookOpen className="w-3 h-3" />
                    Explorar
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Verifiable Academic Bibliography */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
        <h2 className="text-lg font-bold text-slate-900">
          Referências Bibliográficas Verificáveis
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {BIBLIOGRAPHIC_REFERENCES.map((ref) => (
            <div key={ref.id} className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 text-xs space-y-1">
              <div className="font-mono text-cyan-700">{ref.domain}</div>
              <div className="text-slate-900">
                <strong>{ref.authors}</strong> ({ref.year}). <em>{ref.title}</em>.
              </div>
              <div className="text-slate-600">{ref.publisherOrJournal}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Printable Dossier Modal */}
      {openDossier && openDossier.printableContent && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white border border-slate-200 rounded-xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 space-y-5 shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <div className="text-xs font-mono text-cyan-700">
                  {openDossier.printableContent.subtitle}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mt-1">{openDossier.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setOpenDossier(null)}
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100"
                aria-label="Fechar dossier"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4">
              {openDossier.printableContent.sections.map((sec) => (
                <div key={sec.heading} className="space-y-1.5">
                  <h4 className="text-sm font-bold text-slate-900">{sec.heading}</h4>
                  <p className="text-xs text-slate-700 leading-relaxed">{sec.body}</p>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-slate-200 space-y-1">
              <div className="text-xs font-semibold text-slate-900">Fontes</div>
              {openDossier.printableContent.references.map((r) => (
                <p key={r} className="text-[11px] text-slate-600">
                  · {r}
                </p>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 pt-2 no-print">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0A1628] text-white text-xs font-semibold"
              >
                <Printer className="w-3.5 h-3.5" />
                Imprimir / Guardar PDF
              </button>
              <button
                type="button"
                onClick={() => handleDownloadDossier(openDossier)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 text-slate-800 text-xs font-semibold"
              >
                <Download className="w-3.5 h-3.5" />
                Descarregar Texto Técnico
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
