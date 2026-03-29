import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable, signal, computed } from '@angular/core';
import { User, LoginDTO, AuthResponse, CreateUserDTO } from '../interfaces/user.interface';
import {
  BehaviorSubject,
  Observable,
  tap,
  switchMap,
  shareReplay,
  debounceTime,
  distinctUntilChanged,
  combineLatest,
  startWith,
  filter
} from 'rxjs';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);

  private apiUrl = import.meta.env.VITE_GAME_LIBRARY_API;

  currentUser = signal<User | null>(null);
  isAdmin = computed(() => this.currentUser()?.role === 'admin');

  private searchName$ = new BehaviorSubject<string>('');
  private refreshUsers$ = new BehaviorSubject<void>(undefined);

  private currentUser$ = toObservable(this.currentUser);

  public users$ = combineLatest([
    this.refreshUsers$,
    this.searchName$.pipe(debounceTime(300), distinctUntilChanged(), startWith('')),
    this.currentUser$
  ]).pipe(
    filter(([_, __, user]) => !!user && user.role === 'admin'),
    switchMap(([_, name]) => {
      let params = new HttpParams();
      if (name) {
        params = params.set('name', name);
      }
      return this.http.get<User[]>(`${this.apiUrl}/users`, { params });
    }),
    shareReplay(1)
  );

  public users = toSignal(this.users$, { initialValue: [] as User[] });


  updateSearch(name: string) {
    this.searchName$.next(name);
  }

  private triggerRefresh() {
    this.refreshUsers$.next();
  }

  createUser(user: CreateUserDTO): Observable<User> {
    return this.http.post<User>(`${this.apiUrl}/users`, user).pipe(
      tap(() => this.triggerRefresh())
    );
  }

  createSession(credentials: LoginDTO): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/sessions`, credentials).pipe(
      tap(response => {
        localStorage.setItem('auth_token', response.token);
        this.currentUser.set(response.user);
      })
    );
  }

  logout() {
    localStorage.removeItem('auth_token');
    this.currentUser.set(null);
    this.router.navigate(['/login']);

  }

  checkAuthStatus() {
    const token = localStorage.getItem('auth_token');
  }
}