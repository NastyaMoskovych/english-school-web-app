import { Injectable } from '@angular/core';
import { LessonContent } from '@firebase-api/models';
import { Observable, of } from 'rxjs';
import { MockStore } from './mock-store.service';

/** Local stand-in for LessonContentService. */
@Injectable()
export class MockLessonContentService {
  constructor(private store: MockStore) {}

  getContentByLessonId(lessonId: string): Observable<LessonContent> {
    return of(
      (this.store.content.find((c) => c.lessonId === lessonId) ?? {
        lessonId,
        contentHTML: '',
        videoURL: '',
      }) as LessonContent,
    );
  }

  async updateLessonContent(
    lessonId: string,
    content: LessonContent,
  ): Promise<void> {
    const next = { ...content, lessonId };
    const exists = this.store.content.some((c) => c.lessonId === lessonId);

    this.store.content = exists
      ? this.store.content.map((c) => (c.lessonId === lessonId ? next : c))
      : [...this.store.content, next];
  }

  async deleteLessonContent(id: string): Promise<void> {
    this.store.content = this.store.content.filter((c) => c.lessonId !== id);
  }
}
