import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  OnChanges,
  Output,
} from '@angular/core';
import { IconComponent } from '@app/shared/components';
import { PracticeItem, PracticeSummary } from '@app/shared/models';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-flashcards',
  standalone: true,
  imports: [TranslateModule, IconComponent],
  templateUrl: './flashcards.component.html',
  styleUrl: './flashcards.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FlashcardsComponent implements OnChanges {
  @Input({ required: true }) items: PracticeItem[] = [];
  @Output() finished = new EventEmitter<PracticeSummary>();

  deck: PracticeItem[] = [];
  index = 0;
  flipped = false;
  /** item id -> true (known) / false (needs practice) */
  marks: Record<string, boolean> = {};

  get card(): PracticeItem | undefined {
    return this.deck[this.index];
  }

  get progress(): number {
    return this.deck.length ? ((this.index + 1) / this.deck.length) * 100 : 0;
  }

  get allMarked(): boolean {
    return this.deck.every((item) => item.id in this.marks);
  }

  ngOnChanges(): void {
    this.deck = [...this.items];
  }

  flip(): void {
    this.flipped = !this.flipped;
  }

  go(step: number): void {
    const next = this.index + step;

    if (next >= 0 && next < this.deck.length) {
      this.index = next;
      this.flipped = false;
    }
  }

  shuffle(): void {
    this.deck = [...this.deck].sort(() => Math.random() - 0.5);
    this.index = 0;
    this.flipped = false;
  }

  mark(known: boolean): void {
    if (!this.card) {
      return;
    }

    this.marks[this.card.id] = known;

    if (this.index + 1 < this.deck.length) {
      this.go(1);
    } else if (this.allMarked) {
      this.finish();
    }
  }

  finish(): void {
    const mistakes = this.deck.filter((item) => this.marks[item.id] !== true);

    this.finished.emit({
      correct: this.deck.length - mistakes.length,
      total: this.deck.length,
      mistakes,
    });
  }
}
