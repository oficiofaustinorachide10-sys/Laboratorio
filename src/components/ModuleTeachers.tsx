import React, { useState } from 'react';
import { ArrowRight, Download, GraduationCap, Printer } from 'lucide-react';
import { TEACHER_PLANS } from '../data/libraryAndTeachersData';
import { LabSectionId } from '../types/lab';

interface ModuleTeachersProps {
  onNavigate: (section: LabSectionId) => void;
}

export const ModuleTeachers: React.FC<ModuleTeachersProps> = ({ onNavigate }) => {
  const [levelFilter, setLevelFilter] = useState<string>('Todos');

  const levels = [
    'Todos',
    '1.º Ciclo / Alfabetização',
    'Ensino Secundário',
    'Ensino Superior / Formação Docente',
  ];

  const visiblePlans =
    levelFilter === 'Todos'
      ? TEACHER_PLANS
      : TEACHER_PLANS.filter((p) => p.level === levelFilter);

  const downloadPlan = (plan: (typeof TEACHER_PLANS)[number]) => {
    const body = [
      plan.title,
      `Nível: ${plan.level} | Duração estimada: ${plan.duration}`,
      '',
      'Objectivos de Aprendizagem:',
      ...plan.objectives.map((o) => `- ${o}`),
      '',
      'Guião de Sala de Aula / Laboratório:',
      plan.classroomScript,
      '',
      `Avaliação Formativa: ${plan.evaluationPrompt}`,
    ].join('\n');
    const blob = new Blob([body], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${plan.id}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div className="space-y-2 max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-cyan-700">
            <GraduationCap className="w-4 h-4" />
            Área dos Professores · Língua Portuguesa e Linguística
          </div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
            Recursos Didácticos e Roteiros de Laboratório
          </h1>
          <p className="text-sm text-slate-600 leading-relaxed">
            Materiais estruturados para docentes utilizarem o Laboratório Linguístico em aula
            expositiva, actividades de alfabetização ou sessões práticas em laboratório físico.
          </p>
        </div>

        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0A1628] hover:bg-slate-800 text-white text-xs font-semibold self-start whitespace-nowrap shrink-0 no-print"
        >
          <Printer className="w-4 h-4 text-cyan-400" />
          Imprimir Guias Docentes
        </button>
      </div>

      {/* Level Filter */}
      <div className="flex flex-wrap gap-1.5 p-1 bg-slate-100 border border-slate-200 rounded-xl w-fit no-print">
        {levels.map((lvl) => (
          <button
            key={lvl}
            type="button"
            onClick={() => setLevelFilter(lvl)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              levelFilter === lvl
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {lvl}
          </button>
        ))}
      </div>

      {/* Lesson Plans */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {visiblePlans.map((plan) => (
          <div
            key={plan.id}
            className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between gap-5"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between text-[11px] font-mono text-cyan-700">
                <span>{plan.level}</span>
                <span className="tabular-nums">{plan.duration}</span>
              </div>
              <h2 className="text-lg font-bold text-slate-900">{plan.title}</h2>

              <div>
                <h3 className="text-xs font-semibold text-slate-800 mb-1.5">
                  Objectivos Didácticos
                </h3>
                <ul className="space-y-1">
                  {plan.objectives.map((obj) => (
                    <li key={obj} className="text-xs text-slate-600 leading-relaxed flex gap-2">
                      <span className="text-cyan-700 font-bold" aria-hidden="true">·</span>
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-lg p-3.5 space-y-1.5">
                <div className="text-xs font-semibold text-slate-900">
                  Sequência de Aula (Apoio ao Laboratório)
                </div>
                <p className="text-xs text-slate-700 whitespace-pre-line leading-relaxed">
                  {plan.classroomScript}
                </p>
              </div>

              <div className="text-xs text-slate-600">
                <strong className="text-slate-900">Avaliação formativa:</strong>{' '}
                {plan.evaluationPrompt}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 no-print">
              <button
                type="button"
                onClick={() => onNavigate(plan.linkedSection)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold whitespace-nowrap shrink-0"
              >
                Abrir Demonstração
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => downloadPlan(plan)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-medium whitespace-nowrap shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                Descarregar Guião
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Physical Laboratory Integration Guide */}
      <section className="bg-[#0A1628] text-slate-100 border border-slate-800 rounded-xl p-6 space-y-4">
        <div className="text-xs font-mono text-cyan-300">
          Integração com Laboratório Físico de Fonética e Linguística
        </div>
        <h2 className="text-xl font-bold text-white">
          Como articular a plataforma digital com equipamentos reais de sala de aula
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-slate-300">
          <div className="bg-slate-900 border border-slate-800 rounded-lg p-4 space-y-1.5">
            <div className="font-bold text-white">1. Bancada de Acústica</div>
            <p className="leading-relaxed">
              Projecte o Quadro AFI (Módulo III) e o Triângulo Vocálico (Módulo IV) enquanto os
              alunos gravam a sua própria voz em software espectrográfico para comparar F1/F2 reais
              com os valores de referência.
            </p>
          </div>
          <div className="bg-slate-900 border border-slate-800 rounded-lg p-4 space-y-1.5">
            <div className="font-bold text-white">2. Estação de Anatomia e Tacto</div>
            <p className="leading-relaxed">
              Combine modelos anatómicos físicos da laringe com o Módulo II interactivo para que os
              estudantes relacionem o movimento visível das pregas vocais e do véu palatino com o
              fluxo aéreo.
            </p>
          </div>
          <div className="bg-slate-900 border border-slate-800 rounded-lg p-4 space-y-1.5">
            <div className="font-bold text-white">3. Colecta Experimental em Turma</div>
            <p className="leading-relaxed">
              Utilize o Laboratório Experimental (Experiências 2 e 5) em tablets ou computadores
              individuais para recolher dados reais de precisão e tempo de reacção e compará-los em
              debate científico.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
