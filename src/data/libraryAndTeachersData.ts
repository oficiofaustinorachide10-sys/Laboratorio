import { LibraryResource, ScientificVideoItem } from '../types/lab';

export const SCIENTIFIC_VIDEOS: ScientificVideoItem[] = [
  {
    id: 'vid-intro-linguagem',
    title: 'Da Mente à Palavra: Como Nasce a Linguagem Humana',
    category: 'Vídeo Introdutório · Visão Geral',
    durationSec: 72,
    description:
      'Síntese audiovisual interactiva que percorre o trajecto completo da linguagem: da intenção comunicativa nas redes cerebrais ao fluxo pulmonar, vibração laríngea e articulação acústica.',
    learningObjective:
      'Compreender que a linguagem resulta da integração entre cognição neural, fonação e acústica física.',
    theme: 'intro',
    chapters: [
      {
        timeSec: 0,
        title: '1. Intenção e Rede Neural',
        caption: 'Antes de pronunciarmos uma única sílaba, redes distribuídas nos lobos frontal, temporal e parietal seleccionam conceitos, estrutura sintáctica e forma fonológica.',
        visualState: 'brain',
      },
      {
        timeSec: 18,
        title: '2. Energia Aerodinâmica Pulmonar',
        caption: 'O diafragma e os músculos intercostais regulam a saída de ar pelos brônquios e traqueia, criando pressão subglótica constante.',
        visualState: 'airflow',
      },
      {
        timeSec: 36,
        title: '3. Fonte Glótica e Pregas Vocais',
        caption: 'Na laringe, as pregas vocais aduzidas vibram por efeito Bernoulli (sons sonoros) ou permanecem afastadas (sons surdos).',
        visualState: 'glottis',
      },
      {
        timeSec: 54,
        title: '4. Filtro Articulatório e Onda Acústica',
        caption: 'A língua, os lábios e o véu palatino moldam o trato vocal em ressonadores que produzem formantes distintos — vogais e consoantes percebidas pelo ouvido humano.',
        visualState: 'waveform',
      },
    ],
  },
  {
    id: 'vid-dupla-via',
    title: 'Redes Cerebrais da Linguagem: O Modelo de Dupla Via',
    category: 'Neurolinguística · Módulo I',
    durationSec: 60,
    description:
      'Demonstração animada das vias dorsal (auditivo-motora via fascículo arqueado) e ventral (compreensão semântica temporal), explicando por que o cérebro não funciona em centros isolados.',
    learningObjective:
      'Distinguir o papel da via dorsal na articulação/repetição e da via ventral na compreensão do significado.',
    theme: 'brain',
    chapters: [
      {
        timeSec: 0,
        title: '1. Descodificação no Córtex Auditivo',
        caption: 'O giro de Heschl decompõe as frequências acústicas e envia o sinal para o giro temporal superior.',
        visualState: 'brain',
      },
      {
        timeSec: 20,
        title: '2. Via Ventral: Acesso ao Significado',
        caption: 'Projecções temporais médias e inferiores conectam padrões fonológicos ao léxico e à rede conceptual.',
        visualState: 'ventral',
      },
      {
        timeSec: 40,
        title: '3. Via Dorsal: Do Som ao Movimento',
        caption: 'O fascículo arqueado liga o córtex temporoparietal à área de Broca e ao córtex motor para programar a fala.',
        visualState: 'dorsal',
      },
    ],
  },
  {
    id: 'vid-acustica-vogais',
    title: 'Fonte e Filtro: Como a Língua Desenha as Vogais',
    category: 'Fonética Acústica · Módulos II e IV',
    durationSec: 56,
    description:
      'Visualização do modelo Fonte-Filtro (Fant, 1960): como a mesma frequência fundamental da laringe se transforma em [i], [a] ou [u] consoante o movimento da língua e dos lábios.',
    learningObjective:
      'Relacionar a altura da língua com o formante F1 e a anterioridade/posterioridade com o formante F2.',
    theme: 'vocal',
    chapters: [
      {
        timeSec: 0,
        title: '1. O Som Bruto da Laringe (F0)',
        caption: 'As pregas vocais produzem um som complexo rico em harmónicos antes de passar pela boca.',
        visualState: 'glottis',
      },
      {
        timeSec: 18,
        title: '2. [i] — Língua Alta e Anterior',
        caption: 'Cavidade oral anterior estreita e faringe ampla geram F1 baixo (~280 Hz) e F2 muito alto (~2250 Hz).',
        visualState: 'vowel-i',
      },
      {
        timeSec: 36,
        title: '3. [a] e [u] — Extremos do Triângulo',
        caption: 'Em [a] a língua baixa eleva F1; em [u] o recuo lingual e o arredondamento labial descem F1 e F2.',
        visualState: 'waveform',
      },
    ],
  },
  {
    id: 'vid-evolucao-animal',
    title: 'Evolução da Vocalização: Aves, Golfinhos, Primatas e Humanos',
    category: 'Linguística Comparada · Módulo V',
    durationSec: 64,
    description:
      'Comparação científica entre a siringe das aves canoras, os lábios fónicos dos golfinhos, o trato vocal dos primatas não humanos e a sintaxe recursiva humana.',
    learningObjective:
      'Explicar sem reducionismos o que aproxima e o que distingue a comunicação animal da linguagem humana.',
    theme: 'comparative',
    chapters: [
      {
        timeSec: 0,
        title: '1. Riqueza Comunicativa Animal',
        caption: 'Primatas, cetáceos e aves possuem cognição social avançada e sinais acústicos específicos para predadores, identidade e território.',
        visualState: 'comparative',
      },
      {
        timeSec: 22,
        title: '2. Aprendizagem Vocal Convergente',
        caption: 'Aves canoras e golfinhos evoluíram aprendizagem vocal por imitação de forma independente dos humanos.',
        visualState: 'waveform',
      },
      {
        timeSec: 44,
        title: '3. O Salto Humano: Sintaxe e Controlo Cortical',
        caption: 'A combinação aberta de unidades (dupla articulação e recursividade) e a via cortico-laríngea directa singularizam a linguagem humana.',
        visualState: 'brain',
      },
    ],
  },
];

export const LIBRARY_RESOURCES: LibraryResource[] = [
  {
    id: 'lib-vid-intro',
    title: 'Da Mente à Palavra: Como Nasce a Linguagem Humana',
    category: 'Vídeos Educativos',
    summary: 'Documentário interactivo de síntese sobre redes cerebrais, fluxo respiratório, fonação e acústica da fala.',
    sourceNote: 'Produção Laboratório Linguístico · Leitor interactivo integrado',
    videoId: 'vid-intro-linguagem',
  },
  {
    id: 'lib-vid-brain',
    title: 'Redes Cerebrais da Linguagem: O Modelo de Dupla Via',
    category: 'Vídeos Educativos',
    summary: 'Animação guiada do modelo neurocognitivo de Hickok & Poeppel (via dorsal e via ventral).',
    sourceNote: 'Produção Laboratório Linguístico · Baseado em Hickok & Poeppel (2007)',
    videoId: 'vid-dupla-via',
  },
  {
    id: 'lib-vid-vowels',
    title: 'Fonte e Filtro: Como a Língua Desenha as Vogais',
    category: 'Animações Anatómicas',
    summary: 'Relação entre cavidades de ressonância supraglóticas e frequências formânticas F1 e F2.',
    sourceNote: 'Produção Laboratório Linguístico · Teoria Acústica de Gunnar Fant',
    videoId: 'vid-acustica-vogais',
  },
  {
    id: 'lib-vid-animal',
    title: 'Evolução da Vocalização: Aves, Golfinhos, Primatas e Humanos',
    category: 'Vídeos Educativos',
    summary: 'Análise comparada da aprendizagem vocal, anatomia laríngea/siríngea e produtividade linguística.',
    sourceNote: 'Produção Laboratório Linguístico · Referência Fitch (2010)',
    videoId: 'vid-evolucao-animal',
  },
  {
    id: 'lib-atlas-brain',
    title: 'Atlas Interactivo do Córtex e Tractos da Linguagem (2D + 3D)',
    category: 'Atlas do Cérebro e Aparelho Fonador',
    summary: 'Exploração anatómica das 7 regiões-chave e percurso dinâmico da percepção à produção da fala.',
    sourceNote: 'Módulo I · Secção interactiva completa',
    targetSection: 'brain',
  },
  {
    id: 'lib-atlas-vocal',
    title: 'Modelo Sagital do Aparelho Fonador (17 Estruturas Anatómicas)',
    category: 'Atlas do Cérebro e Aparelho Fonador',
    summary: 'Pulmões, diafragma, laringe, pregas vocais, língua, palatos e cavidade nasal com simulador articulatório.',
    sourceNote: 'Módulo II · Secção interactiva completa',
    targetSection: 'vocal-tract',
  },
  {
    id: 'lib-quadro-afi',
    title: 'Quadro do Alfabeto Fonético Internacional (AFI) para Português',
    category: 'Quadros Fonéticos',
    summary: 'Consoantes pulmónicas, não pulmónicas, vogais orais/nasais e ditongos com exemplos em PE e PB.',
    sourceNote: 'Módulo III · Baseado no Handbook da International Phonetic Association (1999)',
    targetSection: 'ipa',
  },
  {
    id: 'lib-pdf-fonetica',
    title: 'Guia de Laboratório: Fundamentos de Fonética Articulatória e Acústica (PDF / Imprimível)',
    category: 'Documentos e Guias PDF',
    summary: 'Dossier científico pronto a imprimir com distinções conceptuais, classificação de consoantes e cálculo de formantes vocálicos.',
    sourceNote: 'Documento didáctico estruturado · Exportável para PDF via impressão',
    printableContent: {
      subtitle: 'Dossier Técnico 01 · Fonética Articulatória, Acústica e Transcrição AFI',
      sections: [
        {
          heading: '1. Os Três Subsistemas da Produção da Fala',
          body: 'A produção dos sons da fala envolve três processos fisiológicos coordenados: (a) Iniciação (pulmões e diafragma gerando corrente pulmonar egressiva); (b) Fonação (vibração das pregas vocais na laringe por efeito Bernoulli para distinguir sons sonoros de surdos); e (c) Articulação (modificação do trato supraglótico pela língua, lábios, véu palatino, alvéolos e palato).',
        },
        {
          heading: '2. Parâmetros de Classificação das Consoantes Pulmónicas',
          body: 'Cada consoante pulmónica descreve-se por três eixos: (1) Modo de articulação (oclusiva, nasal, vibrante, tepe, fricativa, aproximante lateral); (2) Ponto de articulação (bilabial, labiodental, dental/alveolar, pós-alveolar, palatal, velar, uvular, glotal); e (3) Sonoridade (presença ou ausência de vibração glótica).',
        },
        {
          heading: '3. O Triângulo Vocálico do Português',
          body: 'O sistema vocálico tónico oral do português organiza-se em 7 fonemas distribuídos por altura (fechada, semifechada, semiaberta, aberta) e anterioridade/posterioridade: /i, e, ɛ, a, ɔ, o, u/, acrescidos em Português Europeu das vogais átonas/reduzidas [ɨ, ɐ] e das cinco vogais nasais /ĩ, ẽ, ɐ̃, õ, ũ/.',
        },
      ],
      references: [
        'International Phonetic Association (1999). Handbook of the IPA. Cambridge University Press.',
        'Ladefoged, P., & Johnson, K. (2014). A Course in Phonetics (7th ed.). Cengage Learning.',
        'Mateus, M. H. M. et al. (2003). Gramática da Língua Portuguesa (5.ª ed.). Caminho.',
      ],
    },
  },
  {
    id: 'lib-pdf-neuro',
    title: 'Dossier Científico: Neurolinguística e Redes Cerebrais (PDF / Imprimível)',
    category: 'Documentos e Guias PDF',
    summary: 'Síntese universitária sobre o modelo de dupla via, fascículo arqueado e diferenciação entre afasia, disartria e apraxia.',
    sourceNote: 'Documento didáctico estruturado · Exportável para PDF via impressão',
    printableContent: {
      subtitle: 'Dossier Técnico 02 · Organização Cortical da Linguagem e Patologias da Comunicação',
      sections: [
        {
          heading: '1. Da Visão Localizacionista Clássica às Redes Distribuídas',
          body: 'Embora as áreas de Broca (BA 44/45) e de Wernicke (BA 22) sejam marcos históricos fundamentais, a neurociência actual demonstra que a linguagem emerge de redes distribuídas interligadas por tractos de substância branca (como o fascículo arqueado, o fascículo longitudinal superior e o fascículo uncinado).',
        },
        {
          heading: '2. Modelo de Dupla Via (Hickok & Poeppel, 2007)',
          body: 'A Via Ventral (bilateral, lobos temporais superior e médio) mapeia o sinal sonoro para representações conceptuais e semânticas (compreensão). A Via Dorsal (fortemente lateralizada à esquerda, ligando o córtex temporoparietal ao córtex frontal via fascículo arqueado) converte informação auditiva em programas articulatórios.',
        },
        {
          heading: '3. Distinção Clínica Educativa: Linguagem vs. Fala vs. Voz',
          body: 'Afasias comprometem o sistema simbólico da linguagem (léxico, gramática, compreensão). A apraxia da fala afecta a programação motora sequencial sem fraqueza muscular. A disartria resulta de alterações neuromusculares na execução (força, tónus, coordenação). Disfonias afectam a fonte sonora laríngea.',
        },
      ],
      references: [
        'Hickok, G., & Poeppel, D. (2007). The cortical organization of speech processing. Nature Reviews Neuroscience, 8(5), 393–402.',
        'Levelt, W. J. M. (1999). Models of word production. Trends in Cognitive Sciences, 3(6), 223–232.',
      ],
    },
  },
  {
    id: 'lib-alfabetizacao',
    title: 'Caderno de Consciência Fonológica e Correspondência Fonema–Grafema',
    category: 'Materiais de Alfabetização',
    summary: 'Sequência didáctica de actividades sobre rimas, segmentação silábica, pares mínimos e associação som-letra.',
    sourceNote: 'Baseado em Sim-Sim (1998) · Integrado ao Módulo VI',
    targetSection: 'literacy',
  },
];

export interface TeacherPlan {
  id: string;
  title: string;
  level: '1.º Ciclo / Alfabetização' | 'Ensino Secundário' | 'Ensino Superior / Formação Docente';
  duration: string;
  objectives: string[];
  linkedModuleLabel: string;
  linkedSection: 'brain' | 'vocal-tract' | 'ipa' | 'vowel-triangle' | 'comparative' | 'literacy' | 'disorders' | 'experiments';
  classroomScript: string;
  evaluationPrompt: string;
}

export const TEACHER_PLANS: TeacherPlan[] = [
  {
    id: 'tp-alfabetizacao',
    title: 'Roteiro 01: Consciência Fonémica e o Princípio Alfabético',
    level: '1.º Ciclo / Alfabetização',
    duration: '45 min',
    objectives: [
      'Distinguir pares mínimos por sonoridade (/p/ vs /b/, /f/ vs /v/) através da percepção vibratória laríngea.',
      'Associar fonemas consonânticos e vocálicos aos respectivos grafemas.',
      'Construir sílabas simples CV e reconhecer rimas em palavras familiares.',
    ],
    linkedModuleLabel: 'Módulo VI — Aquisição e Alfabetização',
    linkedSection: 'literacy',
    classroomScript:
      '1. Peça aos alunos que coloquem dois dedos suavemente sobre a laringe e pronunciem «ssss» seguido de «zzzz» para sentirem a vibração das pregas vocais (Módulo II).\n2. Projecte a actividade «Ouvir e Associar Fonema → Grafema» do Módulo VI.\n3. Termine com o construtor de sílabas formando pares mínimos como PATO/BATO e FACA/VACA.',
    evaluationPrompt: 'Verificar se o aluno identifica o som inicial isolado antes de nomear a letra.',
  },
  {
    id: 'tp-fonetica-secundario',
    title: 'Roteiro 02: Do Aparelho Fonador ao Alfabeto Fonético Internacional',
    level: 'Ensino Secundário',
    duration: '60 min',
    objectives: [
      'Identificar os 17 órgãos do aparelho fonador e distinguir iniciador, fonte laríngea e articuladores.',
      'Compreender a diferença entre grafia ortográfica e transcrição fonética em Português Europeu e Brasileiro.',
      'Manipular o Triângulo Vocálico para observar a oposição entre vogais abertas/fechadas e orais/nasais.',
    ],
    linkedModuleLabel: 'Módulo III — Quadro AFI Interactivo',
    linkedSection: 'ipa',
    classroomScript:
      '1. No Módulo II, compare a articulação de [s] vs. [z] e [b] vs. [m] (abaixamento do véu palatino).\n2. No Módulo IV, reproduza os formantes de [i], [a], [u] e discuta a redução vocálica em PE ([ˈka.zɐ], [ˈsɛ.tɨ]).\n3. Proponha aos alunos a Experiência 6 (Transcrição Fonética) no Laboratório Experimental.',
    evaluationPrompt: 'Solicitar a transcrição AFI de 5 palavras com consoantes palatais [ʃ, ʒ, ɲ, ʎ] e vogais nasais.',
  },
  {
    id: 'tp-neurolinguistica-superior',
    title: 'Roteiro 03: Redes Cerebrais da Linguagem, Psicolinguística e Perturbações',
    level: 'Ensino Superior / Formação Docente',
    duration: '90 min',
    objectives: [
      'Analisar o modelo de dupla via (Hickok & Poeppel, 2007) superando o localizacionismo clássico.',
      'Diferenciar clinicamente afasia, apraxia da fala e disartria segundo o nível de processamento afectado.',
      'Recolher dados empíricos reais em sala de aula utilizando a tarefa de Decisão Lexical (Experiência 2).',
    ],
    linkedModuleLabel: 'Módulo I — Cérebro e Linguagem (2D/3D)',
    linkedSection: 'brain',
    classroomScript:
      '1. Explore o modelo 3D da rede perissilviana no Módulo I e execute a animação passo-a-passo de compreensão para produção.\n2. Analise as secções comparativas do Módulo VII (Afasia de Broca vs. Wernicke vs. Condução).\n3. Peça a cada estudante que complete 10 ensaios na Experiência 2 (Decisão Lexical) e discuta a variância nos tempos de reacção (ms).',
    evaluationPrompt: 'Relatório breve interpretando os gráficos de latência e precisão obtidos no Laboratório Experimental.',
  },
];
