export interface SpeciesCommunicationProfile {
  id: 'human' | 'primate' | 'dolphin' | 'songbird';
  speciesTitle: string;
  scientificName: string;
  imagePath: string;
  vocalOrgan: string;
  vocalLearning: string;
  cognitiveAbilities: string;
  communicationSystem: string;
  structuralLimits: string;
  keyFacts: string[];
  bioacousticType?: 'primate' | 'dolphin' | 'songbird';
}

export const SPECIES_PROFILES: SpeciesCommunicationProfile[] = [
  {
    id: 'primate',
    speciesTitle: 'Primatas Não Humanos',
    scientificName: 'Pan troglodytes / Chlorocebus pygerythrus',
    imagePath: '/src/assets/images/animal_communication_primates_1796890654675.jpg',
    vocalOrgan: 'Laringe com membranas vocais e sacos aéreos laríngeos; trato vocal mais plano.',
    vocalLearning: 'Aprendizagem vocal muito limitada (repertório vocal largamente inato, embora haja flexibilidade gestual e uso contextual aprendido).',
    cognitiveAbilities:
      'Elevada inteligência social, teoria da mente parcial, memória episódica e capacidade de aprender dezenas de símbolos lexicais em cativeiro (ex.: Kanzi).',
    communicationSystem:
      'Chamadas de alarme referenciais específicas (ex.: leopardo, águia, serpente nos macacos vervet), pant-hoots individuais e combinações multimodais gesto-vocal.',
    structuralLimits:
      'Ausência de sintaxe recursiva produtiva e controlo cortical directo limitado sobre a musculatura laríngea em comparação com o córtex motor humano.',
    keyFacts: [
      'Os macacos vervet distinguem predadores com chamadas acústicas distintas.',
      'Chimpanzés adaptam gestos manuais intencionalmente ao nível de atenção do interlocutor.',
      'O controlo vocal rígido deve-se à menor conectividade directa entre o córtex motor e os núcleos laríngeos.',
    ],
    bioacousticType: 'primate',
  },
  {
    id: 'dolphin',
    speciesTitle: 'Golfinhos (Cetáceos Odontocetos)',
    scientificName: 'Tursiops truncatus',
    imagePath: '/src/assets/images/animal_communication_dolphins_1796890655264.jpg',
    vocalOrgan: 'Lábios fónicos nasais e sacos aéreos sob o espiráculo (sem uso de pregas vocais laríngeas subaquáticas).',
    vocalLearning: 'Aprendizagem vocal avançada ao longo de toda a vida.',
    cognitiveAbilities:
      'Cérebro altamente encefalizado, reconhecimento especular, cooperação complexa, transmissão cultural de técnicas de caça e identificação individual.',
    communicationSystem:
      'Assobios assinatura únicos (funcionam como identificadores individuais ou «nomes» acústicos), cliques de ecolocalização e chamadas pulsadas sociais.',
    structuralLimits:
      'Elevada sofisticação referencial e aprendizagem vocal, mas sem evidência de estrutura hierárquica sintáctica combinatória equivalente às línguas humanas.',
    keyFacts: [
      'Cada golfinho-roaz desenvolve um assobio assinatura distinto no primeiro ano de vida.',
      'Os golfinhos conseguem imitar o assobio assinatura de parceiros para os chamar.',
      'Comunicam sob água a altas frequências (tipicamente 4 a 20 kHz nos assobios).',
    ],
    bioacousticType: 'dolphin',
  },
  {
    id: 'songbird',
    speciesTitle: 'Aves Canoras',
    scientificName: 'Turdus merula / Taeniopygia guttata',
    imagePath: '/src/assets/images/animal_communication_songbirds_1796890654788.jpg',
    vocalOrgan: 'Siringe bipartida na base da traqueia (permite produzir dois sons independentes em simultâneo).',
    vocalLearning: 'Aprendizagem vocal notável por imitação durante um período crítico juvenil.',
    cognitiveAbilities:
      'Memória auditivo-motora precisa, aprendizagem de dialectos regionais e reconhecimento de vizinhos territoriais pelo canto.',
    communicationSystem:
      'Motivos melódicos estruturados com regras fonotácticas de sequência (sintaxe fonológica), usados na defesa territorial e no cortejo.',
    structuralLimits:
      'A combinação de sílabas altera padrões acústicos e estéticos, mas não gera proposições semânticas composicionais abertas (a ordem das notas raramente codifica significado proposicional recursivo).',
    keyFacts: [
      'Partilham paralelos neurobiológicos com humanos: circuito palial-estriatal análogo à via cortico-estriatal humana.',
      'Aves criadas em isolamento auditivo não desenvolvem o canto adulto normal, mostrando a importância da exposição linguística precoce.',
      'Genes como o FOXP2 desempenham papel conservado na plasticidade vocal das aves e dos humanos.',
    ],
    bioacousticType: 'songbird',
  },
  {
    id: 'human',
    speciesTitle: 'Ser Humano',
    scientificName: 'Homo sapiens',
    imagePath: '/src/assets/images/hero_brain_vocal_science_1796890652368.jpg',
    vocalOrgan: 'Laringe descida, trato vocal em ângulo recto (cavidade faríngea e oral proporcionais), língua flexível e controlo respiratório fino.',
    vocalLearning: 'Aprendizagem vocal, lexical e gramatical ilimitada e cumulativa.',
    cognitiveAbilities:
      'Teoria da mente recursiva, atenção conjunta precoce, memória de trabalho simbólica e capacidade de abstracção temporal.',
    communicationSystem:
      'Dupla articulação (fonemas sem significado combinam-se em morfemas e frases infinitas), deslocamento temporal/espacial e transmissão cultural intergeracional.',
    structuralLimits:
      'Limitada apenas pela memória de trabalho, velocidade articulatória e convenções pragmáticas — sem limite teórico para o número de enunciados possíveis.',
    keyFacts: [
      'A via cortico-ambígua directa liga o córtex motor directamente aos neurónios motores da laringe.',
      'Permite falar sobre o passado, o futuro, o hipotético e o abstracto (deslocamento).',
      'Um inventário finito de ~30–40 fonemas gera dezenas de milhares de palavras e infinitas frases.',
    ],
  },
];

export interface HockettComparisonRow {
  feature: string;
  description: string;
  humanLanguage: string;
  nonHumanPrimates: string;
  dolphinsSongbirds: string;
}

export const HOCKETT_COMPARISON: HockettComparisonRow[] = [
  {
    feature: 'Dualidade de Padronização',
    description: 'Unidades mínimas sem significado (fonemas) combinam-se em unidades significativas (morfemas).',
    humanLanguage: 'Plena e produtiva em todas as línguas',
    nonHumanPrimates: 'Residual (combinações limitadas de chamadas)',
    dolphinsSongbirds: 'Fonológica no canto das aves (sem morfemas composicionais)',
  },
  {
    feature: 'Produtividade e Recursividade',
    description: 'Capacidade de criar e compreender enunciados inéditos e encaixar estruturas sintácticas.',
    humanLanguage: 'Ilimitada (recursividade sintáctica aberta)',
    nonHumanPrimates: 'Sistema relativamente fechado de sinais',
    dolphinsSongbirds: 'Recombinação de motivos melódicos sem proposições abertas',
  },
  {
    feature: 'Deslocamento',
    description: 'Referência a eventos distantes no tempo (passado/futuro), no espaço ou imaginários.',
    humanLanguage: 'Universal e livre',
    nonHumanPrimates: 'Vinculada sobretudo ao aqui e agora (excepção: dança das abelhas nos insectos)',
    dolphinsSongbirds: 'Contexto imediato social/territorial',
  },
  {
    feature: 'Aprendizagem Vocal',
    description: 'Aquisição de novos padrões sonoros por imitação social após o nascimento.',
    humanLanguage: 'Essencial e vitalícia',
    nonHumanPrimates: 'Muito reduzida nas vocalizações; maior nos gestos',
    dolphinsSongbirds: 'Alta (evolução convergente independente)',
  },
  {
    feature: 'Transmissão Cultural',
    description: 'O sistema específico não é herdado geneticamente, mas aprendido no grupo social.',
    humanLanguage: 'Total (línguas variam culturalmente)',
    nonHumanPrimates: 'Parcial em gestos e uso contextual',
    dolphinsSongbirds: 'Presente em dialectos regionais e assobios de grupo',
  },
];

export const EVOLUTION_MILESTONES = [
  {
    id: 'neuro-circuit',
    title: 'Controlo Cortical Directo da Laringe',
    detail:
      'Ao contrário de outros primatas, os humanos desenvolveram projecções directas do córtex motor primário para o núcleo ambíguo no tronco cerebral, permitindo controlo voluntário preciso sobre a fonação e a respiração.',
  },
  {
    id: 'vocal-anatomy',
    title: 'Configuração do Trato Vocal Supralaríngeo',
    detail:
      'A descida relativa da laringe e a flexão da base do crânio criaram uma cavidade faríngea ampla e uma cavidade oral em ângulo quase recto, ampliando o espaço acústico das vogais [i, a, u].',
  },
  {
    id: 'foxp2-plasticity',
    title: 'Plasticidade Sináptica e Gene FOXP2',
    detail:
      'A variante humana da proteína FOXP2 e as redes córtico-estriatais facilitam a aprendizagem motora sequencial rápida necessária tanto à articulação da fala como à sintaxe.',
  },
  {
    id: 'social-cognition',
    title: 'Atenção Conjunta e Cooperação Social',
    detail:
      'A linguagem evoluiu num nicho de cooperação intensa: a partilha intencional de estados mentais impulsionou convenções simbólicas e gramaticalização ao longo de gerações.',
  },
];
