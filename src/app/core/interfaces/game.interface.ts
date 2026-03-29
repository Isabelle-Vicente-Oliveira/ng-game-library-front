import { Genre } from "./genre.interface";

export interface Game {
    id?: string;
    title: string;
    developer: string;
    price: number;
    platform: string;
    coverUrl: string;
    status: 'BACKLOG' | 'PLAYING' | 'COMPLETED' | 'ABANDONED';
    rating: number;
    review: string;
    genres?: Genre[];
    userId?: string;
}


export interface CreateGameDTO {
    title: string;
    developer: string;
    price: number;
    platform: string;
    coverUrl: string;
    status: 'BACKLOG' | 'PLAYING' | 'COMPLETED' | 'ABANDONED';
    rating: number;
    review: string;
    genres?: Genre[];
    userId?: string
}


export interface GameFormModalData {
    mode: 'create' | 'edit';
    formValues: Game
}