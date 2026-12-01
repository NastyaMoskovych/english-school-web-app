import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import {
  SwUpdate,
  VersionEvent,
  VersionReadyEvent,
} from '@angular/service-worker';
import { TranslateService } from '@ngx-translate/core';
import {
  FooterComponent,
  HeaderComponent,
  SnackbarComponent,
  StudentShellComponent,
  applyLanguage,
  getDefaultLanguage,
} from '@shared/components';
import { IUser } from '@shared/models';
import { Observable, combineLatest, filter, map, startWith } from 'rxjs';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: true,
  imports: [
    AsyncPipe,
    HeaderComponent,
    RouterOutlet,
    FooterComponent,
    SnackbarComponent,
    StudentShellComponent,
  ],
})
export class AppComponent {
  public authService = inject(AuthService);
  public user$: Observable<IUser | null> = this.authService.user$;
  private swUpdate = inject(SwUpdate);
  private router = inject(Router);

  /** Signed-in learners get the sidebar layout on these pages */
  public studentShell$ = combineLatest([
    this.user$,
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      startWith(null),
    ),
  ]).pipe(
    map(
      ([user]) =>
        !!user &&
        /^\/(dashboard|learn|practice|progress|my-account)(\/|\?|$)/.test(
          this.router.url,
        ),
    ),
  );

  constructor(private translate: TranslateService) {
    translate.addLangs(['en', 'uk']);
    translate.setDefaultLang('uk');
    applyLanguage(translate, getDefaultLanguage(translate));

    if (this.swUpdate.isEnabled) {
      this.initUpdate();
    }
  }

  private initUpdate(): void {
    this.swUpdate.versionUpdates
      .pipe(
        filter(
          (evt: VersionEvent): evt is VersionReadyEvent =>
            evt.type === 'VERSION_READY',
        ),
      )
      .subscribe(() => window.location.reload());
  }
}
