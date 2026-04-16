export type Readiness = 'ready' | 'ready_with_guardrails' | 'blocked_by_missing_decisions';

export interface Guardrails {
  specId: string;
  readiness: Readiness;
  lockedDecisions: string[];
  openQuestions: string[];
  forbiddenMoves: string[];
  requiredChecks: string[];
  notes?: string[];
}

export interface DecisionPreflight {
  summary: string;
  decisions: string[];
  ambiguities: string[];
  riskyAssumptions: string[];
  readiness: Readiness;
  guardrails: Guardrails;
}

export function placeholder(): string {
  return 'decisionlayer core placeholder';
}
