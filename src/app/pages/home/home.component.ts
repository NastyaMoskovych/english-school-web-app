import { CommonModule, NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { PageLayoutComponent } from '@shared/components';
import { AuthService } from '../../services';
import { LANDING_STATS } from './landing-stats';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [
    NgOptimizedImage,
    PageLayoutComponent,
    RouterLink,
    TranslateModule,
    CommonModule,
  ],
})
export class HomeComponent {
  currentUser$ = inject(AuthService).currentUser$;

  readonly steps = ['step1', 'step2', 'step3'];
  readonly weekDays = [true, true, true, true, true, false, false];
  readonly stats = [
    { value: LANDING_STATS.levels, label: 'levels' },
    { value: LANDING_STATS.lessons, label: 'lessons' },
    { value: LANDING_STATS.tasks, label: 'tasks' },
  ];
}
