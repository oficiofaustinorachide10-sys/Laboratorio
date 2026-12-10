export interface PhonemeGraphemeChallenge {
  id: string;
  targetPhoneme: string;
  targetGrapheme: string;
  wordExample: string;
  variety: 'pt-PT';
  options: string[];
  explanation: string;
  synthMode: 'vowel' | 'fricative' | 'plosive' | 'nasal' | 'lateral';
  synthParams: {
    f1?: number;
    f2?: number;
    voiced: boolean;
    noiseFreq?: number;
  };
}

export const PHONEME_GRAPHEME_CHALLENGES: PhonemeGraphemeChallenge[] = [
  {
    id: 'pg-f',
    targetPhoneme: '/f/',
    targetGrapheme: 'F',
    wordExample: 'foca',
    variety: 'pt-PT',
    options: ['F', 'V', 'P', 'M'],
    explanation:
      'O fonema /f/ é uma fricativa labiodental surda: o ar passa entre os incisivos superiores e o lábio inferior sem vibração das pregas vocais. Corresponde ao grafema «f» (como em «foca» ou «faca»).',
    synthMode: 'fricative',
    synthParams: { voiced: false, noiseFreq: 3800 },
  },
  {
    id: 'pg-z',
    targetPhoneme: '/z/',
    targetGrapheme: 'Z',
    wordExample: 'zebra',
    variety: 'pt-PT',
    options: ['S', 'Z', 'X', 'L'],
    explanation:
      'O som /z/ é uma fricativa alveolar sonora: sente-se a vibração na garganta quando se pronuncia «zebra». Em início de palavra representa-se pela letra «z» (e entre vogais também por «s», como em «casa»).',
    synthMode: 'fricative',
    synthParams: { voiced: true, noiseFreq: 5200 },
  },
  {
    id: 'pg-m',
    targetPhoneme: '/m/',
    targetGrapheme: 'M',
    wordExample: 'maçã',
    variety: 'pt-PT',
    options: ['N', 'M', 'B', 'P'],
    explanation:
      'O fonema /m/ é nasal bilabial: fechamos os dois lábios e o som sai pelo nariz! Corresponde à letra «m» antes de vogais, como em «maçã» ou «mala».',
    synthMode: 'nasal',
    synthParams: { voiced: true, f1: 270, f2: 1100 },
  },
  {
    id: 'pg-i',
    targetPhoneme: '/i/',
    targetGrapheme: 'I',
    wordExample: 'ilha',
    variety: 'pt-PT',
    options: ['A', 'E', 'I', 'U'],
    explanation:
      'A vogal /i/ articula-se com a língua bem alta e à frente na boca e os lábios esticados. Corresponde ao grafema «i», como em «ilha».',
    synthMode: 'vowel',
    synthParams: { voiced: true, f1: 280, f2: 2250 },
  },
  {
    id: 'pg-u',
    targetPhoneme: '/u/',
    targetGrapheme: 'U',
    wordExample: 'uva',
    variety: 'pt-PT',
    options: ['O', 'U', 'A', 'I'],
    explanation:
      'A vogal /u/ tem a língua recuada e os lábios bem arredondados em forma de círculo pequeno. Corresponde ao grafema «u» em «uva».',
    synthMode: 'vowel',
    synthParams: { voiced: true, f1: 310, f2: 780 },
  },
  {
    id: 'pg-sh',
    targetPhoneme: '/ʃ/',
    targetGrapheme: 'CH / X',
    wordExample: 'chave',
    variety: 'pt-PT',
    options: ['CH / X', 'NH', 'LH', 'S'],
    explanation:
      'O fonema /ʃ/ (som de «ch» em «chave» ou «x» em «xarope») é uma fricativa pós-alveolar surda. Na ortografia do português, um único som pode ser escrito com o dígrafo «ch» ou com a letra «x».',
    synthMode: 'fricative',
    synthParams: { voiced: false, noiseFreq: 3100 },
  },
];

export interface InitialFinalActivity {
  id: string;
  word: string;
  syllables: string[];
  initialSound: string;
  finalSound: string;
  questionType: 'inicial' | 'final';
  prompt: string;
  options: string[];
  answer: string;
  explanation: string;
}

export const INITIAL_FINAL_ACTIVITIES: InitialFinalActivity[] = [
  {
    id: 'if-1',
    word: 'Pato',
    syllables: ['pa', 'to'],
    initialSound: '/p/',
    finalSound: '/u/',
    questionType: 'inicial',
    prompt: 'Qual é o som e a letra inicial da palavra «PATO»?',
    options: ['P', 'B', 'T', 'M'],
    answer: 'P',
    explanation: '«Pato» começa com a oclusiva bilabial surda /p/, escrita com a letra P.',
  },
  {
    id: 'if-2',
    word: 'Sol',
    syllables: ['sol'],
    initialSound: '/s/',
    finalSound: '/ɫ/',
    questionType: 'final',
    prompt: 'Com que letra termina a palavra «SOL»?',
    options: ['L', 'U', 'O', 'R'],
    answer: 'L',
    explanation: 'Embora no final da sílaba o «l» possa soar velarizado ([ɫ]) ou semivocalizado consoante a variedade, a grafia termina na consoante L (plural: sóis).',
  },
  {
    id: 'if-3',
    word: 'Bola',
    syllables: ['bo', 'la'],
    initialSound: '/b/',
    finalSound: '/ɐ/',
    questionType: 'inicial',
    prompt: 'Que palavra começa com o mesmo som inicial de «BOLA»?',
    options: ['Bota', 'Pote', 'Mota', 'Cola'],
    answer: 'Bota',
    explanation: '«Bola» e «Bota» partilham exactamente o mesmo ataque silábico /b/ (oclusiva bilabial sonora).',
  },
  {
    id: 'if-4',
    word: 'Mão',
    syllables: ['mão'],
    initialSound: '/m/',
    finalSound: '/ɐ̃w̃/',
    questionType: 'final',
    prompt: 'Qual destas palavras rima com «MÃO»?',
    options: ['Pão', 'Mar', 'Mala', 'Pé'],
    answer: 'Pão',
    explanation: '«Mão» e «Pão» partilham a mesma rima silábica nasal [ɐ̃w̃], variando apenas no fonema inicial (/m/ vs. /p/).',
  },
];

export const SYLLABLE_CONSONANTS = ['P', 'B', 'T', 'D', 'M', 'L', 'S', 'F', 'V', 'C'];
export const SYLLABLE_VOWELS = ['A', 'E', 'I', 'O', 'U'];

export const VALID_PT_WORDS_MAP: Record<string, { word: string; syllables: string[]; meaning: string }> = {
  'PA+TO': { word: 'Pato', syllables: ['PA', 'TO'], meaning: 'Ave aquática; exemplo clássico do par mínimo pato/bato.' },
  'BA+TO': { word: 'Bato', syllables: ['BA', 'TO'], meaning: 'Forma do verbo bater; contrasta com «pato» pela sonoridade.' },
  'BO+LA': { word: 'Bola', syllables: ['BO', 'LA'], meaning: 'Objecto esférico; contrasta com «cola» e «mola».' },
  'MA+LA': { word: 'Mala', syllables: ['MA', 'LA'], meaning: 'Saco de viagem; inicia com nasal bilabial /m/.' },
  'LA+TA': { word: 'Lata', syllables: ['LA', 'TA'], meaning: 'Recipiente metálico; inicia com lateral alveolar /l/.' },
  'FA+CA': { word: 'Faca', syllables: ['FA', 'CA'], meaning: 'Utensílio de corte; contrasta com «vaca» por /f/ surdo vs /v/ sonoro.' },
  'VA+CA': { word: 'Vaca', syllables: ['VA', 'CA'], meaning: 'Animal mamífero; inicia com fricativa labiodental sonora /v/.' },
  'SA+PO': { word: 'Sapo', syllables: ['SA', 'PO'], meaning: 'Anfíbio; inicia com fricativa alveolar surda /s/.' },
  'CO+LA': { word: 'Cola', syllables: ['CO', 'LA'], meaning: 'Substância adesiva; inicia com oclusiva velar surda /k/.' },
  'DE+DO': { word: 'Dedo', syllables: ['DE', 'DO'], meaning: 'Parte da mão; inicia com oclusiva dental sonora /d/.' },
};

export interface RhymeMinimalPairItem {
  id: string;
  wordA: string;
  ipaA: string;
  wordB: string;
  ipaB: string;
  contrastivePhonemes: string;
  explanation: string;
}

export const MINIMAL_PAIRS: RhymeMinimalPairItem[] = [
  {
    id: 'mp-1',
    wordA: 'Pato',
    ipaA: '[ˈpa.tu]',
    wordB: 'Bato',
    ipaB: '[ˈba.tu]',
    contrastivePhonemes: '/p/ (surdo) ↔ /b/ (sonoro)',
    explanation: 'Apenas a vibração das pregas vocais no primeiro fonema distingue os dois significados.',
  },
  {
    id: 'mp-2',
    wordA: 'Faca',
    ipaA: '[ˈfa.kɐ]',
    wordB: 'Vaca',
    ipaB: '[ˈva.kɐ]',
    contrastivePhonemes: '/f/ (surdo) ↔ /v/ (sonoro)',
    explanation: 'Mesmo ponto labiodental e modo fricativo; a distinção fonémica reside na sonoridade.',
  },
  {
    id: 'mp-3',
    wordA: 'Caro',
    ipaA: '[ˈka.ɾu]',
    wordB: 'Carro',
    ipaB: '[ˈka.ʁu]',
    contrastivePhonemes: '/ɾ/ (tepe) ↔ /ʁ/ (uvular/forte)',
    explanation: 'Em posição intervocálica, o português distingue o «r» simples (tepe alveolar) do «r» múltiplo/forte.',
  },
  {
    id: 'mp-4',
    wordA: 'Mato',
    ipaA: '[ˈma.tu]',
    wordB: 'Nato',
    ipaB: '[ˈna.tu]',
    contrastivePhonemes: '/m/ (bilabial) ↔ /n/ (alveolar)',
    explanation: 'Ambas são nasais sonoras, mas diferem no ponto de articulação (lábios vs. alvéolos).',
  },
];
