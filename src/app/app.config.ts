import {
  HttpClient,
  provideHttpClient,
  withInterceptors,
} from '@angular/common/http';
import {
  ApplicationConfig,
  importProvidersFrom,
  isDevMode,
} from '@angular/core';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getAuth, provideAuth } from '@angular/fire/auth';
import { getFirestore, provideFirestore } from '@angular/fire/firestore';
import { getStorage, provideStorage } from '@angular/fire/storage';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { provideServiceWorker } from '@angular/service-worker';
import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
import { TranslateHttpLoader } from '@ngx-translate/http-loader';
import { provideQuillConfig } from 'ngx-quill/config';
import { routes } from './app.routes';
import { FIREBASE_CONFIG } from './configs/firebase.config';
import { quillConfig } from './configs/quill.config';
import { authInterceptor } from './interceptors';
import {
  MockAuthService,
  MockLessonContentService,
  MockLessonsService,
  MockQuizService,
  MockUsersService,
} from './mocks';
import { AuthService } from './services/auth.service';
import { LessonContentService } from './services/lesson-content.service';
import { LessonsService } from './services/lessons.service';
import { QuizService } from './services/quiz.service';
import { UsersService } from './services/users.service';
import { environment } from '../environments/environment';

/** Firebase is only wired in when real config exists (see environment.useMocks). */
const dataProviders = environment.useMocks
  ? [
      { provide: AuthService, useClass: MockAuthService },
      { provide: LessonsService, useClass: MockLessonsService },
      { provide: QuizService, useClass: MockQuizService },
      { provide: LessonContentService, useClass: MockLessonContentService },
      { provide: UsersService, useClass: MockUsersService },
    ]
  : [
      provideFirebaseApp(() => initializeApp(FIREBASE_CONFIG)),
      provideAuth(() => getAuth()),
      provideFirestore(() => getFirestore()),
      provideStorage(() => getStorage()),
    ];

export function httpTranslateLoader(http: HttpClient) {
  return new TranslateHttpLoader(http);
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideAnimations(),
    provideRouter(routes, withComponentInputBinding()),
    provideHttpClient(withInterceptors([authInterceptor])),
    ...dataProviders,
    importProvidersFrom([
      TranslateModule.forRoot({
        loader: {
          provide: TranslateLoader,
          useFactory: httpTranslateLoader,
          deps: [HttpClient],
        },
      }),
    ]),
    provideServiceWorker('ngsw-worker.js', {
      enabled: !isDevMode(),
      registrationStrategy: 'registerWhenStable:30000',
    }),
    provideQuillConfig(quillConfig),
  ],
};
