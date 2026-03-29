import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { BehaviorSubject, Observable, tap, switchMap, shareReplay, debounceTime, distinctUntilChanged, combineLatest } from 'rxjs';
import { CreateGameDTO, Game } from '../interfaces/game.interface';

@Injectable({
    providedIn: 'root',
})
export class GameService {
    private http = inject(HttpClient);
    private apiUrl = import.meta.env.VITE_GAME_LIBRARY_API;

    private searchTerm$ = new BehaviorSubject<string>('');
    private refreshList$ = new BehaviorSubject<void>(undefined);

    games$ = combineLatest([
        this.refreshList$,
        this.searchTerm$.pipe(debounceTime(300), distinctUntilChanged())
    ]).pipe(
        switchMap(([_, title]) => {
            let params = new HttpParams();
            if (title) {
                params = params.set('title', title);
            }
            return this.http.get<Game[]>(`${this.apiUrl}/games`, { params });
        }),
        shareReplay(1)
    );

    updateSearch(title: string) {
        this.searchTerm$.next(title);
    }

    private triggerRefresh() {
        this.refreshList$.next();
    }

    createGame(game: CreateGameDTO): Observable<Game> {
        return this.http.post<Game>(`${this.apiUrl}/games`, game).pipe(
            tap(() => this.triggerRefresh())
        );
    }

    updateGame(game: Game): Observable<Game> {
        return this.http.patch<Game>(`${this.apiUrl}/games/${game.id}`, game).pipe(
            tap(() => this.triggerRefresh())
        );
    }
}