import React, { useState } from 'react';
import { BarChart3, CheckCircle2, Cloud, LogIn, Play, RotateCcw, Trash2, Volume2, XCircle } from 'lucide-react';
import { useFirebase } from '../context/FirebaseContext';
import {
  FormantSynthParams,
  playExperimentFeedback,
  playPhoneticSynthesis,
} from '../utils/acousticSynth';

type ExpId = 'exp1' | 'exp2' | 'exp3' | 'exp4' | 'exp5' | 'exp6' | 'exp7';

interface TrialResult {
  expId: ExpId;
  correct: boolean;
  reactionMs: number;
  label: string;
  timestamp: number;
}

interface AudioMcqTrial {
  prompt: string;
  synth: FormantSynthParams;
  options: string[];
  answer: string;
  explanation: string;
  categoryLabel?: string;
}

const EXP1_TRIALS: AudioMcqTrial[] = [
  {
    prompt: 'Ouça o estímulo vocálico sintetizado e identifique o símbolo AFI correspondente:',
    synth: { mode: 'vowel', f1: 280, f2: 2250, f3: 2950, voiced: true },
    options: ['[i]', '[a]', '[u]', '[ɔ]'],
    answer: '[i]',
    explanation: 'F1 baixo (~280 Hz) e F2 muito alto (~2250 Hz) caracterizam a vogal fechada anterior [i].',
  },
  {
    prompt: 'Ouça o estímulo fricativo e identifique o som:',
    synth: { mode: 'fricative', voiced: false, noiseFreq: 5600, noiseQ: 3.6 },
    options: ['[m]', '[s]', '[a]', '[b]'],
    answer: '[s]',
    explanation: 'Energia turbulenta aperiódica concentrada acima de 4,5 kHz sem fonação laríngea identifica [s].',
  },
  {
    prompt: 'Ouça o estímulo vocálico posterior arredondado:',
    synth: { mode: 'vowel', f1: 310, f2: 780, f3: 2300, voiced: true },
    options: ['[i]', '[ɛ]', '[u]', '[e]'],
    answer: '[u]',
    explanation: 'Tanto F1 (~310 Hz) como F2 (~780 Hz) são baixos devido ao recuo lingual e arredondamento labial.',
  },
  {
    prompt: 'Ouça o estímulo nasal contínuo:',
    synth: { mode: 'nasal', f1: 270, f2: 1100, f3: 2200, voiced: true, nasal: true },
    options: ['[p]', '[s]', '[m]', '[t]'],
    answer: '[m]',
    explanation: 'A ressonância nasal de baixa frequência (~270 Hz) com continuidade sonora identifica a consoante nasal [m].',
  },
];

const EXP2_TRIALS = [
  { stimulus: 'JANELA', isWord: true, note: 'Palavra real frequente do léxico português.' },
  { stimulus: 'PALIVO', isWord: false, note: 'Pseudopalavra fonotacticamente plausível sem entrada lexical.' },
  { stimulus: 'CADERNO', isWord: true, note: 'Palavra real trissilábica.' },
  { stimulus: 'TRELONA', isWord: false, note: 'Pseudopalavra: respeita a estrutura silábica do português, mas não existe.' },
  { stimulus: 'CAMINHO', isWord: true, note: 'Palavra real com dígrafo palatal «nh» /ɲ/.' },
  { stimulus: 'MORFENA', isWord: false, note: 'Pseudopalavra criada por analogia morfológica.' },
];

const EXP3_TRIALS: AudioMcqTrial[] = [
  {
    prompt: 'Percepção Categorial: Ouça a transição e identifique se o som apresenta nasalidade acoplada:',
    synth: { mode: 'vowel', f1: 580, f2: 1350, f3: 2450, voiced: true, nasal: true },
    options: ['Vogal Nasal [ɐ̃]', 'Vogal Oral [i]', 'Fricativa Surda [ʃ]'],
    answer: 'Vogal Nasal [ɐ̃]',
    explanation: 'O acoplamento da cavidade nasal introduz murmúrio de baixa frequência e atenuação do pico F1.',
  },
  {
    prompt: 'Percepção Auditiva de Fricção: Identifique a faixa espectral mais grave (pós-alveolar) vs. aguda (alveolar):',
    synth: { mode: 'fricative', voiced: false, noiseFreq: 3000, noiseQ: 2.8 },
    options: ['Pós-alveolar [ʃ] (energia mais grave)', 'Alveolar [s] (energia muito aguda)', 'Vogal [a]'],
    answer: 'Pós-alveolar [ʃ] (energia mais grave)',
    explanation: 'A cavidade anterior ligeiramente maior em [ʃ] desloca a ressonância de fricção para ~2,5–3,2 kHz, abaixo de [s].',
  },
  {
    prompt: 'Percepção de Oclusiva Sonora vs. Surda (VOT): Ouça a presença de barra de sonoridade antes da explosão:',
    synth: { mode: 'plosive', voiced: true, noiseFreq: 900 },
    options: ['Oclusiva Sonora [b]', 'Oclusiva Surda [p]', 'Nasal [n]'],
    answer: 'Oclusiva Sonora [b]',
    explanation: 'O Tempo de Início da Sonoridade (VOT negativo / pré-sonoridade) distingue [b] de [p] antes da soltura labial.',
  },
];

const EXP4_TRIALS = [
  {
    sentence: '«O investigador observou o pássaro com o binóculo.»',
    type: 'Ambiguidade Sintáctica (Afixação Preposicional)',
    question: 'Quais são as duas leituras estruturais possíveis desta frase?',
    options: [
      '1) O investigador usou o binóculo para observar; 2) O pássaro é que tinha o binóculo.',
      '1) O investigador é um pássaro; 2) O binóculo cantava.',
    ],
    answerIndex: 0,
    explanation:
      'O sintagma preposicional «com o binóculo» pode adjungir-se ao sintagma verbal (instrumento do investigador) ou ao sintagma nominal (modificador de «o pássaro»).',
  },
  {
    sentence: '«A banca fechou mais cedo hoje.»',
    type: 'Ambiguidade Lexical (Polissemia / Homonímia)',
    question: 'Que factor linguístico gera a ambiguidade da frase?',
    options: [
      'A palavra «banca» pode referir o sector bancário, uma banca de jornal/feira ou uma mesa de trabalho.',
      'A ordem sujeito-verbo-objecto está invertida.',
    ],
    answerIndex: 0,
    explanation:
      'A ambiguidade lexical ocorre quando uma única forma fonológica/ortográfica possui múltiplos significados possíveis até ser desambiguada pelo contexto discursivo.',
  },
  {
    sentence: '«Vi os estudantes que chegaram atrasados na biblioteca.»',
    type: 'Ambiguidade Sintáctica de Localização',
    question: 'Que elemento pode ser interpretado em dois pontos distintos da árvore sintáctica?',
    options: [
      '«na biblioteca» pode indicar onde os estudantes chegaram atrasados ou onde eu os vi.',
      '«estudantes» pode funcionar como verbo no presente.',
    ],
    answerIndex: 0,
    explanation:
      'Um adjunto adverbial de lugar no final de frase complexa pode modificar a oração subordinada («chegaram... na biblioteca») ou a oração principal («Vi... na biblioteca»).',
  },
];

const EXP5_TRIALS: AudioMcqTrial[] = [
  {
    prompt: 'Discriminação de Sonoridade 1: O som ouvido tem vibração das pregas vocais?',
    synth: { mode: 'fricative', voiced: true, noiseFreq: 5200, noiseQ: 3.4 },
    options: ['Sonoro [z]', 'Surdo [s]'],
    answer: 'Sonoro [z]',
    explanation: 'Em [z], a energia periódica laríngea (~130 Hz) acompanha a fricção alveolar.',
  },
  {
    prompt: 'Discriminação de Sonoridade 2: O som ouvido é surdo ou sonoro?',
    synth: { mode: 'fricative', voiced: false, noiseFreq: 3800, noiseQ: 1.5 },
    options: ['Sonoro [v]', 'Surdo [f]'],
    answer: 'Surdo [f]',
    explanation: 'Em [f], a glote permanece aberta: ouve-se apenas a turbulência labiodental.',
  },
  {
    prompt: 'Discriminação de Sonoridade 3: Identifique a oclusiva bilabial:',
    synth: { mode: 'plosive', voiced: false, noiseFreq: 950 },
    options: ['Sonora [b]', 'Surda [p]'],
    answer: 'Surda [p]',
    explanation: 'Ausência de pré-sonoridade antes da explosão labial caracteriza [p].',
  },
  {
    prompt: 'Discriminação de Sonoridade 4: Identifique a fricativa pós-alveolar:',
    synth: { mode: 'fricative', voiced: true, noiseFreq: 2950, noiseQ: 2.7 },
    options: ['Sonora [ʒ]', 'Surda [ʃ]'],
    answer: 'Sonora [ʒ]',
    explanation: 'A vibração glótica simultânea à constrição pós-alveolar distingue [ʒ] de [ʃ].',
  },
];

const EXP6_TRANSCRIPTIONS = [
  { word: 'pato', variety: 'PE/PB', target: 'ˈpatu', hint: 'Oclusiva bilabial surda + [a] + [t] + [u]' },
  { word: 'casa', variety: 'PE', target: 'ˈkazɐ', hint: 'Em PE, o «a» final átono reduz-se para [ɐ] e o «s» intervocálico é [z]' },
  { word: 'chave', variety: 'PE', target: 'ˈʃavɨ', hint: '«ch» = [ʃ]; «e» átono final em PE = [ɨ]' },
  { word: 'mão', variety: 'PE/PB', target: 'ˈmɐ̃w̃', hint: 'Nasal bilabial + ditongo nasal decrescente [ɐ̃w̃]' },
];

const EXP6_KEYS = ['ˈ', 'p', 'b', 't', 'd', 'k', 'z', 'ʃ', 'm', 'v', 'a', 'ɐ', 'u', 'ɨ', 'w̃', 'ɐ̃'];

const EXP7_TRIALS = [
  {
    question: 'Quantas sílabas tem a palavra «BO-RBO-LE-TA»?',
    options: ['3 sílabas', '4 sílabas', '5 sílabas'],
    answer: '4 sílabas',
    explanation: 'Segmentação silábica: bor · bo · le · ta (4 unidades silábicas).',
  },
  {
    question: 'Qual destas palavras começa com o mesmo som de «SAPO»?',
    options: ['SINO', 'ZEBRA', 'PATO'],
    answer: 'SINO',
    explanation: '«Sapo» e «Sino» partilham o fonema inicial /s/.',
  },
  {
    question: 'Qual destas palavras rima com «CORAÇÃO»?',
    options: ['BALÃO', 'CARRO', 'JANELA'],
    answer: 'BALÃO',
    explanation: 'Ambas partilham a mesma rima final acentuada [ɐ̃w̃].',
  },
];

const EXPERIMENTS_META: { id: ExpId; num: string; title: string; subtitle: string }[] = [
  { id: 'exp1', num: '01', title: 'Identificação de Sons', subtitle: 'Acústica Fonética' },
  { id: 'exp2', num: '02', title: 'Reconhecimento de Palavras', subtitle: 'Decisão Lexical (ms)' },
  { id: 'exp3', num: '03', title: 'Percepção Auditiva', subtitle: 'Categorização Sonora' },
  { id: 'exp4', num: '04', title: 'Ambiguidades Linguísticas', subtitle: 'Léxico e Sintaxe' },
  { id: 'exp5', num: '05', title: 'Sons Surdos e Sonoros', subtitle: 'Pares de Sonoridade' },
  { id: 'exp6', num: '06', title: 'Transcrição Fonética', subtitle: 'Notação AFI' },
  { id: 'exp7', num: '07', title: 'Consciência Fonológica', subtitle: 'Alfabetização Infantil' },
];

export const ModuleExperiments: React.FC = () => {
  const { user, signInWithGoogle, trials, saveTrial, clearAllTrials } = useFirebase();
  const [activeExp, setActiveExp] = useState<ExpId>('exp1');
  const [sessionResults, setSessionResults] = useState<TrialResult[]>([]);

  const [trialIndex, setTrialIndex] = useState(0);
  const [trialStartMs, setTrialStartMs] = useState<number>(() => performance.now());
  const [feedback, setFeedback] = useState<{ correct: boolean; message: string } | null>(null);
  const [ipaInput, setIpaInput] = useState('');

  const results: TrialResult[] = user
    ? trials.map((t) => ({
        expId: t.expId,
        correct: t.correct,
        reactionMs: t.reactionMs,
        label: t.label,
        timestamp: t.createdAtMs,
      }))
    : sessionResults;

  const switchExp = (id: ExpId) => {
    setActiveExp(id);
    setTrialIndex(0);
    setFeedback(null);
    setIpaInput('');
    setTrialStartMs(performance.now());
  };

  const recordTrial = (expId: ExpId, correct: boolean, label: string, message: string) => {
    const reactionMs = Math.max(120, Math.round(performance.now() - trialStartMs));
    playExperimentFeedback(correct);
    if (user) {
      void saveTrial({ expId, correct, reactionMs, label });
    } else {
      setSessionResults((prev) => [
        ...prev,
        { expId, correct, reactionMs, label, timestamp: Date.now() },
      ]);
    }
    setFeedback({ correct, message });
  };

  const nextTrial = (maxLen: number) => {
    setFeedback(null);
    setIpaInput('');
    setTrialIndex((i) => (i + 1) % maxLen);
    setTrialStartMs(performance.now());
  };

  const clearAllResults = () => {
    if (user) {
      void clearAllTrials();
    } else {
      setSessionResults([]);
    }
  };

  // Real statistics strictly derived from user's collected trials
  const totalTrials = results.length;
  const correctTrials = results.filter((r) => r.correct).length;
  const accuracyPct = totalTrials > 0 ? Math.round((correctTrials / totalTrials) * 100) : 0;
  const avgReactionMs =
    totalTrials > 0
      ? Math.round(results.reduce((acc, r) => acc + r.reactionMs, 0) / totalTrials)
      : 0;

  const perExpStats = EXPERIMENTS_META.map((meta) => {
    const list = results.filter((r) => r.expId === meta.id);
    const ok = list.filter((r) => r.correct).length;
    const acc = list.length > 0 ? Math.round((ok / list.length) * 100) : null;
    const avgMs =
      list.length > 0
        ? Math.round(list.reduce((a, b) => a + b.reactionMs, 0) / list.length)
        : null;
    return { ...meta, count: list.length, acc, avgMs };
  });

  const renderAudioMcq = (expId: ExpId, trials: AudioMcqTrial[]) => {
    const item = trials[trialIndex % trials.length];
    return (
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono text-cyan-700">
            Ensaio {(trialIndex % trials.length) + 1} de {trials.length}
          </span>
          <button
            type="button"
            onClick={() => {
              setTrialStartMs(performance.now());
              playPhoneticSynthesis(item.synth);
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold"
          >
            <Volume2 className="w-4 h-4" />
            Reproduzir Estímulo Sonoro
          </button>
        </div>

        <p className="text-base font-semibold text-slate-900">{item.prompt}</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {item.options.map((opt) => (
            <button
              key={opt}
              type="button"
              disabled={feedback !== null}
              onClick={() =>
                recordTrial(expId, opt === item.answer, opt, item.explanation)
              }
              className="p-4 rounded-xl border border-slate-200 hover:border-cyan-600 bg-slate-50 text-left font-mono text-sm font-bold text-slate-900 disabled:opacity-70"
            >
              {opt}
            </button>
          ))}
        </div>

        {feedback && (
          <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              {feedback.correct ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              ) : (
                <XCircle className="w-4 h-4 text-rose-600" />
              )}
              {feedback.correct ? 'Resposta correcta registada!' : `Resposta esperada: ${item.answer}`}
            </div>
            <p className="text-xs text-slate-700 leading-relaxed">{feedback.message}</p>
            <button
              type="button"
              onClick={() => nextTrial(trials.length)}
              className="px-4 py-2 rounded-lg bg-[#0A1628] text-white text-xs font-semibold"
            >
              Ensaio Seguinte
            </button>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6 space-y-2 max-w-4xl">
        <p className="text-xs font-mono text-cyan-700">Laboratório Experimental · Psicolinguística e Fonética</p>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
          Experiências Linguísticas Interactivas
        </h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          Execute sete paradigmas experimentais clássicos. Todos os gráficos e estatísticas abaixo
          são calculados exclusivamente a partir dos seus ensaios reais nesta sessão — sem dados
          simulados ou inventados.
        </p>
      </div>

      {/* Experiment Selector Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
        {EXPERIMENTS_META.map((exp) => {
          const active = exp.id === activeExp;
          return (
            <button
              key={exp.id}
              type="button"
              onClick={() => switchExp(exp.id)}
              className={`p-3 rounded-xl border text-left transition-colors ${
                active
                  ? 'bg-[#0A1628] text-white border-[#0A1628]'
                  : 'bg-white text-slate-800 border-slate-200 hover:border-cyan-600'
              }`}
            >
              <div className={`text-[11px] font-mono ${active ? 'text-cyan-300' : 'text-cyan-700'}`}>
                Exp. {exp.num}
              </div>
              <div className="text-xs font-bold mt-0.5 line-clamp-2">{exp.title}</div>
            </button>
          );
        })}
      </div>

      {/* Active Experiment Stage + Real Telemetry Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-6">
          <div className="border-b border-slate-200 pb-3">
            <div className="text-xs font-mono text-cyan-700">
              {EXPERIMENTS_META.find((e) => e.id === activeExp)?.subtitle}
            </div>
            <h2 className="text-xl font-bold text-slate-900">
              {EXPERIMENTS_META.find((e) => e.id === activeExp)?.title}
            </h2>
          </div>

          {activeExp === 'exp1' && renderAudioMcq('exp1', EXP1_TRIALS)}
          {activeExp === 'exp3' && renderAudioMcq('exp3', EXP3_TRIALS)}
          {activeExp === 'exp5' && renderAudioMcq('exp5', EXP5_TRIALS)}

          {/* EXP 2: Lexical Decision Task */}
          {activeExp === 'exp2' && (() => {
            const item = EXP2_TRIALS[trialIndex % EXP2_TRIALS.length];
            return (
              <div className="space-y-5">
                <p className="text-xs text-slate-600">
                  <strong>Instruções:</strong> Decida o mais rapidamente possível com rigor se a
                  sequência apresentada é uma palavra real do Português ou uma pseudopalavra. O
                  sistema mede o tempo de reacção em milissegundos.
                </p>

                <div className="bg-[#0A1628] text-white rounded-xl py-10 px-6 text-center">
                  <div className="text-3xl sm:text-4xl font-mono font-bold tracking-widest">
                    {item.stimulus}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    disabled={feedback !== null}
                    onClick={() =>
                      recordTrial('exp2', item.isWord === true, item.stimulus, item.note)
                    }
                    className="py-3.5 px-4 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-sm font-semibold disabled:opacity-60"
                  >
                    Palavra Real
                  </button>
                  <button
                    type="button"
                    disabled={feedback !== null}
                    onClick={() =>
                      recordTrial('exp2', item.isWord === false, item.stimulus, item.note)
                    }
                    className="py-3.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-sm font-semibold disabled:opacity-60"
                  >
                    Pseudopalavra
                  </button>
                </div>

                {feedback && (
                  <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                    <p className="text-xs font-bold text-slate-900">
                      {feedback.correct ? 'Decisão lexical correcta!' : 'Classificação incorrecta.'}
                    </p>
                    <p className="text-xs text-slate-700">{feedback.message}</p>
                    <button
                      type="button"
                      onClick={() => nextTrial(EXP2_TRIALS.length)}
                      className="px-4 py-2 rounded-lg bg-[#0A1628] text-white text-xs font-semibold"
                    >
                      Estímulo Seguinte
                    </button>
                  </div>
                )}
              </div>
            );
          })()}

          {/* EXP 4: Linguistic Ambiguities */}
          {activeExp === 'exp4' && (() => {
            const item = EXP4_TRIALS[trialIndex % EXP4_TRIALS.length];
            return (
              <div className="space-y-5">
                <div className="text-xs font-mono text-cyan-700">{item.type}</div>
                <blockquote className="p-5 bg-slate-50 border border-slate-200 rounded-xl text-lg font-display font-bold text-slate-900">
                  {item.sentence}
                </blockquote>
                <p className="text-sm font-medium text-slate-800">{item.question}</p>
                <div className="space-y-2.5">
                  {item.options.map((opt, idx) => (
                    <button
                      key={opt}
                      type="button"
                      disabled={feedback !== null}
                      onClick={() =>
                        recordTrial('exp4', idx === item.answerIndex, item.type, item.explanation)
                      }
                      className="w-full text-left p-4 rounded-xl border border-slate-200 hover:border-cyan-600 bg-white text-xs text-slate-800 leading-relaxed disabled:opacity-70"
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                {feedback && (
                  <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                    <p className="text-xs font-bold text-slate-900">
                      {feedback.correct ? 'Análise estrutural correcta!' : 'Análise incorrecta.'}
                    </p>
                    <p className="text-xs text-slate-700">{feedback.message}</p>
                    <button
                      type="button"
                      onClick={() => nextTrial(EXP4_TRIALS.length)}
                      className="px-4 py-2 rounded-lg bg-[#0A1628] text-white text-xs font-semibold"
                    >
                      Frase Seguinte
                    </button>
                  </div>
                )}
              </div>
            );
          })()}

          {/* EXP 6: Phonetic Transcription with IPA Keypad */}
          {activeExp === 'exp6' && (() => {
            const item = EXP6_TRANSCRIPTIONS[trialIndex % EXP6_TRANSCRIPTIONS.length];
            return (
              <div className="space-y-5">
                <p className="text-xs text-slate-600">
                  Construa a transcrição fonética larga (sem parênteses rectos) para a palavra
                  apresentada na variedade indicada.
                </p>

                <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 flex items-center justify-between">
                  <div>
                    <div className="text-xs font-mono text-cyan-700">Variedade: {item.variety}</div>
                    <div className="text-3xl font-bold text-slate-900 mt-1">{item.word}</div>
                    <div className="text-xs text-slate-500 mt-1">Pista: {item.hint}</div>
                  </div>
                  <div className="text-2xl font-mono font-bold text-cyan-800 bg-white border border-slate-200 px-4 py-2 rounded-lg min-w-[130px] text-center">
                    [{ipaInput || '...'}]
                  </div>
                </div>

                {/* IPA Virtual Keypad */}
                <div className="flex flex-wrap gap-1.5">
                  {EXP6_KEYS.map((k) => (
                    <button
                      key={k}
                      type="button"
                      onClick={() => setIpaInput((prev) => prev + k)}
                      className="w-10 h-10 rounded-lg border border-slate-200 hover:border-cyan-600 bg-slate-50 font-mono text-base font-semibold text-slate-900"
                    >
                      {k}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setIpaInput((prev) => prev.slice(0, -1))}
                    className="px-3 h-10 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700"
                  >
                    Apagar
                  </button>
                  <button
                    type="button"
                    onClick={() => setIpaInput('')}
                    className="px-3 h-10 rounded-lg border border-slate-200 bg-white text-xs font-medium text-slate-700"
                  >
                    Limpar
                  </button>
                </div>

                <div className="flex gap-2">
                  <button
                    type="button"
                    disabled={!ipaInput || feedback !== null}
                    onClick={() => {
                      const clean = ipaInput.replace(/[\[\]/]/g, '').trim();
                      const ok = clean === item.target;
                      recordTrial(
                        'exp6',
                        ok,
                        `${item.word} → [${clean}]`,
                        `Transcrição de referência: [${item.target}]. ${item.hint}.`
                      );
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-semibold disabled:opacity-50"
                  >
                    <Play className="w-3.5 h-3.5" />
                    Verificar Transcrição
                  </button>
                </div>

                {feedback && (
                  <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                    <p className="text-xs font-bold text-slate-900">
                      {feedback.correct ? 'Transcrição exacta!' : 'Diferença detectada'}
                    </p>
                    <p className="text-xs text-slate-700">{feedback.message}</p>
                    <button
                      type="button"
                      onClick={() => nextTrial(EXP6_TRANSCRIPTIONS.length)}
                      className="px-4 py-2 rounded-lg bg-[#0A1628] text-white text-xs font-semibold"
                    >
                      Palavra Seguinte
                    </button>
                  </div>
                )}
              </div>
            );
          })()}

          {/* EXP 7: Child Phonological Awareness */}
          {activeExp === 'exp7' && (() => {
            const item = EXP7_TRIALS[trialIndex % EXP7_TRIALS.length];
            return (
              <div className="space-y-5">
                <p className="text-base font-bold text-slate-900">{item.question}</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {item.options.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      disabled={feedback !== null}
                      onClick={() =>
                        recordTrial('exp7', opt === item.answer, opt, item.explanation)
                      }
                      className="p-4 rounded-xl border border-slate-200 hover:border-cyan-600 bg-slate-50 text-sm font-bold text-slate-900 disabled:opacity-70"
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                {feedback && (
                  <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                    <p className="text-xs font-bold text-slate-900">
                      {feedback.correct ? 'Excelente consciência fonológica!' : `Resposta esperada: ${item.answer}`}
                    </p>
                    <p className="text-xs text-slate-700">{feedback.message}</p>
                    <button
                      type="button"
                      onClick={() => nextTrial(EXP7_TRIALS.length)}
                      className="px-4 py-2 rounded-lg bg-[#0A1628] text-white text-xs font-semibold"
                    >
                      Próxima Tarefa
                    </button>
                  </div>
                )}
              </div>
            );
          })()}
        </div>

        {/* Right: Genuine Empirically Collected Results & Charts (5 cols) */}
        <aside className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-cyan-700" />
              <h3 className="text-base font-bold text-slate-900">
                Registo Empírico na Nuvem
              </h3>
            </div>
            {totalTrials > 0 && (
              <button
                type="button"
                onClick={clearAllResults}
                className="inline-flex items-center gap-1 text-xs text-rose-600 hover:text-rose-700"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Limpar Dados
              </button>
            )}
          </div>

          {/* Firebase Cloud Status Banner (Zero localStorage) */}
          {user ? (
            <div className="flex items-center justify-between gap-2 bg-cyan-50/70 border border-cyan-200 rounded-lg px-3 py-2 text-xs text-cyan-900">
              <span className="inline-flex items-center gap-1.5 font-medium truncate">
                <Cloud className="w-3.5 h-3.5 text-cyan-700 shrink-0" />
                Sincronizado com Firebase ({user.displayName || user.email})
              </span>
            </div>
          ) : (
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 space-y-2">
              <p className="text-xs text-slate-600 leading-relaxed">
                O armazenamento no dispositivo está desactivado. Inicie sessão Google para guardar
                os seus ensaios na nuvem Firebase.
              </p>
              <button
                type="button"
                onClick={signInWithGoogle}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#0A1628] hover:bg-slate-800 text-white text-xs font-semibold"
              >
                <LogIn className="w-3.5 h-3.5 text-cyan-400" />
                Guardar no Firebase com Google
              </button>
            </div>
          )}

          {totalTrials === 0 ? (
            <div className="py-10 text-center space-y-2 border border-dashed border-slate-200 rounded-xl p-4">
              <RotateCcw className="w-6 h-6 text-slate-400 mx-auto" />
              <div className="text-sm font-semibold text-slate-800">
                Sem ensaios registados ainda
              </div>
              <p className="text-xs text-slate-500 leading-relaxed max-w-xs mx-auto">
                Complete pelo menos um ensaio ao lado para gerar estatísticas reais de precisão e
                tempo de reacção (ms). Nenhum dado é inventado antes da recolha.
              </p>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Summary KPIs */}
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
                  <div className="text-[11px] font-mono text-slate-500">Ensaios</div>
                  <div className="text-xl font-mono font-bold tabular-nums text-slate-900">
                    {totalTrials}
                  </div>
                </div>
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
                  <div className="text-[11px] font-mono text-slate-500">Precisão</div>
                  <div className="text-xl font-mono font-bold tabular-nums text-cyan-800">
                    {accuracyPct}%
                  </div>
                </div>
                <div className="bg-slate-50 border border-slate-200 rounded-lg p-3">
                  <div className="text-[11px] font-mono text-slate-500">Latência Média</div>
                  <div className="text-xl font-mono font-bold tabular-nums text-slate-900">
                    {avgReactionMs} ms
                  </div>
                </div>
              </div>

              {/* SVG Accuracy Bar Chart by Experiment */}
              <div className="space-y-2">
                <div className="text-xs font-semibold text-slate-800">
                  Precisão por Experiência (dados recolhidos)
                </div>
                <div className="space-y-2">
                  {perExpStats.map((st) => (
                    <div key={st.id} className="space-y-1">
                      <div className="flex justify-between text-[11px] font-mono">
                        <span className="text-slate-700">
                          Exp. {st.num} · {st.title}
                        </span>
                        <span className="tabular-nums text-slate-600">
                          {st.count > 0 ? `${st.acc}% (${st.count} ens., ${st.avgMs} ms)` : '0 ensaios'}
                        </span>
                      </div>
                      <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-cyan-600 transition-all"
                          style={{ width: `${st.acc ?? 0}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Trials Log */}
              <div className="space-y-1.5 pt-2 border-t border-slate-200">
                <div className="text-xs font-semibold text-slate-800">Últimos Ensaios</div>
                <div className="max-h-40 overflow-y-auto divide-y divide-slate-100 text-xs">
                  {[...results]
                    .reverse()
                    .slice(0, 6)
                    .map((r, i) => (
                      <div key={`${r.timestamp}-${i}`} className="py-1.5 flex items-center justify-between gap-2">
                        <span className="truncate text-slate-700">
                          {r.correct ? '✓' : '✕'} {r.label}
                        </span>
                        <span className="font-mono tabular-nums text-slate-500 shrink-0">
                          {r.reactionMs} ms
                        </span>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
};
