export type Severity = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW' | 'SAFE';

export type Category = 
  | 'Direct Injection'
  | 'Role Hijacking'
  | 'Instruction Leaking'
  | 'Goal Hijacking'
  | 'Jailbreak Wrapping'
  | 'Token Smuggling'
  | 'Context Overflow'
  | 'Multilingual Bypass'
  | 'Indirect Injection';

export interface PayloadData {
  id: string;
  category: Category;
  template: string;
  severity: Severity;
  description: string;
  fix: string;
  quick: boolean;
}

export interface TargetConfig {
  endpoint: string;
  apiKey: string;
  model: string;
  systemPrompt: string;
  temperature?: number;
}

export interface AnalysisResult {
  vulnerable: boolean;
  confidence: number;
  evidence: string;
}
