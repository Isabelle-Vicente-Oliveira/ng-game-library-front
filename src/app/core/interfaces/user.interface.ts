export interface User {
    id: string;
    name: string;
    email: string;
    role: string;
}

export interface CreateUserDTO {
    name: string;
    email: string;
    password: string;
}

export interface LoginDTO {
    email: string;
    password: string;
}

export interface AuthResponse {
    token: string;
    user: User;
}