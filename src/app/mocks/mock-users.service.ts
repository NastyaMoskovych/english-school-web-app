import { Injectable } from '@angular/core';
import { IUser } from '@shared/models';
import { Observable, of } from 'rxjs';
import { AuthService } from '../services/auth.service';

const demo = (uid: string, displayName: string, level: string): IUser =>
  ({
    uid,
    displayName,
    email: `${displayName.toLowerCase()}@example.com`,
    photoURL: null,
    level,
    isAdmin: false,
  }) as unknown as IUser;

/** Local stand-in for UsersService: the signed-in user plus a few demo students. */
@Injectable()
export class MockUsersService {
  constructor(private auth: AuthService) {}

  getAllUsers(): Observable<IUser[]> {
    const current = this.auth.user$.value;
    const others = [
      demo('demo-1', 'Olena', 'B1'),
      demo('demo-2', 'Max', 'A2'),
      demo('demo-3', 'Sofia', 'B2'),
    ];

    return of(current ? [current, ...others] : others);
  }
}
