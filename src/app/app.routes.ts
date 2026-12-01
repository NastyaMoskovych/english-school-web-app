import { Routes } from '@angular/router';
import { adminGuard } from './guards/admin.guard';
import { authGuard } from './guards/auth.guard';
import { HomeComponent } from './pages/home/home.component';

const practice = () =>
  import('./pages/practice/practice.component').then(
    (c) => c.PracticeComponent,
  );

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./pages/sign-in/sign-in.component').then(
        (c) => c.SignInComponent,
      ),
  },
  {
    path: 'signup',
    loadComponent: () =>
      import('./pages/sign-up/sign-up.component').then(
        (c) => c.SignUpComponent,
      ),
  },
  {
    path: 'level-check',
    loadComponent: () =>
      import('./pages/level-check/level-check.component').then(
        (c) => c.LevelCheckComponent,
      ),
  },
  {
    path: 'dashboard',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/dashboard/dashboard.component').then(
        (c) => c.DashboardComponent,
      ),
  },
  {
    path: 'practice',
    canActivate: [authGuard],
    children: [
      { path: '', pathMatch: 'full', loadComponent: practice },
      { path: ':lessonId', loadComponent: practice },
      { path: ':lessonId/:mode', loadComponent: practice },
    ],
  },
  {
    path: 'progress',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/progress/progress.component').then(
        (c) => c.ProgressComponent,
      ),
  },
  {
    path: 'learn',
    canActivate: [authGuard],
    loadChildren: () =>
      import('./pages/learn/learn.routes').then((c) => c.LEARN_ROUTES),
  },
  {
    path: 'admin-panel',
    canActivate: [authGuard, adminGuard],
    loadChildren: () =>
      import('./pages/admin-panel/admin-panel.routes').then(
        (c) => c.ADMIN_PANEL_ROUTES,
      ),
  },
  {
    path: 'my-account',
    canActivate: [authGuard],
    loadChildren: () =>
      import('./pages/my-account/my-account.routes').then(
        (c) => c.MY_ACCOUNT_ROUTES,
      ),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
