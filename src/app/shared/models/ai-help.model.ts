export type AiHelpMode = 'simpler' | 'ukrainian' | 'example';

export interface QuizMistake {
  question: string;
  yourAnswer: string;
  correctAnswer: string;
}

export interface AiSummary {
  headline: string;
  points: string[];
}

/** Quiz result enriched with the mistakes (supplied by the mock backend). */
export interface QuizMistakesExtra {
  mistakes?: QuizMistake[];
}
