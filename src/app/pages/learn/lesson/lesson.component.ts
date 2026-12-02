import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  Input,
  OnInit,
  inject,
  signal,
} from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import {
  IconComponent,
  IframeVideoComponent,
  LoaderComponent,
  PageLayoutComponent,
  QuizJourneyComponent,
  SubmitAnswersEvent,
} from '@app/shared/components';
import { Quiz, QuizResult } from '@firebase-api/models';
import { AiHelpMode, LessonView } from '@shared/models';
import { TranslateModule } from '@ngx-translate/core';
import { QuillViewHTMLComponent } from 'ngx-quill';
import { BehaviorSubject, Observable, finalize, tap } from 'rxjs';
import {
  AiTutorService,
  AuthService,
  LessonsService,
  QuizService,
} from '../../../services';
import {
  CloseEvent,
  LessonQuizResultsModalComponent,
} from './lesson-quiz-results-modal/lesson-quiz-results-modal.component';

@Component({
  selector: 'app-lesson',
  standalone: true,
  imports: [
    CommonModule,
    TranslateModule,
    PageLayoutComponent,
    LoaderComponent,
    IframeVideoComponent,
    QuillViewHTMLComponent,
    QuizJourneyComponent,
    RouterLink,
    IconComponent,
    LessonQuizResultsModalComponent,
  ],
  templateUrl: './lesson.component.html',
  styleUrl: './lesson.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LessonComponent implements OnInit {
  @Input() lessonId: string;

  private aiTutor = inject(AiTutorService);
  private authService = inject(AuthService);
  private lessonsService = inject(LessonsService);
  private quizService = inject(QuizService);
  private router = inject(Router);

  readonly tabs = ['lesson', 'practice'] as const;
  readonly tab = signal<(typeof this.tabs)[number]>('lesson');

  readonly aiModes: AiHelpMode[] = ['simpler', 'ukrainian', 'example'];
  readonly aiMode = signal<AiHelpMode | null>(null);
  readonly aiLoading = signal(false);
  readonly aiLines = signal<string[]>([]);

  takeaways: string[] = [];
  lesson$: Observable<LessonView>;
  quiz$: Observable<Quiz[]>;
  quizResult$ = new BehaviorSubject<QuizResult | null>(null);

  ngOnInit(): void {
    this.lesson$ = this.lessonsService
      .getLessonExtended(this.lessonId)
      .pipe(tap((lesson) => (this.takeaways = lesson.takeaways ?? [])));

    this.getQuizForLesson();
  }

  askAi(lesson: LessonView, mode: AiHelpMode): void {
    this.aiMode.set(mode);
    this.aiLoading.set(true);
    this.aiLines.set([]);

    this.aiTutor
      .explain(lesson.title, mode)
      .pipe(finalize(() => this.aiLoading.set(false)))
      .subscribe((lines) => this.aiLines.set(lines));
  }

  onQuizSubmit({ answers, doneCb }: SubmitAnswersEvent) {
    this.quizService
      .submitQuizForLesson(this.lessonId, {
        answers,
        uid: this.authService.currentUserUID,
      })
      .pipe(
        tap((response: QuizResult) => this.quizResult$.next(response)),
        finalize(() => doneCb()),
      )
      .subscribe();
  }

  onModalClose({ action }: CloseEvent): void {
    switch (action) {
      case 'RETRY': {
        this.getQuizForLesson();
        break;
      }
      case 'CONTINUE': {
        this.router.navigate(['/learn']);
        break;
      }
    }

    this.quizResult$.next(null);
  }

  private getQuizForLesson(): void {
    this.quiz$ = this.quizService.getQuizByReferenceId(this.lessonId);
  }
}
