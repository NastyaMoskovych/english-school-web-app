import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { IconComponent } from '@app/shared/components';
import { PracticeItem, PracticeSummary } from '@app/shared/models';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-quiz-practice',
  standalone: true,
  imports: [TranslateModule, RouterLink, IconComponent],
  templateUrl: './quiz-practice.component.html',
  styleUrl: './quiz-practice.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QuizPracticeComponent {
  @Input({ required: true }) items: PracticeItem[] = [];
  @Input() lessonId = '';
  @Output() finished = new EventEmitter<PracticeSummary>();

  readonly letters = ['A', 'B', 'C', 'D', 'E'];

  index = 0;
  selected: string | null = null;
  /** The first attempt is the one that counts; a retry does not change it */
  firstTryRight = new Set<string>();
  attempted = new Set<string>();
  hintLevel = 0;
  explainOpen = false;

  get item(): PracticeItem | undefined {
    return this.items[this.index];
  }

  get progress(): number {
    return this.items.length ? ((this.index + 1) / this.items.length) * 100 : 0;
  }

  get answered(): boolean {
    return this.selected !== null;
  }

  get isRight(): boolean {
    return this.selected === this.item?.correctAnswer;
  }

  get hintText(): string {
    const answer = this.item?.correctAnswer ?? '';

    return this.hintLevel === 1
      ? `${answer.charAt(0)}${'_'.repeat(Math.max(answer.length - 1, 0))}`
      : `${answer.slice(0, Math.ceil(answer.length / 2))}…`;
  }

  choose(option: string): void {
    if (this.answered || !this.item) {
      return;
    }

    this.selected = option;

    if (!this.attempted.has(this.item.id)) {
      this.attempted.add(this.item.id);

      if (option === this.item.correctAnswer) {
        this.firstTryRight.add(this.item.id);
      }
    }
  }

  retry(): void {
    this.selected = null;
    this.explainOpen = false;
  }

  showHint(): void {
    this.hintLevel = Math.min(this.hintLevel + 1, 2);
  }

  next(): void {
    if (this.index + 1 >= this.items.length) {
      const mistakes = this.items.filter(
        (item) => !this.firstTryRight.has(item.id),
      );

      this.finished.emit({
        correct: this.items.length - mistakes.length,
        total: this.items.length,
        mistakes,
      });

      return;
    }

    this.index++;
    this.selected = null;
    this.hintLevel = 0;
    this.explainOpen = false;
  }

  state(option: string): 'right' | 'wrong' | 'idle' {
    if (!this.answered || !this.item) {
      return 'idle';
    }

    if (option === this.item.correctAnswer) {
      return 'right';
    }

    return option === this.selected ? 'wrong' : 'idle';
  }
}
