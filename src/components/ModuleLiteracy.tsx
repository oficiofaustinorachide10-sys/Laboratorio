import React, { useState } from 'react';
import { CheckCircle2, RotateCcw, Sparkles, Volume2, XCircle } from 'lucide-react';
import {
  INITIAL_FINAL_ACTIVITIES,
  MINIMAL_PAIRS,
  PHONEME_GRAPHEME_CHALLENGES,
  SYLLABLE_CONSONANTS,
  SYLLABLE_VOWELS,
  VALID_PT_WORDS_MAP,
} from '../data/literacyData';
import {
  playExperimentFeedback,
  playPhoneticSynthesis,
  speakPortugueseWord,
} from '../utils/acousticSynth';

type LiteracyTab = 'phoneme-grapheme' | 'initial-final' | 'syllables' | 'minimal-pairs';

export const ModuleLiteracy: React.FC = () => {
  const [activeTab, setActiveTab] = useState<LiteracyTab>('phoneme-grapheme');

  // Activity 1 state: Phoneme -> Grapheme
  const [pgIndex, setPgIndex] = useState(0);
  const [pgSelected, setPgSelected] = useState<string | null>(null);
  const pgItem = PHONEME_GRAPHEME_CHALLENGES[pgIndex];

  // Activity 2 state: Initial / Final sounds
  const [ifIndex, setIfIndex] = useState(0);
  const [ifSelected, setIfSelected] = useState<string | null>(null);
  const ifItem = INITIAL_FINAL_ACTIVITIES[ifIndex];

  // Activity 3 state: Syllable & Word Builder
  const [syl1C, setSyl1C] = useState('P');
  const [syl1V, setSyl1V] = useState('A');
  const [syl2C, setSyl2C] = useState('T');
  const [syl2V, setSyl2V] = useState('O');
  const builtSyl1 = `${syl1C}${syl1V}`;
  const builtSyl2 = `${syl2C}${syl2V}`;
  const builtWordKey = `${builtSyl1}+${builtSyl2}`;
  const matchedWord = VALID_PT_WORDS_MAP[builtWordKey];

  const handlePlayPgSound = () => {
    playPhoneticSynthesis({
      mode: pgItem.synthMode,
      f1: pgItem.synthParams.f1,
      f2: pgItem.synthParams.f2,
      voiced: pgItem.synthParams.voiced,
      noiseFreq: pgItem.synthParams.noiseFreq,
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6 space-y-2 max-w-4xl">
        <p className="text-xs font-mono text-cyan-700">Módulo VI · Crianças, Professores e Alfabetização</p>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
          Aquisição da Linguagem e Consciência Fonológica
        </h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          Aprender a ler e escrever exige descobrir que as palavras faladas são compostas por sílabas
          e fonemas — e que esses sons se ligam sistematicamente às letras (princípio alfabético).
          Explore quatro experiências interactivas articulando audição, leitura e explicação pedagógica.
        </p>
      </div>

      {/* Activity Tabs */}
      <div className="flex flex-wrap gap-1.5 p-1.5 bg-slate-100 border border-slate-200 rounded-xl w-fit">
        {(
          [
            ['phoneme-grapheme', '1. Som → Letra'],
            ['initial-final', '2. Sons Iniciais e Rimas'],
            ['syllables', '3. Formar Sílabas e Palavras'],
            ['minimal-pairs', '4. Pares Mínimos'],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setActiveTab(key)}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              activeTab === key
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {/* ACTIVITY 1: HEAR SOUND -> SELECT GRAPHEME */}
      {activeTab === 'phoneme-grapheme' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 space-y-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono text-cyan-700">
                Desafio {pgIndex + 1} de {PHONEME_GRAPHEME_CHALLENGES.length}
              </span>
              <span className="text-xs text-slate-500">Correspondência Fonema–Grafema</span>
            </div>

            <div className="bg-[#0A1628] text-white rounded-xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs font-mono text-cyan-300">Passo 1 · Escute com atenção</div>
                <h2 className="text-lg font-bold">
                  Ouça o som {pgItem.targetPhoneme} e descubra a letra correspondente
                </h2>
                <p className="text-xs text-slate-300">
                  Pode ouvir primeiro o som isolado ou a palavra de apoio em Português Europeu.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handlePlayPgSound}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-xs whitespace-nowrap"
                >
                  <Volume2 className="w-4 h-4" />
                  Ouvir Som
                </button>
                <button
                  type="button"
                  onClick={() => speakPortugueseWord(pgItem.wordExample, 'pt-PT', 0.8)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-medium text-xs whitespace-nowrap"
                >
                  <Volume2 className="w-4 h-4 text-cyan-300" />
                  Ouvir Palavra
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-semibold text-slate-700">
                Passo 2 · Seleccione a letra / grafema que representa este som:
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {pgItem.options.map((opt) => {
                  const chosen = pgSelected === opt;
                  const isCorrect = opt === pgItem.targetGrapheme;
                  let style = 'bg-slate-50 border-slate-200 hover:border-cyan-600 text-slate-900';
                  if (pgSelected) {
                    if (isCorrect) style = 'bg-emerald-50 border-emerald-600 text-emerald-900';
                    else if (chosen) style = 'bg-rose-50 border-rose-500 text-rose-900';
                  }
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => {
                        setPgSelected(opt);
                        playExperimentFeedback(opt === pgItem.targetGrapheme);
                      }}
                      className={`py-5 rounded-xl border-2 text-2xl font-display font-bold transition-colors ${style}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            {pgSelected && (
              <div
                className={`rounded-xl p-4 border space-y-2 ${
                  pgSelected === pgItem.targetGrapheme
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                    : 'bg-amber-50 border-amber-200 text-amber-950'
                }`}
              >
                <div className="flex items-center gap-2 text-sm font-bold">
                  {pgSelected === pgItem.targetGrapheme ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      Excelente! Corresponde a «{pgItem.targetGrapheme}» (como em «{pgItem.wordExample}»).
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4 text-amber-700" />
                      Quase! A letra correspondente é «{pgItem.targetGrapheme}» (como em «{pgItem.wordExample}»).
                    </>
                  )}
                </div>
                <p className="text-xs leading-relaxed">{pgItem.explanation}</p>
                <button
                  type="button"
                  onClick={() => {
                    setPgSelected(null);
                    setPgIndex((i) => (i + 1) % PHONEME_GRAPHEME_CHALLENGES.length);
                  }}
                  className="mt-2 px-4 py-2 rounded-lg bg-[#0A1628] text-white text-xs font-semibold hover:bg-slate-800"
                >
                  Próximo Fonema
                </button>
              </div>
            )}
          </div>

          <aside className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <h3 className="text-base font-bold text-slate-900">
              Por que razão ligar som, boca e letra?
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              A investigação em psicologia da leitura mostra que a alfabetização eficaz combina três
              âncoras em simultâneo: a consciência do som isolado (fonema), a percepção articulatória
              (como se movem os lábios e a língua) e a associação explícita com o grafema escrito.
            </p>
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2 text-xs">
              <div className="font-semibold text-slate-900">Guia para Docentes e Famílias</div>
              <p className="text-slate-600 leading-relaxed">
                Evite pronunciar o nome da letra («efe», «eme») ao treinar consciência fonémica:
                destaque antes o som contínuo ou o ataque silábico (/f/, /m/) e ligue-o de imediato
                à leitura da palavra completa («{pgItem.wordExample}»).
              </p>
            </div>
          </aside>
        </div>
      )}

      {/* ACTIVITY 2: INITIAL / FINAL SOUNDS & RHYMES */}
      {activeTab === 'initial-final' && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 max-w-3xl space-y-5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-cyan-700">
              Actividade {ifIndex + 1} de {INITIAL_FINAL_ACTIVITIES.length} · Som {ifItem.questionType}
            </span>
            <button
              type="button"
              onClick={() => speakPortugueseWord(ifItem.word, 'pt-PT', 0.82)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-medium text-slate-800"
            >
              <Volume2 className="w-3.5 h-3.5 text-cyan-700" />
              Ouvir «{ifItem.word}»
            </button>
          </div>

          <div className="flex items-center gap-4 bg-slate-50 border border-slate-200 rounded-xl p-5">
            <div className="text-3xl font-display font-bold text-slate-900 tracking-wide">
              {ifItem.word}
            </div>
            <div className="flex items-center gap-1.5">
              {ifItem.syllables.map((s, idx) => (
                <span
                  key={`${s}-${idx}`}
                  className="px-2.5 py-1 bg-white border border-slate-200 rounded-md font-mono text-sm text-cyan-800"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          <h2 className="text-lg font-bold text-slate-900">{ifItem.prompt}</h2>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {ifItem.options.map((opt) => {
              const isCorrect = opt === ifItem.answer;
              const isChosen = ifSelected === opt;
              let cls = 'bg-slate-50 border-slate-200 hover:border-cyan-600 text-slate-900';
              if (ifSelected) {
                if (isCorrect) cls = 'bg-emerald-50 border-emerald-600 text-emerald-900';
                else if (isChosen) cls = 'bg-rose-50 border-rose-500 text-rose-900';
              }
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    setIfSelected(opt);
                    playExperimentFeedback(opt === ifItem.answer);
                  }}
                  className={`py-4 px-3 rounded-xl border-2 text-base font-bold transition-colors ${cls}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {ifSelected && (
            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2">
              <p className="text-xs font-bold text-slate-900">
                {ifSelected === ifItem.answer ? 'Correto!' : `Resposta certa: ${ifItem.answer}`}
              </p>
              <p className="text-xs text-slate-700 leading-relaxed">{ifItem.explanation}</p>
              <button
                type="button"
                onClick={() => {
                  setIfSelected(null);
                  setIfIndex((i) => (i + 1) % INITIAL_FINAL_ACTIVITIES.length);
                }}
                className="px-4 py-2 rounded-lg bg-[#0A1628] text-white text-xs font-semibold"
              >
                Seguinte
              </button>
            </div>
          )}
        </div>
      )}

      {/* ACTIVITY 3: SYLLABLE & WORD BUILDER */}
      {activeTab === 'syllables' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-xl p-6 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Construtor de Sílabas e Palavras (CV + CV)
                </h2>
                <p className="text-xs text-slate-600">
                  Combine consoantes e vogais para formar duas sílabas e ouvir a síntese silábica.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSyl1C('P');
                  setSyl1V('A');
                  setSyl2C('T');
                  setSyl2V('O');
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs text-slate-700 hover:bg-slate-50"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Repor «PATO»
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Syllable 1 */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-cyan-800 font-semibold">1.ª Sílaba</span>
                  <span className="text-2xl font-display font-bold text-slate-900">{builtSyl1}</span>
                </div>
                <div className="space-y-2">
                  <div className="text-[11px] text-slate-500">Consoante (ataque):</div>
                  <div className="flex flex-wrap gap-1">
                    {SYLLABLE_CONSONANTS.map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setSyl1C(c)}
                        className={`w-8 h-8 rounded-md text-xs font-bold border ${
                          syl1C === c
                            ? 'bg-[#0A1628] text-white border-[#0A1628]'
                            : 'bg-white text-slate-800 border-slate-200'
                        }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                  <div className="text-[11px] text-slate-500 pt-1">Vogal (núcleo):</div>
                  <div className="flex flex-wrap gap-1">
                    {SYLLABLE_VOWELS.map((v) => (
                      <button
                        key={v}
                        type="button"
                        onClick={() => setSyl1V(v)}
                        className={`w-8 h-8 rounded-md text-xs font-bold border ${
                          syl1V === v
                            ? 'bg-cyan-600 text-white border-cyan-600'
                            : 'bg-white text-slate-800 border-slate-200'
                        }`}
                      >
                        {v}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Syllable 2 */}
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-cyan-800 font-semibold">2.ª Sílaba</span>
                  <span className="text-2xl font-display font-bold text-slate-900">{builtSyl2}</span>
                </div>
                <div className="space-y-2">
                  <div className="text-[11px] text-slate-500">Consoante (ataque):</div>
                  <div className="flex flex-wrap gap-1">
                    {SYLLABLE_CONSONANTS.map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setSyl2C(c)}
                        className={`w-8 h-8 rounded-md text-xs font-bold border ${
                          syl2C === c
                            ? 'bg-[#0A1628] text-white border-[#0A1628]'
                            : 'bg-white text-slate-800 border-slate-200'
                        }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                  <div className="text-[11px] text-slate-500 pt-1">Vogal (núcleo):</div>
                  <div className="flex flex-wrap gap-1">
                    {SYLLABLE_VOWELS.map((v) => (
                      <button
                        key={v}
                        type="button"
                        onClick={() => setSyl2V(v)}
                        className={`w-8 h-8 rounded-md text-xs font-bold border ${
                          syl2V === v
                            ? 'bg-cyan-600 text-white border-cyan-600'
                            : 'bg-white text-slate-800 border-slate-200'
                        }`}
                      >
                        {v}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Result Assembly Bar */}
            <div className="bg-[#0A1628] text-white rounded-xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <div className="text-xs font-mono text-cyan-300">Palavra Construída</div>
                <div className="text-3xl font-display font-bold tracking-wider mt-0.5">
                  {builtSyl1} · {builtSyl2} → {(builtSyl1 + builtSyl2).toLowerCase()}
                </div>
                {matchedWord ? (
                  <p className="text-xs text-emerald-300 mt-1">
                    <Sparkles className="w-3.5 h-3.5 inline mr-1" />
                    Palavra real do Português: <strong>{matchedWord.word}</strong> — {matchedWord.meaning}
                  </p>
                ) : (
                  <p className="text-xs text-slate-300 mt-1">
                    Sequência silábica pronunciável (pseudopalavra fonotacticamente válida). Experimente formar: PATO, BOLA, MALA, FACA ou SAPO.
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => speakPortugueseWord((builtSyl1 + builtSyl2).toLowerCase(), 'pt-PT', 0.8)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-semibold text-xs whitespace-nowrap shrink-0"
              >
                <Volume2 className="w-4 h-4" />
                Ouvir Leitura
              </button>
            </div>
          </div>

          <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-xl p-5 space-y-3">
            <h3 className="text-sm font-bold text-slate-900">Desafios Sugeridos</h3>
            <p className="text-xs text-slate-600">
              Experimente construir estas palavras clicando nas sílabas:
            </p>
            <div className="grid grid-cols-2 gap-2">
              {Object.entries(VALID_PT_WORDS_MAP).map(([key, info]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    const [s1, s2] = key.split('+');
                    setSyl1C(s1[0]);
                    setSyl1V(s1[1]);
                    setSyl2C(s2[0]);
                    setSyl2V(s2[1]);
                    speakPortugueseWord(info.word, 'pt-PT', 0.82);
                  }}
                  className="p-2.5 rounded-lg border border-slate-200 hover:border-cyan-600 bg-slate-50 text-left text-xs font-semibold text-slate-900"
                >
                  {info.word}
                </button>
              ))}
            </div>
          </aside>
        </div>
      )}

      {/* ACTIVITY 4: MINIMAL PAIRS */}
      {activeTab === 'minimal-pairs' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {MINIMAL_PAIRS.map((pair) => (
            <div key={pair.id} className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
              <div className="text-xs font-mono text-cyan-700">{pair.contrastivePhonemes}</div>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => speakPortugueseWord(pair.wordA, 'pt-PT', 0.8)}
                  className="p-4 rounded-xl bg-slate-50 hover:bg-cyan-50 border border-slate-200 text-left space-y-1 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-slate-900">{pair.wordA}</span>
                    <Volume2 className="w-4 h-4 text-cyan-700" />
                  </div>
                  <div className="text-xs font-mono text-slate-500">{pair.ipaA}</div>
                </button>
                <button
                  type="button"
                  onClick={() => speakPortugueseWord(pair.wordB, 'pt-PT', 0.8)}
                  className="p-4 rounded-xl bg-slate-50 hover:bg-cyan-50 border border-slate-200 text-left space-y-1 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-slate-900">{pair.wordB}</span>
                    <Volume2 className="w-4 h-4 text-cyan-700" />
                  </div>
                  <div className="text-xs font-mono text-slate-500">{pair.ipaB}</div>
                </button>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">{pair.explanation}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
