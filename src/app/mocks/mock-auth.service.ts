import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { IUser } from '@shared/models';
import { ENGLISH_LEVELS } from '@firebase-api/constants';
import { EnglishLevel } from '@firebase-api/models';
import { BehaviorSubject } from 'rxjs';
import { MockStore } from './mock-store.service';

/**
 * Local stand-in for AuthService while there is no backend.
 * Same public members the app uses (user$, currentUser$, isAdmin$, ...),
 * with the signed-in user kept in localStorage. Replace with the real
 * AuthService by switching `useMocks` off in the environment file.
 */
const STORAGE_KEY = 'fluentup-mock-user';

@Injectable()
export class MockAuthService {
  public readonly authState$ = new BehaviorSubject<IUser | null>(null);
  public readonly isAdmin$ = new BehaviorSubject<boolean | null>(null);
  public readonly user$ = new BehaviorSubject<IUser | null>(null);
  public readonly currentUser$ = new BehaviorSubject<IUser | null>(null);

  constructor(
    private router: Router,
    private store: MockStore,
  ) {
    this.setUser(this.read());
  }

  get currentUserUID(): string {
    return this.user$.value?.uid ?? '';
  }

  public async signUpWithEmailAndPassword(form: {
    displayName: string;
    email: string;
  }): Promise<void> {
    this.signIn(form.displayName || 'Student', form.email);
  }

  public async signInWithEmailAndPassword(form: {
    email: string;
  }): Promise<void> {
    this.signIn(form.email.split('@')[0] || 'Student', form.email);
  }

  public async signInWithProvider(): Promise<void> {
    this.signIn('Student', 'student@example.com');
  }

  public async signOut(): Promise<void> {
    localStorage.removeItem(STORAGE_KEY);
    this.setUser(null);
    this.router.navigate(['/']);
  }

  public async getUserMetadata(): Promise<{ role: string }> {
    return { role: this.isAdmin$.value ? 'ADMIN' : 'USER' };
  }

  /** Set the level only if the user has none yet (same rule as the API). */
  public setLevelIfEmpty(level: EnglishLevel): void {
    const user = this.user$.value;

    if (user && !user.level) {
      this.persist({ ...user, level });
    }
  }

  /** Move the user up one level after finishing every lesson of `from`. */
  public increaseLevel(from: EnglishLevel): EnglishLevel | undefined {
    const user = this.user$.value;
    const next = ENGLISH_LEVELS[ENGLISH_LEVELS.indexOf(from) + 1];

    if (user?.level === from && next) {
      this.persist({ ...user, level: next });

      return next;
    }

    return undefined;
  }

  private persist(user: IUser): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    this.setUser(user);
  }

  private signIn(displayName: string, email: string): void {
    const sessionId = this.router.parseUrl(this.router.url).queryParams[
      'sessionId'
    ];
    const level = this.store.getGuestLevel(sessionId);
    const user = {
      uid: 'mock-user',
      displayName,
      email,
      photoURL: null,
      emailVerified: true,
      isAdmin: email.startsWith('admin'),
      ...(level ? { level } : {}),
    } as unknown as IUser;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    this.setUser(user);
    this.router.navigate(['/dashboard']);
  }

  private read(): IUser | null {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    } catch {
      return null;
    }
  }

  private setUser(user: IUser | null): void {
    this.authState$.next(user);
    this.user$.next(user);
    this.currentUser$.next(user);
    this.isAdmin$.next(user ? !!user.isAdmin : null);
  }
}
