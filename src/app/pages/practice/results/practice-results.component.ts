import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
} from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { IconComponent } from '@app/shared/components';
import { PracticeSummary } from '@app/shared/models';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-practice-results',
  standalone: true,
  imports: [TranslateModule, NgOptimizedImage, IconComponent],
  templateUrl: './practice-results.component.html',
  styleUrl: './practice-results.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PracticeResultsComponent {
  @Input({ required: true }) summary: PracticeSummary;
  @Output() again = new EventEmitter<void>();
  @Output() otherMode = new EventEmitter<void>();
  @Output() retryMistakes = new EventEmitter<void>();

  readonly circumference = 2 * Math.PI * 52;

  get percent(): number {
    return this.summary.total
      ? Math.round((this.summary.correct / this.summary.total) * 100)
      : 0;
  }

  get offset(): number {
    return this.circumference * (1 - this.percent / 100);
  }

  get titleKey(): string {
    if (this.percent >= 80) {
      return 'practice.results.great';
    }

    return this.percent >= 50
      ? 'practice.results.good'
      : 'practice.results.keepGoing';
  }
}
