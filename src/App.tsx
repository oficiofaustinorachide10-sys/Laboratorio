import { useEffect, useState } from 'react';
import { Cloud, LogIn, LogOut, Menu, Search, X } from 'lucide-react';
import { useFirebase } from './context/FirebaseContext';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { HomePage } from './components/HomePage';
import { ModuleBrain } from './components/ModuleBrain';
import { ModuleComparative } from './components/ModuleComparative';
import { ModuleDisorders } from './components/ModuleDisorders';
import { ModuleExperiments } from './components/ModuleExperiments';
import { ModuleIPA } from './components/ModuleIPA';
import { ModuleLibrary } from './components/ModuleLibrary';
import { ModuleLiteracy } from './components/ModuleLiteracy';
import { ModuleTeachers } from './components/ModuleTeachers';
import { ModuleVocalTract } from './components/ModuleVocalTract';
import { ModuleVowelTriangle } from './components/ModuleVowelTriangle';
import { WelcomeScreen } from './components/WelcomeScreen';
import { LabSectionId } from './types/lab';

const MODULE_NAV_ITEMS: { id: LabSectionId; shortLabel: string }[] = [
  { id: 'brain', shortLabel: 'I. Cérebro' },
  { id: 'vocal-tract', shortLabel: 'II. Aparelho Fonador' },
  { id: 'ipa', shortLabel: 'III. Quadro AFI' },
  { id: 'vowel-triangle', shortLabel: 'IV. Triângulo Vocálico' },
  { id: 'comparative', shortLabel: 'V. Comunicação Animal' },
  { id: 'literacy', shortLabel: 'VI. Alfabetização' },
  { id: 'disorders', shortLabel: 'VII. Fala e Linguagem' },
];

const CORE_MODULE_SET = new Set<LabSectionId>(MODULE_NAV_ITEMS.map((m) => m.id));

export default function App() {
  const { user, signInWithGoogle, logout } = useFirebase();
  const [showWelcome, setShowWelcome] = useState(true);
  const [activeSection, setActiveSection] = useState<LabSectionId>('home');
  const [selectedItemId, setSelectedItemId] = useState<string | undefined>(undefined);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigateTo = (section: LabSectionId, itemId?: string) => {
    setShowWelcome(false);
    setActiveSection(section);
    setSelectedItemId(itemId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  if (showWelcome) {
    return <WelcomeScreen onEnterLab={() => setShowWelcome(false)} />;
  }

  const isInsideModule = CORE_MODULE_SET.has(activeSection);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Strictly 3-Zone Top Bar Contract: [Brand wordmark] — [5 concise nav links] — [1 primary CTA] */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="text-lg font-display font-bold tracking-tight text-[#0A1628] whitespace-nowrap shrink-0 hover:text-cyan-700 transition-colors"
          >
            Laboratório Linguístico
          </button>

          {/* Zone 2: 5 concise single-line text nav links */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
            <button
              type="button"
              onClick={() => navigateTo('home')}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-slate-950 ${
                activeSection === 'home' ? 'text-cyan-700 font-semibold underline underline-offset-8' : ''
              }`}
            >
              Início
            </button>
            <button
              type="button"
              onClick={() => navigateTo('brain')}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-slate-950 ${
                isInsideModule ? 'text-cyan-700 font-semibold underline underline-offset-8' : ''
              }`}
            >
              Módulos
            </button>
            <button
              type="button"
              onClick={() => navigateTo('experiments')}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-slate-950 ${
                activeSection === 'experiments' ? 'text-cyan-700 font-semibold underline underline-offset-8' : ''
              }`}
            >
              Experiências
            </button>
            <button
              type="button"
              onClick={() => navigateTo('library')}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-slate-950 ${
                activeSection === 'library' ? 'text-cyan-700 font-semibold underline underline-offset-8' : ''
              }`}
            >
              Biblioteca
            </button>
            <button
              type="button"
              onClick={() => navigateTo('teachers')}
              className={`whitespace-nowrap shrink-0 transition-colors hover:text-slate-950 ${
                activeSection === 'teachers' ? 'text-cyan-700 font-semibold underline underline-offset-8' : ''
              }`}
            >
              Docentes
            </button>
          </nav>

          {/* Zone 3: 1 Primary Action + Mobile menu button */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => navigateTo(isInsideModule ? 'experiments' : 'brain')}
              className="hidden sm:inline-flex px-4 py-2 text-xs font-semibold text-white bg-[#0A1628] hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap shrink-0"
            >
              Entrar no Laboratório
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((o) => !o)}
              className="md:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100"
              aria-label="Abrir navegação"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-1.5">
            {(
              [
                ['home', 'Início'],
                ['brain', 'Módulo I — Cérebro e Linguagem'],
                ['vocal-tract', 'Módulo II — Aparelho Fonador'],
                ['ipa', 'Módulo III — Alfabeto Fonético (AFI)'],
                ['vowel-triangle', 'Módulo IV — Triângulo Vocálico'],
                ['comparative', 'Módulo V — Comunicação Animal'],
                ['literacy', 'Módulo VI — Alfabetização'],
                ['disorders', 'Módulo VII — Fala e Linguagem'],
                ['experiments', 'Laboratório Experimental'],
                ['library', 'Biblioteca Multimédia'],
                ['teachers', 'Área dos Professores'],
              ] as [LabSectionId, string][]
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => navigateTo(id)}
                className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium ${
                  activeSection === id
                    ? 'bg-[#0A1628] text-white'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Secondary Workspace Toolbar (non-sticky so mobile sticky stays <= 15% viewport!) */}
      {activeSection !== 'home' && (
        <div className="bg-slate-100 border-b border-slate-200 no-print">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
              {MODULE_NAV_ITEMS.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => navigateTo(m.id)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    activeSection === m.id
                      ? 'bg-white text-cyan-800 font-semibold shadow-sm border border-slate-200'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
                  }`}
                >
                  {m.shortLabel}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white border border-slate-200 hover:border-cyan-600 text-xs text-slate-700 whitespace-nowrap shrink-0"
            >
              <Search className="w-3.5 h-3.5 text-cyan-700" />
              <span className="hidden sm:inline">Pesquisar</span>
            </button>
          </div>
        </div>
      )}

      {/* Main Content Stage */}
      <main className="flex-1">
        {activeSection === 'home' && (
          <HomePage onNavigate={navigateTo} onOpenSearch={() => setIsSearchOpen(true)} />
        )}
        {activeSection === 'brain' && <ModuleBrain initialSelectedId={selectedItemId} />}
        {activeSection === 'vocal-tract' && (
          <ModuleVocalTract initialSelectedId={selectedItemId} />
        )}
        {activeSection === 'ipa' && <ModuleIPA initialSelectedId={selectedItemId} />}
        {activeSection === 'vowel-triangle' && (
          <ModuleVowelTriangle initialSelectedId={selectedItemId} />
        )}
        {activeSection === 'comparative' && <ModuleComparative />}
        {activeSection === 'literacy' && <ModuleLiteracy />}
        {activeSection === 'disorders' && <ModuleDisorders initialSelectedId={selectedItemId} />}
        {activeSection === 'experiments' && <ModuleExperiments />}
        {activeSection === 'library' && <ModuleLibrary onNavigate={navigateTo} />}
        {activeSection === 'teachers' && <ModuleTeachers onNavigate={navigateTo} />}
      </main>

      {/* Clean Scientific Footer */}
      <footer className="bg-[#0A1628] text-slate-300 border-t border-slate-800 py-8 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
          <div>
            <div className="font-display font-bold text-white text-sm">
              Laboratório Linguístico · por: Ofício Rachide
            </div>
            <p className="text-slate-400 mt-1">
              Da mente à palavra: a ciência por detrás da linguagem humana.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-slate-400">
            <button type="button" onClick={() => setShowWelcome(true)} className="hover:text-white">
              Tela Inicial
            </button>
            <span aria-hidden="true">·</span>
            <button type="button" onClick={() => navigateTo('library')} className="hover:text-white">
              Referências Bibliográficas
            </button>
            <span aria-hidden="true">·</span>
            <button type="button" onClick={() => navigateTo('teachers')} className="hover:text-white">
              Guia dos Professores
            </button>
            <span aria-hidden="true">·</span>
            {user ? (
              <button
                type="button"
                onClick={logout}
                className="inline-flex items-center gap-1.5 text-cyan-300 hover:text-white"
              >
                <Cloud className="w-3.5 h-3.5" />
                <span>{user.displayName || 'Firebase'} · Sair</span>
                <LogOut className="w-3 h-3" />
              </button>
            ) : (
              <button
                type="button"
                onClick={signInWithGoogle}
                className="inline-flex items-center gap-1.5 text-cyan-300 hover:text-white"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Ligar Firebase (Google)</span>
              </button>
            )}
          </div>
        </div>
      </footer>

      <GlobalSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onNavigate={navigateTo}
      />
    </div>
  );
}
