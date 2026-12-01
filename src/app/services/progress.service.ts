import { Injectable, inject } from '@angular/core';
import { AuthService } from './auth.service';

export interface PracticeRecord {
  lessonId: string;
  mode: 'flashcards' | 'quiz';
  correct: number;
  total: number;
  /** ISO timestamp */
  at: string;
}

interface Stored {
  records: PracticeRecord[];
  lastLessonId?: string;
}

const KEY = 'fluentup-progress';

const dayKey = (d: Date): string => d.toISOString().slice(0, 10);

/**
 * Practice history kept on this device (per user). Streak and accuracy are
 * calculated from it, nothing is made up. TODO: move to the API so progress
 * follows the user across devices.
 */
@Injectable({ providedIn: 'root' })
export class ProgressService {
  private auth = inject(AuthService);

  private get all(): Record<string, Stored> {
    try {
      return JSON.parse(localStorage.getItem(KEY) || '{}');
    } catch {
      return {};
    }
  }

  private get mine(): Stored {
    return this.all[this.auth.currentUserUID] ?? { records: [] };
  }

  private save(data: Stored): void {
    try {
      localStorage.setItem(
        KEY,
        JSON.stringify({ ...this.all, [this.auth.currentUserUID]: data }),
      );
    } catch {
      // storage unavailable: progress will not persist
    }
  }

  get records(): PracticeRecord[] {
    return this.mine.records;
  }

  get lastLessonId(): string | undefined {
    return this.mine.lastLessonId;
  }

  openLesson(lessonId: string): void {
    this.save({ ...this.mine, lastLessonId: lessonId });
  }

  record(entry: Omit<PracticeRecord, 'at'>): void {
    const data = this.mine;

    this.save({
      ...data,
      lastLessonId: entry.lessonId,
      records: [
        { ...entry, at: new Date().toISOString() },
        ...data.records,
      ].slice(0, 200),
    });
  }

  /** Percent of correct answers in practice, or null with no practice yet */
  get accuracy(): number | null {
    const { records } = this.mine;
    const total = records.reduce((sum, r) => sum + r.total, 0);

    if (!total) {
      return null;
    }

    return Math.round(
      (records.reduce((sum, r) => sum + r.correct, 0) / total) * 100,
    );
  }

  /** Consecutive days with practice, ending today (or yesterday) */
  get streak(): number {
    const days = new Set(this.mine.records.map((r) => r.at.slice(0, 10)));
    const cursor = new Date();

    if (!days.has(dayKey(cursor))) {
      cursor.setDate(cursor.getDate() - 1);
    }

    let streak = 0;

    while (days.has(dayKey(cursor))) {
      streak++;
      cursor.setDate(cursor.getDate() - 1);
    }

    return streak;
  }
}
