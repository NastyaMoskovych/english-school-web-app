import { AsyncPipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
  signal,
} from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { IUser } from '@shared/models';
import { TranslateModule } from '@ngx-translate/core';
import { IconComponent } from '../icon/icon.component';
import { LanguageSelectorComponent } from '../language-selector/language-selector.component';

interface NavItem {
  path: string;
  icon: string;
  label: string;
}

@Component({
  selector: 'app-student-shell',
  standalone: true,
  imports: [
    AsyncPipe,
    RouterLink,
    RouterLinkActive,
    TranslateModule,
    IconComponent,
    LanguageSelectorComponent,
  ],
  templateUrl: './student-shell.component.html',
  styleUrl: './student-shell.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StudentShellComponent {
  @Input() user: IUser | null = null;
  @Output() signOut = new EventEmitter<void>();

  collapsed = signal(false);
  drawerOpen = signal(false);

  readonly nav: NavItem[] = [
    { path: '/dashboard', icon: 'home', label: 'shell.nav.home' },
    { path: '/learn', icon: 'book', label: 'shell.nav.learning' },
    { path: '/practice', icon: 'target', label: 'shell.nav.practice' },
    { path: '/progress', icon: 'chart', label: 'shell.nav.progress' },
    { path: '/my-account', icon: 'user', label: 'shell.nav.profile' },
  ];

  get initial(): string {
    return (this.user?.displayName || '?').charAt(0).toUpperCase();
  }

  toggleCollapsed(): void {
    this.collapsed.update((value) => !value);
  }

  toggleDrawer(): void {
    this.drawerOpen.update((value) => !value);
  }

  closeDrawer(): void {
    this.drawerOpen.set(false);
  }
}
