import { AsyncPipe, NgOptimizedImage } from '@angular/common';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  OnInit,
  inject,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { IconComponent, LoaderComponent } from '@app/shared/components';
import { FirstNamePipe } from '@app/shared/pipes';
import { EnglishLevel, Lesson } from '@firebase-api/models';
import { TranslateModule } from '@ngx-translate/core';
import { firstValueFrom } from 'rxjs';
import { AuthService, LessonsService, ProgressService } from '../../services';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    AsyncPipe,
    NgOptimizedImage,
    RouterLink,
    TranslateModule,
    IconComponent,
    LoaderComponent,
    FirstNamePipe,
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardComponent implements OnInit {
  private auth = inject(AuthService);
  private lessonsService = inject(LessonsService);
  private progress = inject(ProgressService);
  private cdr = inject(ChangeDetectorRef);

  readonly user$ = this.auth.user$;
  readonly streak = this.progress.streak;
  readonly accuracy = this.progress.accuracy;

  loading = true;
  level: EnglishLevel | null = null;
  lessons: Lesson[] = [];
  current: Lesson | null = null;
  next: Lesson | null = null;
  practised = false;

  readonly shortcuts = [
    { id: 'flashcards', icon: 'cards', live: true },
    { id: 'quiz', icon: 'checkbox', live: true },
    { id: 'match', icon: 'link', live: false },
    { id: 'fill', icon: 'pencil', live: false },
    { id: 'write', icon: 'pencil', live: false },
    { id: 'speak', icon: 'mic', live: false },
  ];

  get done(): number {
    return this.lessons.filter((lesson) => lesson.completed).length;
  }

  get percent(): number {
    return this.lessons.length
      ? Math.round((this.done / this.lessons.length) * 100)
      : 0;
  }

  get steps(): { key: string; done: boolean; active: boolean }[] {
    const flags = [
      !!this.level,
      !!this.current?.completed || (!!this.level && this.practised),
      this.practised,
      this.progress.records.length > 0,
    ];
    const firstOpen = flags.findIndex((flag) => !flag);

    return ['check', 'learn', 'practise', 'track'].map((key, i) => ({
      key,
      done: flags[i],
      active: i === firstOpen,
    }));
  }

  async ngOnInit(): Promise<void> {
    const user = this.auth.user$.value;

    if (!user?.level) {
      this.loading = false;
      this.cdr.markForCheck();
      return;
    }

    const data = await firstValueFrom(this.lessonsService.getLessonsForUser());

    this.level = data.level;
    this.lessons = data.lessons;

    const open = this.lessons.filter((lesson) => !lesson.completed);
    const last = this.lessons.find(
      ({ id, completed }) => id === this.progress.lastLessonId && !completed,
    );

    this.current = last ?? open[0] ?? null;
    this.next = open.find(({ id }) => id !== this.current?.id) ?? null;
    this.practised = this.progress.records.some(
      ({ lessonId }) => lessonId === this.current?.id,
    );
    this.loading = false;
    this.cdr.markForCheck();
  }
}
