import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  OnInit,
  Output,
  inject,
} from '@angular/core';
import {
  IconComponent,
  LevelStatusComponent,
  ModalComponent,
} from '@app/shared/components';
import { QuizResult, QuizStatuses } from '@firebase-api/models';
import { TranslateModule } from '@ngx-translate/core';
import { AiTutorService } from '@app/services';
import { AiSummary, QuizMistakesExtra } from '@app/shared/models';
import { Observable, of } from 'rxjs';

type Action = 'CANCEL' | 'RETRY' | 'CONTINUE';

export interface CloseEvent {
  action: Action;
  quizResult: QuizResult;
}

@Component({
  selector: 'app-lesson-quiz-results-modal',
  standalone: true,
  imports: [
    CommonModule,
    ModalComponent,
    TranslateModule,
    LevelStatusComponent,
    IconComponent,
  ],
  templateUrl: './lesson-quiz-results-modal.component.html',
  styleUrl: './lesson-quiz-results-modal.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LessonQuizResultsModalComponent implements OnInit {
  @Input({ required: true }) quizResult: QuizResult & QuizMistakesExtra;
  @Input() takeaways: string[] = [];
  @Output() closeEvent = new EventEmitter<CloseEvent>();

  private aiTutor = inject(AiTutorService);

  summary$: Observable<AiSummary | null> = of(null);

  ngOnInit(): void {
    if (this.isFailureFlow && this.quizResult.mistakes?.length) {
      this.summary$ = this.aiTutor.summarize(
        this.quizResult.mistakes,
        this.takeaways,
      );
      this.showSummary = true;
    }
  }

  showSummary = false;

  get isFailureFlow(): boolean {
    return this.quizResult.status === QuizStatuses.INCOMPLETED;
  }

  onClose(action: Action): void {
    this.closeEvent.emit({
      action,
      quizResult: this.quizResult,
    });
  }
}
