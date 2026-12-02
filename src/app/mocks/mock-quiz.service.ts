import { Injectable } from '@angular/core';
import { ENGLISH_LEVELS } from '@firebase-api/constants';
import {
  Quiz,
  QuizExtended,
  QuizPayload,
  QuizResult,
  QuizStatuses,
} from '@firebase-api/models';
import { Observable, delay, of } from 'rxjs';
import {
  calculateUserLevel,
  checkLessonQuiz,
} from '../../../@firebase-api/src/quiz/utils/quiz.utils';
import { EXAM_REFERENCE_ID } from '@firebase-api/models';
import { PracticeItem, QuizMistakesExtra } from '@app/shared/models';
import { AuthService } from '../services/auth.service';
import { MockAuthService } from './mock-auth.service';
import { MockStore } from './mock-store.service';

const shuffle = <T>(items: T[]): T[] =>
  [...items].sort(() => Math.random() - 0.5);

const LATENCY = 350;

/** Local stand-in for QuizService: same public API, no Firestore or API. */
@Injectable()
export class MockQuizService {
  constructor(
    private store: MockStore,
    private auth: AuthService,
  ) {}

  private get mockAuth(): MockAuthService {
    return this.auth as unknown as MockAuthService;
  }

  async addQuiz(quiz: QuizExtended): Promise<void> {
    this.store.quizzes.push({
      ...quiz,
      id: this.store.nextId('quiz'),
      createdAt: new Date(),
    });
  }

  async editQuiz(quiz: QuizExtended): Promise<void> {
    this.store.quizzes = this.store.quizzes.map((q) =>
      q.id === quiz.id ? { ...q, ...quiz } : q,
    );
  }

  async deleteQuiz(id: string): Promise<void> {
    this.store.quizzes = this.store.quizzes.filter((q) => q.id !== id);
  }

  async deleteQuizByReferenceId(referenceId: string): Promise<void> {
    this.store.quizzes = this.store.quizzes.filter(
      (q) => q.referenceId !== referenceId,
    );
  }

  getQuizListByReferenceId(referenceId: string): Observable<QuizExtended[]> {
    return of(
      this.store.quizzes
        .filter((q) => q.referenceId === referenceId)
        .sort(
          (a, b) =>
            ENGLISH_LEVELS.indexOf(a.level) - ENGLISH_LEVELS.indexOf(b.level) ||
            +new Date(a.createdAt) - +new Date(b.createdAt),
        ),
    );
  }

  /** Practice cards: same questions as the test, with the correct answer. */
  getPracticeItems(referenceId: string): Observable<PracticeItem[]> {
    return of(
      this.store.quizzes
        .filter((q) => q.referenceId === referenceId)
        .map(({ id, question, answers, correctAnswer }) => ({
          id,
          question,
          answers: shuffle(answers),
          correctAnswer,
        })),
    );
  }

  /** Questions for a quiz, shuffled, without the correct answer */
  getQuizByReferenceId(referenceId: string): Observable<Quiz[]> {
    const quiz = this.store.quizzes
      .filter((q) => q.referenceId === referenceId)
      .map(({ id, question, answers }) => ({
        id,
        question,
        answers: shuffle(answers),
      }));

    return of(shuffle(quiz)).pipe(delay(LATENCY));
  }

  checkUserLevel(payload: QuizPayload): Observable<QuizResult> {
    const quizzes = this.store.quizzes.filter(
      (q) => q.referenceId === EXAM_REFERENCE_ID,
    );
    const result = calculateUserLevel(quizzes, payload.answers);

    if (result.status === QuizStatuses.COMPLETED) {
      if (payload.uid) {
        this.mockAuth.setLevelIfEmpty(result.level);
      } else {
        result.sessionId = this.store.saveGuestLevel(result.level);
      }
    }

    return of(result).pipe(delay(LATENCY));
  }

  submitQuizForLesson(
    lessonId: string,
    payload: QuizPayload,
  ): Observable<QuizResult> {
    const quizzes = this.store.quizzes.filter(
      (q) => q.referenceId === lessonId,
    );
    const result: QuizResult & QuizMistakesExtra = checkLessonQuiz(
      quizzes,
      payload.answers,
    );
    result.mistakes = quizzes
      .map((q) => ({
        question: q.question,
        yourAnswer: payload.answers.find((a) => a.id === q.id)?.answer ?? '',
        correctAnswer: q.correctAnswer,
      }))
      .filter((m) => m.yourAnswer !== m.correctAnswer);
    const uid = payload.uid || this.auth.currentUserUID;

    this.store.setProgress(uid, lessonId, result.status);

    if (result.status === QuizStatuses.COMPLETED) {
      const sameLevel = this.store.lessons.filter(
        (lesson) => lesson.level === result.level,
      );
      const allDone = sameLevel.every((lesson) =>
        this.store.isCompleted(uid, lesson.id),
      );

      if (allDone) {
        const next = this.mockAuth.increaseLevel(result.level);

        if (next) {
          result.nextLevel = next;
        }
      }
    }

    return of(result).pipe(delay(LATENCY));
  }
}
