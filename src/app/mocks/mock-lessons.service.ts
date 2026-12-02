import { Injectable } from '@angular/core';
import { ENGLISH_LEVELS } from '@firebase-api/constants';
import {
  EnglishLevel,
  Lesson,
  LessonExtended,
  UserLessons,
} from '@firebase-api/models';
import { Observable, delay, map, of, throwError } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { MockStore } from './mock-store.service';

const byCreated = (a: Lesson, b: Lesson): number =>
  +new Date(a.createdAt) - +new Date(b.createdAt);

/** Local stand-in for LessonsService. */
@Injectable()
export class MockLessonsService {
  constructor(
    private store: MockStore,
    private auth: AuthService,
  ) {}

  async addLesson(lesson: Partial<Lesson>): Promise<void> {
    this.store.lessons.push({
      imageURL: '',
      title: '',
      ...lesson,
      id: this.store.nextId('lesson'),
      createdAt: new Date(),
    } as Lesson);
  }

  async updateLessonImage(lesson: Lesson, base64: string): Promise<void> {
    await this.updateLesson({ ...lesson, imageURL: base64 });
  }

  async updateLesson(lesson: Lesson): Promise<void> {
    this.store.lessons = this.store.lessons.map((l) =>
      l.id === lesson.id ? { ...l, ...lesson } : l,
    );
  }

  async deleteLesson(id: string): Promise<void> {
    this.store.lessons = this.store.lessons.filter((l) => l.id !== id);
    this.store.content = this.store.content.filter((c) => c.lessonId !== id);
    this.store.quizzes = this.store.quizzes.filter((q) => q.referenceId !== id);
  }

  getLesssonsByLevel(level: string): Observable<Lesson[]> {
    return of(
      this.store.lessons.filter((l) => l.level === level).sort(byCreated),
    );
  }

  getLessonById(id: string): Observable<Lesson> {
    return of(this.store.lessons.find((l) => l.id === id) as Lesson);
  }

  getLessonsForUser(level?: EnglishLevel): Observable<UserLessons> {
    const uid = this.auth.currentUserUID;
    const userLevel = this.auth.user$.value?.level as EnglishLevel;

    if (
      level &&
      ENGLISH_LEVELS.indexOf(level) > ENGLISH_LEVELS.indexOf(userLevel)
    ) {
      return throwError(
        () => new Error('User level is lower than requested level'),
      );
    }

    const current = level || userLevel;

    return of({
      userLevel,
      level: current,
      lessons: this.store.lessons
        .filter((l) => l.level === current)
        .sort(byCreated)
        .map((l) => ({ ...l, completed: this.store.isCompleted(uid, l.id) })),
    }).pipe(delay(250));
  }

  getLessonExtended(lessonId: string): Observable<LessonExtended> {
    const lesson = this.store.lessons.find((l) => l.id === lessonId) as Lesson;
    const content = this.store.content.find((c) => c.lessonId === lessonId);

    return of({
      ...lesson,
      contentHTML: content?.contentHTML ?? '',
      videoURL: content?.videoURL ?? '',
      summary: content?.summary,
      takeaways: content?.takeaways,
      lessonId,
    }).pipe(
      delay(250),
      map((l) => l as LessonExtended),
    );
  }
}
