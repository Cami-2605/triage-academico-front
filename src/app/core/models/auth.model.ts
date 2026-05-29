import { Rol } from './enums';

export interface LoginRequest {
  cedula: string;
  password: string;
}

export interface TokenResponse {
  accessToken: string;
  tokenType: string;
  expiresIn: number;
  rol: Rol;
}

export interface JwtClaims {
  sub?: string;
  cedula?: string;
  nombre?: string;
  email?: string;
  rol?: Rol;
}

export interface Session {
  token: string;
  tokenType: string;
  expiresIn: number;
  role: Rol;
  user: {
    id: number | null;
    cedula: string;
    nombre: string;
    email: string;
  };
}

export interface ActivacionRequest {
  cedula: string;
  codigo: string;
}

export interface RecuperarRequest {
  correo: string;
}

export interface ResetPasswordRequest {
  correo: string;
  codigo: string;
  newPassword: string;
}