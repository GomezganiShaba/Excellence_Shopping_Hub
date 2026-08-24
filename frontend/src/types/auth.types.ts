export interface AuthUser {
  id: string;
  email: string;
  name?: string;
  role?: string;
  phone?: string;
  avatar?: string;
  preferences?: Record<string, any>;
  permissions?: string[];
  is_active?: boolean;
  must_change_password?: boolean;
}

export interface AuthCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials extends AuthCredentials {
  name: string;
  role?: string;
}

export interface AuthResponse {
  user: AuthUser;
  token: string;
}
