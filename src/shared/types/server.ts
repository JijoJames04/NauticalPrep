import type { Marking, Solution } from './schemas';

/** What the Worker needs to score a set and release solutions after submit. Never shipped to the browser. */
export interface ServerSet {
  contentHash: string;
  marking: Marking;
  sectionOrder: string[];
  questions: { id: string; section: string; topic: string; subtopic: string; difficulty: 'easy' | 'medium' | 'hard'; idealSeconds: number }[];
  key: Record<string, number>;
  solutions: Record<string, Solution>;
}
