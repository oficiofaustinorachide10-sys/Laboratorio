export type LabSectionId =
  | 'home'
  | 'brain'
  | 'vocal-tract'
  | 'ipa'
  | 'vowel-triangle'
  | 'comparative'
  | 'literacy'
  | 'disorders'
  | 'experiments'
  | 'library'
  | 'teachers';

export interface BrainRegion {
  id: string;
  name: string;
  brodmann?: string;
  anatomicalLocation: string;
  languageFunctions: string[];
  scientificExplanation: string;
  networkRole: string;
  coordinates2D: { x: number; y: number };
  coordinates3D: [number, number, number];
  colorHex: string;
  pathwayStepLabel: string;
}

export interface NeuralPathway {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  steps: {
    regionId: string;
    title: string;
    detail: string;
    timingMs: string;
  }[];
  connections: [string, string][];
}

export interface VocalOrgan {
  id: string;
  name: string;
  system: 'respiratorio' | 'fonatorio' | 'articulador';
  systemLabel: string;
  location: string;
  anatomicalFunction: string;
  speechRole: string;
  svgPoint: { x: number; y: number };
  soundsProduced: string[];
}

export interface ArticulationPreset {
  id: string;
  ipa: string;
  label: string;
  description: string;
  voicing: 'sonoro' | 'surdo';
  airflow: 'oral' | 'nasal';
  velumLowered: boolean;
  vocalFoldsVibrating: boolean;
  tongueTip: { x: number; y: number };
  tongueDorsum: { x: number; y: number };
  lipAperture: number; // 0 = closed, 1 = wide
  lipRounding: number; // 0 = spread, 1 = rounded
  synthType: 'vowel' | 'fricative' | 'plosive' | 'nasal';
  f1?: number;
  f2?: number;
  f3?: number;
  fricationHz?: number;
}

export interface IpaSymbolItem {
  id: string;
  symbol: string;
  category: 'pulmonic' | 'non-pulmonic' | 'vowel' | 'diphthong';
  manner: string;
  place: string;
  voicing: 'surdo' | 'sonoro' | 'não aplicável';
  nasality: 'oral' | 'nasal';
  classification: string;
  articulatoryDescription: string;
  portugueseExample: string;
  variety: string;
  transcription: string;
  inPortuguese: boolean;
  synthConfig: {
    mode: 'vowel' | 'fricative' | 'plosive' | 'nasal' | 'lateral' | 'rhotic' | 'non-pulmonic' | 'diphthong';
    f1?: number;
    f2?: number;
    f3?: number;
    f1End?: number;
    f2End?: number;
    voiced: boolean;
    nasal?: boolean;
    noiseFreq?: number;
    noiseQ?: number;
  };
}

export interface VowelNode {
  id: string;
  symbol: string;
  name: string;
  backness: 'anterior' | 'central' | 'posterior';
  height: 'fechada' | 'semifechada' | 'média' | 'semiaberta' | 'aberta';
  rounding: 'não-arredondada' | 'arredondada';
  nasality: 'oral' | 'nasal';
  inPortuguese: boolean;
  portugueseExample: string;
  transcription: string;
  variety: string;
  f1: number;
  f2: number;
  f3: number;
  trianglePos: { x: number; y: number }; // 0..100
  quadPos: { x: number; y: number }; // 0..100
  tongueHeightRatio: number; // 0 (low) .. 1 (high)
  tongueFrontRatio: number; // 0 (back) .. 1 (front)
  lipRoundingRatio: number; // 0 (spread) .. 1 (rounded)
}

export interface VideoChapter {
  timeSec: number;
  title: string;
  caption: string;
  visualState: string;
}

export interface ScientificVideoItem {
  id: string;
  title: string;
  category: string;
  durationSec: number;
  description: string;
  learningObjective: string;
  theme: 'intro' | 'brain' | 'vocal' | 'comparative' | 'literacy';
  chapters: VideoChapter[];
}

export interface LibraryResource {
  id: string;
  title: string;
  category:
    | 'Vídeos Educativos'
    | 'Animações Anatómicas'
    | 'Atlas do Cérebro e Aparelho Fonador'
    | 'Quadros Fonéticos'
    | 'Documentos e Guias PDF'
    | 'Materiais de Alfabetização'
    | 'Referências Bibliográficas';
  summary: string;
  sourceNote: string;
  targetSection?: LabSectionId;
  videoId?: string;
  printableContent?: {
    subtitle: string;
    sections: { heading: string; body: string }[];
    references: string[];
  };
}

export interface SearchableItem {
  id: string;
  title: string;
  category: string;
  description: string;
  section: LabSectionId;
  targetItemId?: string;
}
