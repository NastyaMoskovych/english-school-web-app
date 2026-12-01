import { AsyncPipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  Input,
  OnChanges,
  inject,
} from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { IconComponent, LoaderComponent } from '@app/shared/components';
import {
  PracticeItem,
  PracticeMode,
  PracticeSummary,
} from '@app/shared/models';
import { Lesson } from '@firebase-api/models';
import { TranslateModule } from '@ngx-translate/core';
import { firstValueFrom } from 'rxjs';
import { LessonsService, ProgressService, QuizService } from '../../services';
import { FlashcardsComponent } from './flashcards/flashcards.component';
import { QuizPracticeComponent } from './quiz-practice/quiz-practice.component';
import { PracticeResultsComponent } from './results/practice-results.component';

interface Activity {
  id: string;
  icon: string;
  mode?: PracticeMode;
}

@Component({
  selector: 'app-practice',
  standalone: true,
  imports: [
    AsyncPipe,
    RouterLink,
    TranslateModule,
    IconComponent,
    LoaderComponent,
    FlashcardsComponent,
    QuizPracticeComponent,
    PracticeResultsComponent,
  ],
  templateUrl: './practice.component.html',
  styleUrl: './practice.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PracticeComponent implements OnChanges {
  /** Route params (component input binding) */
  @Input() lessonId?: string;
  @Input() mode?: string;

  private cdr = inject(ChangeDetectorRef);
  private lessons = inject(LessonsService);
  private quizzes = inject(QuizService);
  private progress = inject(ProgressService);
  private router = inject(Router);

  lesson: Lesson | null = null;
  items: PracticeItem[] = [];
  /** Items for the current round (all, or only the mistakes) */
  round: PracticeItem[] = [];
  summary: PracticeSummary | null = null;
  loading = true;
  runId = 0;

  /** Only Flashcards and Quiz work today; the rest need their own exercise data */
  readonly activities: Activity[] = [
    { id: 'flashcards', icon: 'cards', mode: 'flashcards' },
    { id: 'quiz', icon: 'checkbox', mode: 'quiz' },
    { id: 'match', icon: 'link' },
    { id: 'fill', icon: 'pencil' },
    { id: 'write', icon: 'pencil' },
    { id: 'speak', icon: 'mic' },
  ];

  get activeMode(): PracticeMode | null {
    return this.mode === 'flashcards' || this.mode === 'quiz'
      ? this.mode
      : null;
  }

  async ngOnChanges(): Promise<void> {
    this.summary = null;

    if (!this.lessonId) {
      await this.pickLesson();
      return;
    }

    this.loading = true;
    this.cdr.markForCheck();

    this.lesson = await firstValueFrom(
      this.lessons.getLessonById(this.lessonId),
    );
    this.items = await firstValueFrom(
      this.quizzes.getPracticeItems(this.lessonId),
    );
    this.round = this.items;
    this.progress.openLesson(this.lessonId);
    this.loading = false;
    this.runId++;
    this.cdr.markForCheck();
  }

  onFinished(summary: PracticeSummary): void {
    if (this.lessonId && this.activeMode) {
      this.progress.record({
        lessonId: this.lessonId,
        mode: this.activeMode,
        correct: summary.correct,
        total: summary.total,
      });
    }

    this.summary = summary;
    this.cdr.markForCheck();
  }

  again(items: PracticeItem[] = this.items): void {
    this.round = items;
    this.summary = null;
    this.runId++;
    this.cdr.markForCheck();
  }

  otherMode(): void {
    this.router.navigate(['/practice', this.lessonId]);
  }

  private async pickLesson(): Promise<void> {
    const { lessons } = await firstValueFrom(this.lessons.getLessonsForUser());
    const target =
      lessons.find(({ id }) => id === this.progress.lastLessonId) ??
      lessons.find(({ completed }) => !completed) ??
      lessons[0];

    this.loading = false;

    if (target) {
      this.router.navigate(['/practice', target.id], { replaceUrl: true });
    } else {
      this.cdr.markForCheck();
    }
  }
}
