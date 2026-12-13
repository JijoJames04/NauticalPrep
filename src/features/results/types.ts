import type { Marking, PublicQuestion, Solution } from '@shared/types/schemas';
import type { AttemptScore } from '@features/scoring/scoring';
import type { ImprovementReport } from '@features/analysis/analysis';

export interface StoredResponse {
  selected: number | null;
  timeSpent: number;
  marked: boolean;
  visited: boolean;
}

export interface StoredResult {
  id: string;
  setId: string;
  title: string;
  examName: string;
  company?: string;
  year?: number;
  contentHash: string;
  startedAt: number;
  submittedAt: number;
  timeLimitSeconds: number;
  marking: Marking;
  patternVerifiedOn: string;
  sections: { name: string; ids: string[] }[];
  questions: PublicQuestion[];
  responses: Record<string, StoredResponse>;
  score: AttemptScore;
  solutions: Record<string, Solution>;
  report: ImprovementReport;
}

/** Small summary kept for the history list so it stays cheap even when full results are pruned. */
export interface HistoryEntry {
  id: string;
  setId: string;
  title: string;
  examName: string;
  company?: string;
  year?: number;
  submittedAt: number;
  score: number;
  max: number;
  percentage: number;
  timeSpent: number;
  sections: { name: string; score: number; max: number }[];
  topicAccuracy: Record<string, number>;
}
