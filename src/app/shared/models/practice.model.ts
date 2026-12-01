/** One card for the practice modes (flashcards, quick quiz). */
export interface PracticeItem {
  id: string;
  question: string;
  answers: string[];
  /** Correct answer, known on the client only for practice (the graded test keeps it on the server). */
  correctAnswer: string;
}

export type PracticeMode = 'flashcards' | 'quiz';

/** Result of one practice round */
export interface PracticeSummary {
  correct: number;
  total: number;
  /** Items answered wrongly or marked "need more practice" */
  mistakes: PracticeItem[];
}
