import React from 'react';
import {
  Activity,
  ArrowRight,
  BookOpen,
  Brain,
  Compass,
  FlaskConical,
  GraduationCap,
  Languages,
  Search,
  Sparkles,
  Stethoscope,
  Triangle,
  Volume2,
} from 'lucide-react';
import { BIBLIOGRAPHIC_REFERENCES, CONCEPTUAL_DISTINCTIONS } from '../data/foundations';
import { SCIENTIFIC_VIDEOS } from '../data/libraryAndTeachersData';
import { LabSectionId } from '../types/lab';
import { ScientificImage } from './ScientificImage';
import { ScientificVideoPlayer } from './ScientificVideoPlayer';

interface HomePageProps {
  onNavigate: (section: LabSectionId) => void;
  onOpenSearch: () => void;
}

const MODULES_INDEX: {
  id: LabSectionId;
  num: string;
  title: string;
  subtitle: string;
  description: string;
  icon: React.FC<{ className?: string }>;
}[] = [
  {
    id: 'brain',
    num: '01',
    title: 'Módulo I — Cérebro e Linguagem',
    subtitle: 'Neurolinguística · Atlas 2D e Modelo 3D',
    description:
      'Explore as áreas de Broca, Wernicke, córtex auditivo, motor, pré-frontal, giro angular e fascículo arqueado em redes distribuídas interactivas.',
    icon: Brain,
  },
  {
    id: 'vocal-tract',
    num: '02',
    title: 'Módulo II — Aparelho Fonador',
    subtitle: 'Fisiologia Articulatória · 17 Estruturas',
    description:
      'Inspeccione da traqueia e pregas vocais aos lábios e cavidade nasal com animações de fluxo aéreo, vibração glótica e movimentos linguais.',
    icon: Volume2,
  },
  {
    id: 'ipa',
    num: '03',
    title: 'Módulo III — Alfabeto Fonético Internacional',
    subtitle: 'Fonética · Quadro AFI Interactivo',
    description:
      'Consoantes pulmónicas e não pulmónicas, vogais e ditongos com descrição articulatória, variedade linguística e síntese acústica.',
    icon: Languages,
  },
  {
    id: 'vowel-triangle',
    num: '04',
    title: 'Módulo IV — Triângulo Vocálico',
    subtitle: 'Acústica das Vogais · Formantes F1/F2',
    description:
      'Alterne entre o triângulo do português e o quadrilátero cardinal AFI, visualizando a posição dinâmica da língua e o arredondamento labial.',
    icon: Triangle,
  },
  {
    id: 'comparative',
    num: '05',
    title: 'Módulo V — Linguagem Humana e Comunicação Animal',
    subtitle: 'Evolução e Bioacústica Comparada',
    description:
      'Investigue por que razão outros animais comunicam com sofisticação mas não desenvolvem sintaxe recursiva humana.',
    icon: Compass,
  },
  {
    id: 'literacy',
    num: '06',
    title: 'Módulo VI — Aquisição da Linguagem e Alfabetização',
    subtitle: 'Consciência Fonológica · Crianças e Docentes',
    description:
      'Actividades interactivas de associação fonema–grafema, sons iniciais/finais, construção de sílabas e pares mínimos.',
    icon: Sparkles,
  },
  {
    id: 'disorders',
    num: '07',
    title: 'Módulo VII — Dificuldades da Fala e da Linguagem',
    subtitle: 'Educação Clínica · Sem Diagnóstico',
    description:
      'Distinção clara entre afasia, disartria, apraxia da fala, perturbações dos sons da fala, PDL, fala, linguagem e voz.',
    icon: Stethoscope,
  },
  {
    id: 'experiments',
    num: '08',
    title: 'Laboratório Experimental',
    subtitle: '7 Experiências Empíricas Cronometradas',
    description:
      'Execute tarefas de decisão lexical, discriminação de sonoridade, percepção auditiva e transcrição AFI com gráficos reais da sua sessão.',
    icon: FlaskConical,
  },
  {
    id: 'library',
    num: '09',
    title: 'Biblioteca Multimédia',
    subtitle: 'Vídeos, Atlas, Dossiers PDF e Bibliografia',
    description:
      'Consulte vídeos educativos interactivos, quadros fonéticos imprimíveis, dossiers técnicos e fontes académicas verificáveis.',
    icon: BookOpen,
  },
  {
    id: 'teachers',
    num: '10',
    title: 'Área dos Professores',
    subtitle: 'Docentes de Português e Linguística',
    description:
      'Roteiros de aula por nível de ensino, demonstrações projectáveis e guias didácticos para uso em laboratório físico ou digital.',
    icon: GraduationCap,
  },
];

export const HomePage: React.FC<HomePageProps> = ({ onNavigate, onOpenSearch }) => {
  const introVideo = SCIENTIFIC_VIDEOS[0];

  return (
    <div className="space-y-16 pb-16">
      {/* HERO SECTION */}
      <section className="bg-[#0A1628] text-slate-50 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between gap-8">
              <div className="space-y-5">
                <p className="text-xs font-mono tracking-wider text-cyan-300">
                  Plataforma Universitária de Ciências da Linguagem · Fonética · Neurolinguística
                </p>
                <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-[1.1] [text-wrap:balance]">
                  LABORATÓRIO LINGUÍSTICO.
                </h1>
                <p className="text-lg sm:text-xl font-medium text-cyan-200 max-w-2xl">
                  Da mente à palavra: a ciência por detrás da linguagem humana.
                </p>
                <p className="text-base text-slate-300 leading-relaxed max-w-2xl">
                  Descubra como o cérebro, a cognição e o aparelho fonador trabalham em conjunto para
                  tornar possível a linguagem humana. Explore os sons, compreenda a produção da fala
                  e investigue os mecanismos que permitem ao ser humano comunicar.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('brain')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-sm transition-colors whitespace-nowrap shrink-0"
                >
                  ENTRAR NO LABORATÓRIO
                  <ArrowRight className="w-4 h-4" />
                </button>
                <a
                  href="#modulos-cientificos"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-slate-600 hover:border-cyan-400 text-slate-100 hover:text-cyan-200 font-medium text-sm transition-colors whitespace-nowrap shrink-0"
                >
                  EXPLORAR OS MÓDULOS
                </a>
                <button
                  type="button"
                  onClick={onOpenSearch}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-lg bg-slate-900/90 border border-slate-700 hover:border-slate-500 text-slate-300 hover:text-white text-sm transition-colors whitespace-nowrap shrink-0"
                >
                  <Search className="w-4 h-4 text-cyan-400" />
                  Pesquisar conteúdos
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col">
              <div className="relative rounded-xl overflow-hidden border border-slate-700/80 bg-slate-900 flex-1 min-h-[260px]">
                <ScientificImage
                  src="src/assets/images/brain_vascular_bones_1796893704901.jpg"
                  alt="Ilustração anatómica hiper-realista do cérebro humano com ossos cranianos, artérias, veias corticais e feixes neuronais"
                  className="w-full h-full object-cover"
                  fallbackTitle="Cérebro Humano e Vascularização"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/95 via-slate-950/60 to-transparent p-4">
                  <p className="text-xs font-mono text-cyan-300">
                    Dissecção 4D · Ossos, Sangue, Veias &amp; Ressonância
                  </p>
                  <p className="text-xs text-slate-200 mt-0.5">
                    Retire cada estrutura do lugar, observe todos os ângulos e guarde registos na nuvem Firebase.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Key Quantitative Scientific Overview Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-10 pt-8 border-t border-slate-800/80">
            <div>
              <div className="text-2xl font-mono font-bold tabular-nums text-white">7 Regiões 4D</div>
              <div className="text-xs text-slate-400 mt-1">Extracção 360°, ossos, artérias e veias</div>
            </div>
            <div>
              <div className="text-2xl font-mono font-bold tabular-nums text-white">17 Órgãos</div>
              <div className="text-xs text-slate-400 mt-1">Anatomia hiper-realista do aparelho fonador</div>
            </div>
            <div>
              <div className="text-2xl font-mono font-bold tabular-nums text-white">Firebase Cloud</div>
              <div className="text-xs text-slate-400 mt-1">Ensaios e notas guardados apenas na nuvem</div>
            </div>
            <div>
              <div className="text-2xl font-mono font-bold tabular-nums text-white">AFI Completo</div>
              <div className="text-xs text-slate-400 mt-1">Consoantes, vogais, formantes e síntese acústica</div>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTORY EDUCATIONAL VIDEO SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 space-y-3">
            <p className="text-xs font-mono text-cyan-700">Demonstração Audiovisual Introdutória</p>
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight [text-wrap:balance]">
              {introVideo.title}
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">{introVideo.description}</p>
            <div className="pt-2 border-t border-slate-200 space-y-2">
              <div className="text-xs font-semibold text-slate-800">Objectivo científico</div>
              <p className="text-xs text-slate-600 leading-relaxed">{introVideo.learningObjective}</p>
              <div className="text-xs font-mono text-slate-500 pt-1">
                4 capítulos interactivos · Duração {introVideo.durationSec}s · Síntese acústica integrada
              </div>
            </div>
          </div>
          <div className="lg:col-span-8">
            <ScientificVideoPlayer video={introVideo} />
          </div>
        </div>
      </section>

      {/* SCIENTIFIC MODULES GRID */}
      <section id="modulos-cientificos" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-slate-200 pb-5">
          <div>
            <p className="text-xs font-mono text-cyan-700 mb-1">Arquitectura do Laboratório Digital</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Módulos Científicos e Áreas de Investigação
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-md">
            A linguagem não deve apenas ser explicada: seleccione qualquer módulo para observar,
            manipular e experimentar os mecanismos da comunicação humana.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {MODULES_INDEX.map((mod) => {
            const Icon = mod.icon;
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => onNavigate(mod.id)}
                className="group text-left bg-white border border-slate-200 hover:border-cyan-600 rounded-xl p-6 transition-colors flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono tabular-nums text-cyan-700 font-semibold">
                      {mod.num} · {mod.subtitle}
                    </span>
                    <Icon className="w-5 h-5 text-slate-400 group-hover:text-cyan-600 transition-colors shrink-0" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-cyan-800 transition-colors">
                    {mod.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{mod.description}</p>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-cyan-700 group-hover:translate-x-0.5 transition-transform">
                  Abrir módulo
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* MISSION & CONCEPTUAL DISTINCTIONS */}
      <section className="bg-white border-y border-slate-200 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-cyan-700">
                <Activity className="w-4 h-4" />
                Missão do Laboratório
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight [text-wrap:balance]">
                Rigor universitário ao serviço da observação e da experimentação
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                O Laboratório Linguístico foi concebido como infraestrutura digital de apoio ao
                ensino, à investigação e a laboratórios físicos de Fonética, Psicolinguística e
                Ciências da Educação.
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                Toda a terminologia distingue com precisão os níveis biológico, acústico, cognitivo
                e social da linguagem, rejeitando simplificações pseudocientíficas e dados
                simulados como empíricos.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {CONCEPTUAL_DISTINCTIONS.map((item) => (
                <div
                  key={item.term}
                  className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-1.5"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <h3 className="text-base font-bold text-slate-900">{item.term}</h3>
                    <span className="text-[11px] font-mono text-slate-500">{item.discipline}</span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">{item.definition}</p>
                  <p className="text-xs text-cyan-800 pt-1">
                    <strong>Distinção:</strong> {item.contrastNote}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Verifiable References */}
          <div className="pt-8 border-t border-slate-200">
            <h3 className="text-sm font-bold text-slate-900 mb-4">
              Referências Científicas Fundamentais
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {BIBLIOGRAPHIC_REFERENCES.slice(0, 6).map((ref) => (
                <div key={ref.id} className="text-xs text-slate-600 leading-relaxed">
                  <span className="font-semibold text-slate-900">{ref.authors}</span> ({ref.year}).{' '}
                  <em>{ref.title}</em>. {ref.publisherOrJournal}.{' '}
                  <span className="font-mono text-cyan-700">· {ref.domain}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
