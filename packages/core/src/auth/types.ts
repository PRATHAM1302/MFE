export interface User {
  id: string;
  email: string;
  name: string;
  role?: string;
}

export interface Token {
  accessToken: string;
  refreshToken?: string;
  expiresIn?: number;
}

export interface AuthState {
  user: User | null;
  token: Token | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}
