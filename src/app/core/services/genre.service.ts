import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { CreateDtoGenre, Genre } from '../interfaces/genre.interface';

@Injectable({
    providedIn: 'root',
})
export class GenreService {
    private http = inject(HttpClient);
    private apiUrl = import.meta.env.VITE_GAME_LIBRARY_API;

    getGenres(): Observable<Genre[]> {
        return this.http.get<Genre[]>(`${this.apiUrl}/genres`);
    }

    createGenre(genre: CreateDtoGenre): Observable<Genre> {
        return this.http.post<Genre>(`${this.apiUrl}/genres`, genre).pipe(
            tap(() => this.getGenres())
        );
    }
}
