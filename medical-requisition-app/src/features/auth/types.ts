export type Role = 'STAFF' | 'APPROVER' | 'ADMIN';

export interface User {
    id: string;
    username: string;
    fullName: string;
    role: Role;
    avatarUrl?: string;
}

export interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    error: string | null;
}

export interface LoginResponse {
    user: User;
    token: string;
}
