export interface ClinicalCondition {
  id: string;
  name: string;
  domain: 'Linguagem (Rede Cortical)' | 'Planeamento Motor da Fala' | 'Execução Neuromuscular' | 'Articulação e Fonologia' | 'Desenvolvimento Linguístico';
  primaryMechanism: string;
  characteristics: string[];
  possibleCauses: string[];
  anatomicalFocus: 'cortex' | 'planning' | 'neuromuscular' | 'articulators' | 'development';
  keyDistinction: string;
}

export const CLINICAL_CONDITIONS: ClinicalCondition[] = [
  {
    id: 'afasia',
    name: 'Afasia (Broca, Wernicke e Condução)',
    domain: 'Linguagem (Rede Cortical)',
    primaryMechanism: 'Lesão adquirida nas redes linguísticas corticais e subcorticais (geralmente hemisfério esquerdo).',
    characteristics: [
      'Afasia de Broca (não-fluente): fala esforçada, agramatismo e compreensão relativamente mais preservada.',
      'Afasia de Wernicke (fluente): discurso fluente com parafasias fonémicas ou semânticas e dificuldade significativa de compreensão.',
      'Afasia de Condução: compreensão e fluência preservadas, mas grande dificuldade na repetição por afectação da via dorsal (fascículo arqueado).',
    ],
    possibleCauses: [
      'Acidente vascular cerebral (AVC)',
      'Traumatismo cranioencefálico',
      'Tumores cerebrais ou processos neurodegenerativos (afasias progressivas primárias)',
    ],
    anatomicalFocus: 'cortex',
    keyDistinction:
      'A afasia afecta o sistema linguístico central (fonologia, léxico, sintaxe, compreensão), podendo comprometer igualmente a leitura e a escrita — não é uma fraqueza muscular da boca.',
  },
  {
    id: 'apraxia-fala',
    name: 'Apraxia da Fala',
    domain: 'Planeamento Motor da Fala',
    primaryMechanism: 'Perturbação na programação e sequenciação espaço-temporal dos comandos motores articulatórios.',
    characteristics: [
      'Erros articulatórios inconsistentes em repetições sucessivas da mesma palavra.',
      'Procura articulatória visível (tentativa de posicionar lábios e língua) antes de iniciar a sílaba.',
      'Maior dificuldade em palavras longas ou sequências consonânticas complexas; fala automática frequentemente mais preservada.',
    ],
    possibleCauses: [
      'Lesões na ínsula anterior esquerda, córtex pré-motor ou área de Broca (AVC, trauma)',
      'Apraxia da fala na infância (origem desenvolvimental neurológica)',
    ],
    anatomicalFocus: 'planning',
    keyDistinction:
      'Ao contrário da disartria, a força e o tónus dos músculos estão preservados; a falha situa-se na tradução do plano fonológico em sequência motora coordenada.',
  },
  {
    id: 'disartria',
    name: 'Disartria',
    domain: 'Execução Neuromuscular',
    primaryMechanism: 'Alteração do controlo neuromuscular (força, velocidade, amplitude ou tónus) dos órgãos da respiração, fonação e articulação.',
    characteristics: [
      'Fala arrastada, imprecisa, com alteração consistente da prosódia, do volume vocal ou da qualidade da voz (soprosa, áspera ou hipernasal).',
      'Pode comprometer simultaneamente a deglutição e a respiração para a fala.',
      'Padrão de erro previsível e consistente, ligado ao grupo muscular afectado.',
    ],
    possibleCauses: [
      'Doenças neuromusculares ou neurodegenerativas (doença de Parkinson, esclerose lateral amiotrófica)',
      'Lesões do cerebelo, gânglios da base, tronco cerebral ou nervos cranianos',
      'Paralisia cerebral ou AVC',
    ],
    anatomicalFocus: 'neuromuscular',
    keyDistinction:
      'A compreensão linguística, o léxico e a gramática mantêm-se intactos; o problema está na execução motora periférica ou subcortical.',
  },
  {
    id: 'pert-sons-fala',
    name: 'Perturbações dos Sons da Fala (Fonológicas vs. Articulatórias)',
    domain: 'Articulação e Fonologia',
    primaryMechanism: 'Dificuldade na organização mental das regras sonoras da língua (fonológica) ou na execução motora precisa de determinados fones (articulatória/fonética).',
    characteristics: [
      'Dificuldade articulatória (fonética): distorção consistente de um som específico (ex.: sigmatismo / ceceio no /s/ ou dificuldade persistente no /ɾ/).',
      'Desvio fonológico: substituições ou omissões sistemáticas baseadas em regras (ex.: ensurdecimento de consoantes sonoras ou redução de grupos consonânticos como «prato» → «pato»).',
    ],
    possibleCauses: [
      'Factores desenvolvimentais e maturação perceptivo-motora',
      'Alterações estruturais orofaciais (ex.: fissura palatina, frénulo lingual curto) ou otites recorrentes na infância',
    ],
    anatomicalFocus: 'articulators',
    keyDistinction:
      'Na dificuldade articulatória a criança pode saber distinguir mentalmente o som mas não conseguir produzi-lo fisicamente; na perturbação fonológica o problema é a organização contrastiva dos fonemas.',
  },
  {
    id: 'pdl',
    name: 'Perturbação do Desenvolvimento da Linguagem (PDL)',
    domain: 'Desenvolvimento Linguístico',
    primaryMechanism: 'Dificuldade persistente na aquisição e uso da linguagem que não se explica por perda auditiva, deficiência intelectual global ou lesão neurológica focal.',
    characteristics: [
      'Atraso no surgimento das primeiras combinações de palavras e vocabulário reduzido.',
      'Dificuldades persistentes na morfologia (concordância verbal/nominal), estrutura frásica e compreensão de enunciados complexos.',
      'Impacto significativo na aprendizagem escolar e na compreensão da leitura quando não apoiado precocemente.',
    ],
    possibleCauses: [
      'Interacção multifactorial de predisposição genética/neurobiológica e desenvolvimento cognitivo linguístico',
    ],
    anatomicalFocus: 'development',
    keyDistinction:
      'A criança deseja comunicar e pode ter articulação inteligível, mas apresenta fragilidade estrutural na morfossintaxe, léxico ou discurso.',
  },
];

export const SPEECH_LANGUAGE_VOICE_COMPARISON = [
  {
    dimension: 'Voz',
    anatomy: 'Laringe e pregas vocais + suporte respiratório pulmonar',
    function: 'Geração da onda sonora laríngea (altura/F0, intensidade, qualidade vocal)',
    exampleDifficulty: 'Disfonia ou afonia (rouquidão, fadiga vocal por nódulos ou inflamação laríngea)',
  },
  {
    dimension: 'Fala',
    anatomy: 'Articuladores (língua, lábios, palato, mandíbula) + controlo motor neuromotor',
    function: 'Modelação motora e acústica dos fonemas em sequências sonoras inteligíveis',
    exampleDifficulty: 'Disartria, apraxia da fala, perturbações articulatórias',
  },
  {
    dimension: 'Linguagem',
    anatomy: 'Redes corticais e subcorticais distribuídas (lobos frontal, temporal e parietal)',
    function: 'Sistema simbólico de representação mental (léxico, sintaxe, semântica, pragmática)',
    exampleDifficulty: 'Afasia, Perturbação do Desenvolvimento da Linguagem (PDL)',
  },
];
