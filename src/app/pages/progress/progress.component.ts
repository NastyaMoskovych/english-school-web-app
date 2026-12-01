import { DatePipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  OnInit,
  inject,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { IconComponent, LoaderComponent } from '@app/shared/components';
import { EnglishLevel, Lesson } from '@firebase-api/models';
import { TranslateModule } from '@ngx-translate/core';
import { firstValueFrom } from 'rxjs';
import { AuthService, LessonsService, ProgressService } from '../../services';

interface LessonStat {
  lesson: Lesson;
  accuracy: number;
}

@Component({
  selector: 'app-progress',
  standalone: true,
  imports: [
    DatePipe,
    RouterLink,
    TranslateModule,
    IconComponent,
    LoaderComponent,
  ],
  templateUrl: './progress.component.html',
  styleUrl: './progress.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProgressComponent implements OnInit {
  private auth = inject(AuthService);
  private lessonsService = inject(LessonsService);
  private progress = inject(ProgressService);
  private cdr = inject(ChangeDetectorRef);

  readonly streak = this.progress.streak;
  readonly accuracy = this.progress.accuracy;
  readonly history = this.progress.records.slice(0, 8);

  loading = true;
  level: EnglishLevel | null = null;
  lessons: Lesson[] = [];
  stats: LessonStat[] = [];

  get done(): number {
    return this.lessons.filter((lesson) => lesson.completed).length;
  }

  get percent(): number {
    return this.lessons.length
      ? Math.round((this.done / this.lessons.length) * 100)
      : 0;
  }

  /** Lessons where practice accuracy is under 70% */
  get toImprove(): LessonStat[] {
    return this.stats.filter(({ accuracy }) => accuracy < 70);
  }

  title(lessonId: string): string {
    return this.lessons.find(({ id }) => id === lessonId)?.title ?? lessonId;
  }

  async ngOnInit(): Promise<void> {
    if (this.auth.user$.value?.level) {
      const data = await firstValueFrom(
        this.lessonsService.getLessonsForUser(),
      );

      this.level = data.level;
      this.lessons = data.lessons;
      this.stats = this.buildStats();
    }

    this.loading = false;
    this.cdr.markForCheck();
  }

  private buildStats(): LessonStat[] {
    const totals = new Map<string, { correct: number; total: number }>();

    for (const { lessonId, correct, total } of this.progress.records) {
      const entry = totals.get(lessonId) ?? { correct: 0, total: 0 };

      totals.set(lessonId, {
        correct: entry.correct + correct,
        total: entry.total + total,
      });
    }

    return this.lessons
      .filter(({ id }) => totals.has(id))
      .map((lesson) => {
        const { correct, total } = totals.get(lesson.id)!;

        return { lesson, accuracy: Math.round((correct / total) * 100) };
      });
  }
}
