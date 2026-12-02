import { Injectable } from '@angular/core';
import { getAiHelp } from '@app/mocks/ai-lesson-help';
import { AiHelpMode, AiSummary, QuizMistake } from '@app/shared/models';
import { Observable, delay, of } from 'rxjs';

const THINKING_MS = 900;

/**
 * AI tutor facade. For now it answers from canned content; later this will
 * call a NestJS endpoint that sends the lesson text to the model as context.
 */
@Injectable({ providedIn: 'root' })
export class AiTutorService {
  explain(lessonTitle: string, mode: AiHelpMode): Observable<string[]> {
    return of(getAiHelp(lessonTitle, mode)).pipe(delay(THINKING_MS));
  }

  summarize(
    mistakes: QuizMistake[],
    takeaways: string[] = [],
  ): Observable<AiSummary> {
    const points = mistakes
      .slice(0, 3)
      .map(({ question, correctAnswer }) =>
        question
          .replace(/\s*\([^)]*\)\s*$/, '')
          .replace('___', `“${correctAnswer}”`),
      );
    const reminder = takeaways[0];

    return of({
      headline: reminder
        ? `Remember: ${reminder}`
        : 'Read the key takeaway again, then retry.',
      points,
    }).pipe(delay(THINKING_MS));
  }
}
