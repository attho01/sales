export interface ScriptInputData {
  productInfo: string;
  targetPersona: string;
  top3Objections: string;
  callGoal: string;
  brandTone: string;
}

export interface ObjectionItem {
  pattern: string;
  koreanExpression: string;
  psychology: string;
  script: string;
}

export interface RubricItem {
  category: string;
  criterion: string;
  score: number;
  comment: string;
}

export interface ParsedPhases {
  overview?: string;
  phase0Gatekeeper?: string;
  phase1Hook?: string;
  phase2Discovery?: string;
  phase3Pitch?: string;
  phase4Objections?: ObjectionItem[];
  phase5Closing?: string;
  evaluationRubric?: RubricItem[];
}

export interface GeneratedScript {
  id: string;
  createdAt: string;
  productName: string;
  callGoal: string;
  targetPersona: string;
  expectedDuration: string;
  fullMarkdown: string;
  parsedPhases: ParsedPhases;
  changelog: string[];
  inputs: ScriptInputData;
}

export interface PresetTemplate {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  inputs: ScriptInputData;
}
