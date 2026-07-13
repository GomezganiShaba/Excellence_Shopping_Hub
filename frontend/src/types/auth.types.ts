export interface AuthUser { id: string; email: string; name?: string }
export interface AuthCredentials { email: string; password: string }
export interface RegisterCredentials extends AuthCredentials { name: string }
export interface AuthResponse { user: AuthUser; token: string }
