import { LessonExtended } from '@firebase-api/models';

/**
 * Optional extra fields shown on the lesson page. They are supplied by the
 * mock data for now; lessons from the real API simply do not have them.
 */
export interface LessonExtras {
  summary?: string;
  takeaways?: string[];
}

export type LessonContentView = LessonExtras &
  Pick<LessonExtended, 'lessonId' | 'contentHTML' | 'videoURL'>;

export type LessonView = LessonExtended & LessonExtras;
