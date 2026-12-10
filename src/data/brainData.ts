import { BrainRegion, NeuralPathway } from '../types/lab';

export const BRAIN_REGIONS: BrainRegion[] = [
  {
    id: 'broca',
    name: 'Área de Broca',
    brodmann: 'Áreas de Brodmann 44 e 45 (pars opercularis e pars triangularis)',
    anatomicalLocation: 'Porção posterior do giro frontal inferior do hemisfério esquerdo (na maioria dos indivíduos).',
    languageFunctions: [
      'Planeamento articulatório e sequenciação motora dos gestos da fala',
      'Processamento sintáctico complexo e unificação estrutural da frase',
      'Conversão de representações fonológicas em programas motores enviados ao córtex motor',
    ],
    scientificExplanation:
      'Descrita originalmente por Paul Broca em 1861, a investigação contemporânea mostra que esta região não opera como uma "caixa isolada da fala": integra a via dorsal da linguagem, articulando sintaxe, memória de trabalho fonológica e preparação motora em diálogo contínuo com os córtices temporal e motor.',
    networkRole: 'Nó frontal de unificação sintáctica e programação articulatória (Via Dorsal).',
    coordinates2D: { x: 29, y: 42 },
    coordinates3D: [-0.95, 0.25, 0.65],
    colorHex: '#0284C7',
    pathwayStepLabel: 'Programação sintáctica e articulatória',
  },
  {
    id: 'wernicke',
    name: 'Área de Wernicke',
    brodmann: 'Área de Brodmann 22 (porção posterior)',
    anatomicalLocation: 'Terço posterior do giro temporal superior esquerdo, adjacente ao sulco temporal superior.',
    languageFunctions: [
      'Interface acústico-fonológica e acesso ao léxico mental',
      'Segmentação de sequências sonoras contínuas em unidades linguísticas significativas',
      'Monitorização auditiva e retroalimentação da própria fala produzida',
    ],
    scientificExplanation:
      'Identificada por Carl Wernicke em 1874, esta zona integra uma rede temporal bilateral mais ampla. No modelo de dupla via de Hickok & Poeppel (2007), o córtex temporal posterior estabelece a ponte entre o som percebido (via ventral de compreensão semântica) e o sistema articulatório (via dorsal).',
    networkRole: 'Nó temporal de descodificação fonológica e interface léxico-semântica.',
    coordinates2D: { x: 64, y: 49 },
    coordinates3D: [-0.98, 0.05, -0.48],
    colorHex: '#0891B2',
    pathwayStepLabel: 'Descodificação fonológica e lexical',
  },
  {
    id: 'auditory-cortex',
    name: 'Córtex Auditivo Primário',
    brodmann: 'Áreas de Brodmann 41 e 42 (Giro de Heschl)',
    anatomicalLocation: 'Superfície dorsal do giro temporal superior, oculta parcialmente no interior do sulco lateral (fissura de Sylvius).',
    languageFunctions: [
      'Análise espectro-temporal fina dos sinais acústicos da fala (frequências, formantes e modulações)',
      'Recepção das vias auditivas provenientes do tronco encefálico e tálamo (corpo geniculado medial)',
      'Extracção inicial de pistas acústicas antes da categorização fonémica',
    ],
    scientificExplanation:
      'Antes de qualquer palavra ser reconhecida, o córtex auditivo primário decompõe o sinal acústico contínuo segundo a sua organização tonotópica. Só após esta análise acústica inicial a rede temporal adjacente interpreta os padrões como fonemas de uma língua específica.',
    networkRole: 'Porta de entrada cortical para o sinal acústico da fala.',
    coordinates2D: { x: 52, y: 48 },
    coordinates3D: [-1.02, 0.02, -0.15],
    colorHex: '#0EA5E9',
    pathwayStepLabel: 'Análise acústica e espectral inicial',
  },
  {
    id: 'motor-cortex',
    name: 'Córtex Motor Primário',
    brodmann: 'Área de Brodmann 4 (Giro pré-central)',
    anatomicalLocation: 'Giro pré-central do lobo frontal, imediatamente anterior ao sulco central (região ventrolateral dedicada à face, língua e laringe).',
    languageFunctions: [
      'Execução dos comandos motores para os músculos da laringe, língua, lábios, véu palatino e mandíbula',
      'Coordenação temporal milimétrica entre expiração, fonação e articulação',
      'Representação somatotópica dos órgãos fonadores na porção inferior do giro pré-central',
    ],
    scientificExplanation:
      'Recebe os planos motores já estruturados pela área de Broca, córtex pré-motor e ínsula anterior. Através do feixe corticobulbar e da modulação do cerebelo e dos gânglios da base, envia impulsos eléctricos precisos aos nervos cranianos que controlam o aparelho fonador.',
    networkRole: 'Efector cortical final dos movimentos articulatórios da fala.',
    coordinates2D: { x: 43, y: 31 },
    coordinates3D: [-0.88, 0.58, 0.12],
    colorHex: '#2563EB',
    pathwayStepLabel: 'Execução motora dos articuladores',
  },
  {
    id: 'prefrontal-cortex',
    name: 'Córtex Pré-Frontal',
    brodmann: 'Áreas de Brodmann 9, 10 e 46',
    anatomicalLocation: 'Porção mais anterior do lobo frontal, à frente das áreas pré-motoras e do giro frontal inferior.',
    languageFunctions: [
      'Planeamento intencional da mensagem e organização pragmática do discurso',
      'Memória de trabalho verbal e selecção lexical em contextos com competição semântica',
      'Inibição de respostas irrelevantes e controlo executivo da conversação',
    ],
    scientificExplanation:
      'A linguagem não começa nos músculos nem apenas na gramática: exige intenção comunicativa, coerência discursiva e atenção selectiva. O córtex pré-frontal dorsolateral coordena o que queremos dizer, ajusta o registo ao interlocutor e mantém activos os elementos da frase durante a produção.',
    networkRole: 'Controlo executivo, intenção comunicativa e planeamento discursivo.',
    coordinates2D: { x: 18, y: 36 },
    coordinates3D: [-0.72, 0.36, 0.92],
    colorHex: '#1D4ED8',
    pathwayStepLabel: 'Intenção comunicativa e planeamento discursivo',
  },
  {
    id: 'angular-gyrus',
    name: 'Giro Angular',
    brodmann: 'Área de Brodmann 39',
    anatomicalLocation: 'Lóbulo parietal inferior, na junção entre os lobos parietal, temporal e occipital.',
    languageFunctions: [
      'Integração multimodal entre informação visual (grafemas), auditiva (fonemas) e semântica',
      'Participação central no processamento semântico global e na compreensão da leitura',
      'Mediação de associações conceptuais e recuperação de significados complexos',
    ],
    scientificExplanation:
      'Localizado numa encruzilhada anatómica estratégica entre a visão occipital, o som temporal e a somestesia parietal, o giro angular funciona como centro de convergência semântica — essencial na leitura, na interpretação metafórica e na integração entre palavra escrita e palavra falada.',
    networkRole: 'Nó associativo parietal de integração semântica e leitura.',
    coordinates2D: { x: 69, y: 35 },
    coordinates3D: [-0.85, 0.45, -0.62],
    colorHex: '#0F766E',
    pathwayStepLabel: 'Integração semântica e multimodal',
  },
  {
    id: 'arcuate-fasciculus',
    name: 'Fascículo Arqueado',
    brodmann: 'Feixe de substância branca de associação longa (via dorsal)',
    anatomicalLocation: 'Tracto axonal em arco que contorna o sulco lateral, ligando os lobos temporal e parietal ao lobo frontal.',
    languageFunctions: [
      'Condução bidireccional rápida de sinais entre o córtex temporal posterior e o córtex frontal inferior',
      'Suporte à repetição verbal, aprendizagem fonológica de novas palavras e retroalimentação auditivo-motora',
      'Integração funcional da rede perissilviana da linguagem',
    ],
    scientificExplanation:
      'Longe de ser um simples "cabo unidireccional", o fascículo arqueado integra múltiplos sub-feixes axonais (segmento directo e segmentos indirectos via lobo parietal). A sua mielinização durante a infância acompanha o desenvolvimento da repetição, da memória fonológica e da sintaxe complexa.',
    networkRole: 'Auto-estrada de substância branca que interliga compreensão e produção na Via Dorsal.',
    coordinates2D: { x: 49, y: 39 },
    coordinates3D: [-0.78, 0.35, -0.1],
    colorHex: '#06B6D4',
    pathwayStepLabel: 'Transmissão dorsal bidireccional',
  },
];

export const NEURAL_PATHWAYS: NeuralPathway[] = [
  {
    id: 'comprehension-to-production',
    title: 'Percurso Completo: Da Percepção à Produção da Fala',
    subtitle: 'Ouvir uma pergunta, compreender o significado e formular uma resposta falada',
    description:
      'Este percurso ilustra como a linguagem resulta de redes distribuídas em interacção paralela (modelo de dupla via), e nunca de compartimentos isolados.',
    steps: [
      {
        regionId: 'auditory-cortex',
        title: '1. Captação e Análise Acústica',
        detail:
          'As ondas sonoras chegam ao córtex auditivo primário (giro de Heschl), onde as frequências e transições acústicas são decompostas.',
        timingMs: '0–80 ms',
      },
      {
        regionId: 'wernicke',
        title: '2. Reconhecimento Fonológico',
        detail:
          'A rede temporal posterior (área de Wernicke e sulco temporal superior) converte padrões sonoros em fonemas e activa entradas lexicais.',
        timingMs: '80–200 ms',
      },
      {
        regionId: 'angular-gyrus',
        title: '3. Integração Semântica',
        detail:
          'Em cooperação com a via ventral temporal e o giro angular, o significado conceptual da mensagem é integrado com o contexto.',
        timingMs: '200–380 ms',
      },
      {
        regionId: 'prefrontal-cortex',
        title: '4. Formulação e Intenção Discursiva',
        detail:
          'O córtex pré-frontal selecciona a intenção comunicativa, recupera conceitos e organiza a resposta no plano pragmático.',
        timingMs: '380–520 ms',
      },
      {
        regionId: 'arcuate-fasciculus',
        title: '5. Sincronização pela Via Dorsal',
        detail:
          'O fascículo arqueado transmite e sincroniza representações fonológicas entre o lobo temporal/parietal e o lobo frontal.',
        timingMs: '520–590 ms',
      },
      {
        regionId: 'broca',
        title: '6. Programação Sintáctica e Articulatória',
        detail:
          'A área de Broca estrutura a sequência morfossintáctica e converte os fonemas em programas motores silábicos.',
        timingMs: '590–720 ms',
      },
      {
        regionId: 'motor-cortex',
        title: '7. Execução Motora da Fala',
        detail:
          'O córtex motor primário activa os músculos da laringe, língua, lábios e véu palatino, gerando a fala acústica.',
        timingMs: '720–900 ms',
      },
    ],
    connections: [
      ['auditory-cortex', 'wernicke'],
      ['wernicke', 'angular-gyrus'],
      ['angular-gyrus', 'prefrontal-cortex'],
      ['wernicke', 'arcuate-fasciculus'],
      ['arcuate-fasciculus', 'broca'],
      ['prefrontal-cortex', 'broca'],
      ['broca', 'motor-cortex'],
    ],
  },
  {
    id: 'word-repetition',
    title: 'Repetição Imediata (Via Dorsal Auditivo-Motora)',
    subtitle: 'Ouvir e repetir uma sequência sonora ou pseudopalavra',
    description:
      'Quando repetimos uma palavra desconhecida, o sinal percorre rapidamente a via dorsal através do fascículo arqueado sem depender exclusivamente do acesso semântico profundo.',
    steps: [
      {
        regionId: 'auditory-cortex',
        title: '1. Análise do Sinal Acústico',
        detail: 'O giro de Heschl extrai o contorno espectro-temporal do som ouvido.',
        timingMs: '0–70 ms',
      },
      {
        regionId: 'wernicke',
        title: '2. Codificação Fonológica',
        detail: 'A sequência sonora é segmentada em sílabas e fonemas na junção temporo-parietal.',
        timingMs: '70–180 ms',
      },
      {
        regionId: 'arcuate-fasciculus',
        title: '3. Mapeamento Sensoriomotor',
        detail: 'O fascículo arqueado projecta a representação fonológica directamente para o córtex frontal.',
        timingMs: '180–260 ms',
      },
      {
        regionId: 'broca',
        title: '4. Conversão em Gestos Articulatórios',
        detail: 'A área de Broca e áreas pré-motoras preparam a sequência articulatória correspondente.',
        timingMs: '260–380 ms',
      },
      {
        regionId: 'motor-cortex',
        title: '5. Produção Vocal',
        detail: 'O córtex motor comanda os articuladores para reproduzir o estímulo sonoro.',
        timingMs: '380–520 ms',
      },
    ],
    connections: [
      ['auditory-cortex', 'wernicke'],
      ['wernicke', 'arcuate-fasciculus'],
      ['arcuate-fasciculus', 'broca'],
      ['broca', 'motor-cortex'],
    ],
  },
];
