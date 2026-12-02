import { Injectable } from '@angular/core';
import {
  EnglishLevel,
  Lesson,
  QuizExtended,
  QuizStatuses,
} from '@firebase-api/models';
import { LessonContentView } from '@shared/models';
import { seedLessonContent, seedLessons, seedQuizzes } from './mock-data';

const PROGRESS_KEY = 'fluentup-mock-progress';
const GUESTS_KEY = 'fluentup-mock-guests';

const read = <T>(key: string, fallback: T): T => {
  try {
    return JSON.parse(localStorage.getItem(key) || 'null') ?? fallback;
  } catch {
    return fallback;
  }
};

const write = (key: string, value: unknown): void => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // storage can be unavailable: progress just will not persist
  }
};

/**
 * In-memory "database" for the mock data layer.
 * Content comes from mock-data.ts; edits made in the admin panel live only
 * until reload. Lesson progress and guest levels survive reloads (localStorage).
 */
@Injectable({ providedIn: 'root' })
export class MockStore {
  lessons: Lesson[] = seedLessons();
  content: LessonContentView[] = seedLessonContent();
  quizzes: QuizExtended[] = seedQuizzes();

  private progress: Record<string, QuizStatuses> = read(PROGRESS_KEY, {});
  private guests: Record<string, EnglishLevel> = read(GUESTS_KEY, {});

  nextId(prefix: string): string {
    return `${prefix}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`;
  }

  isCompleted(uid: string, lessonId: string): boolean {
    return this.progress[`${uid}:${lessonId}`] === QuizStatuses.COMPLETED;
  }

  setProgress(uid: string, lessonId: string, status: QuizStatuses): void {
    this.progress[`${uid}:${lessonId}`] = status;
    write(PROGRESS_KEY, this.progress);
  }

  saveGuestLevel(level: EnglishLevel): string {
    const sessionId = this.nextId('guest');
    this.guests[sessionId] = level;
    write(GUESTS_KEY, this.guests);

    return sessionId;
  }

  getGuestLevel(sessionId?: string | null): EnglishLevel | undefined {
    return sessionId ? this.guests[sessionId] : undefined;
  }
}
