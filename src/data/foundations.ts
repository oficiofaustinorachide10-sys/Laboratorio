export interface ConceptualDistinction {
  term: string;
  discipline: string;
  definition: string;
  contrastNote: string;
  example: string;
}

export const CONCEPTUAL_DISTINCTIONS: ConceptualDistinction[] = [
  {
    term: 'Linguagem',
    discipline: 'Ciência Cognitiva · Linguística Geral',
    definition:
      'Capacidade biológica e cognitiva exclusiva da espécie humana que permite adquirir, representar mentalmente e utilizar sistemas simbólicos complexos, produtivos e recursivos para comunicar.',
    contrastNote: 'Não se confunde com uma língua particular nem depende apenas da oralidade (inclui línguas gestuais).',
    example: 'A faculdade humana universal que permite a qualquer criança adquirir português, mandarim ou Língua Gestual Portuguesa.',
  },
  {
    term: 'Língua',
    discipline: 'Linguística · Sociolinguística',
    definition:
      'Sistema estruturado e socialmente partilhado de signos, regras fonológicas, morfológicas, sintácticas e semânticas (Saussure, 1916).',
    contrastNote: 'É um património colectivo e convencional, enquanto a linguagem é a faculdade humana subjacente.',
    example: 'A Língua Portuguesa, nas suas variedades europeia, brasileira, angolana, moçambicana, entre outras.',
  },
  {
    term: 'Fala',
    discipline: 'Fonética · Fisiologia Articulatória',
    definition:
      'Realização motora, física e acústica individual da língua através da coordenação entre respiração, fonação laríngea e articulação supraglótica.',
    contrastNote: 'Pode existir linguagem preservada sem fala funcional (ex.: disartria grave ou uso de língua gestual).',
    example: 'A pronúncia concreta da palavra «pato» com variação acústica individual de timbre e duração.',
  },
  {
    term: 'Voz',
    discipline: 'Acústica · Laringologia',
    definition:
      'Sinal sonoro periódico gerado na laringe pela vibração aerodinâmica e mioelástica das pregas vocais impulsionadas pelo fluxo de ar expiratório.',
    contrastNote: 'A voz fornece a fonte sonora laríngea (frequência fundamental), que depois é moldada pelo aparelho articulatório na fala.',
    example: 'A diferença acústica de altura (F0) entre uma voz grave e uma voz aguda, ou a afonia quando as pregas vocais inflamam.',
  },
  {
    term: 'Comunicação',
    discipline: 'Semiótica · Etologia · Pragmática',
    definition:
      'Processo amplo de transmissão e interpretação de informação entre emissores e receptores através de sinais acústicos, visuais, químicos ou tácteis.',
    contrastNote: 'Muitas espécies animais possuem sistemas de comunicação sofisticados; a linguagem humana distingue-se pela sintaxe recursiva e produtividade aberta.',
    example: 'Os assobios assinatura dos golfinhos, as chamadas de alarme dos primatas ou um semáforo rodoviário.',
  },
  {
    term: 'Fonética',
    discipline: 'Linguística · Acústica · Fisiologia',
    definition:
      'Estudo científico das propriedades físicas dos sons da fala humana: produção articulatória, propagação acústica (espectro e formantes) e percepção auditiva.',
    contrastNote: 'Analisa os fones [p], [b], [ɾ] como eventos físicos mensuráveis, independentemente do seu valor distintivo.',
    example: 'Medir em Hertz os formantes F1 e F2 da vogal [i] ou a duração do intervalo de sonoridade (VOT).',
  },
  {
    term: 'Fonologia',
    discipline: 'Linguística Teórica',
    definition:
      'Estudo da organização mental e funcional dos sons numa língua específica: que contrastes distinguem significados e que regras regem a estrutura silábica e prosódica.',
    contrastNote: 'Enquanto a Fonética estuda o contínuo físico, a Fonologia estuda unidades abstractas e distintivas (fonemas, traços, sílabas).',
    example: 'Em português, /p/ e /b/ são fonemas distintos porque opõem «pato» a «bato»; já [ʁ] e [ʀ] podem ser variantes do mesmo fonema.',
  },
  {
    term: 'Psicolinguística',
    discipline: 'Psicologia Cognitiva · Linguística',
    definition:
      'Investigação dos processos mentais envolvidos na compreensão, produção, armazenamento lexical e aquisição da linguagem em tempo real.',
    contrastNote: 'Recorre a paradigmas experimentais como tempos de reacção, decisão lexical e rastreio ocular.',
    example: 'Estudar em quantos milissegundos um falante reconhece uma palavra frequente face a uma pseudopalavra.',
  },
  {
    term: 'Neurolinguística',
    discipline: 'Neurociência Cognitiva · Linguística',
    definition:
      'Estudo dos mecanismos cerebrais, redes corticais e vias de substância branca que sustentam o processamento linguístico e as suas perturbações.',
    contrastNote: 'Combina evidência de lesões (afasias) com neuroimagem funcional (fMRI, EEG/MEG, tractografia).',
    example: 'Mapear a interacção entre o giro frontal inferior esquerdo, o córtex temporal e o fascículo arqueado.',
  },
];

export interface BibliographicReference {
  id: string;
  authors: string;
  year: string;
  title: string;
  publisherOrJournal: string;
  domain: string;
}

export const BIBLIOGRAPHIC_REFERENCES: BibliographicReference[] = [
  {
    id: 'ref-ipa',
    authors: 'International Phonetic Association (IPA)',
    year: '1999',
    title: 'Handbook of the International Phonetic Association: A Guide to the Use of the International Phonetic Alphabet',
    publisherOrJournal: 'Cambridge University Press',
    domain: 'Fonética · AFI',
  },
  {
    id: 'ref-ladefoged',
    authors: 'Ladefoged, P., & Johnson, K.',
    year: '2014',
    title: 'A Course in Phonetics (7.ª ed.)',
    publisherOrJournal: 'Cengage Learning',
    domain: 'Fonética Articulatória e Acústica',
  },
  {
    id: 'ref-mateus',
    authors: 'Mateus, M. H. M., Brito, A. M., Duarte, I., & Faria, I. H.',
    year: '2003',
    title: 'Gramática da Língua Portuguesa (5.ª ed.)',
    publisherOrJournal: 'Caminho (Lisboa)',
    domain: 'Fonologia e Gramática do Português',
  },
  {
    id: 'ref-hickok',
    authors: 'Hickok, G., & Poeppel, D.',
    year: '2007',
    title: 'The cortical organization of speech processing',
    publisherOrJournal: 'Nature Reviews Neuroscience, 8(5), 393–402',
    domain: 'Neurolinguística',
  },
  {
    id: 'ref-levelt',
    authors: 'Levelt, W. J. M.',
    year: '1999',
    title: 'Models of word production',
    publisherOrJournal: 'Trends in Cognitive Sciences, 3(6), 223–232',
    domain: 'Psicolinguística',
  },
  {
    id: 'ref-simsim',
    authors: 'Sim-Sim, I.',
    year: '1998',
    title: 'Desenvolvimento da Linguagem',
    publisherOrJournal: 'Universidade Aberta (Lisboa)',
    domain: 'Aquisição da Linguagem',
  },
  {
    id: 'ref-fitch',
    authors: 'Fitch, W. T.',
    year: '2010',
    title: 'The Evolution of Language',
    publisherOrJournal: 'Cambridge University Press',
    domain: 'Evolução e Comunicação Animal',
  },
  {
    id: 'ref-saussure',
    authors: 'Saussure, F. de',
    year: '1916',
    title: 'Cours de linguistique générale (trad. portuguesa: Curso de Linguística Geral)',
    publisherOrJournal: 'Payot / Publicações Dom Quixote',
    domain: 'Linguística Geral',
  },
];
