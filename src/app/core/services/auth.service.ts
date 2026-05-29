import { Injectable, inject, signal, computed } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

export interface Session {
  token: string;
  tokenType: string;
  expiresIn: number;
  role: string;
  user: {
    id: number | null;
    cedula: string;
    nombre: string;
    email: string;
  };
}

const SESSION_KEY = 'triage-session';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private router = inject(Router);
  
  private sessionSignal = signal<Session | null>(null);
  session = this.sessionSignal.asReadonly();
  
  isAuthenticated = computed(() => !!this.sessionSignal());
  isManager = computed(() => {
    const role = this.sessionSignal()?.role;
    return role === 'GESTOR_SOLICITUDES' || role === 'ADMINISTRADOR';
  });
  isAdmin = computed(() => this.sessionSignal()?.role === 'ADMINISTRADOR');

  private apiBase = '/api';

  private loadSession(): void {
    try {
      const saved = localStorage.getItem(SESSION_KEY);
      if (saved) {
        this.sessionSignal.set(JSON.parse(saved));
      }
    } catch {
      this.sessionSignal.set(null);
    }
  }

  private saveSession(session: Session | null): void {
    this.sessionSignal.set(session);
    if (session) {
      localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    } else {
      localStorage.removeItem(SESSION_KEY);
    }
  }

  private decodeJwt(token: string): any {
    try {
      const payload = token.split('.')[1];
      return JSON.parse(atob(payload));
    } catch {
      return {};
    }
  }

  async login(cedula: string, password: string): Promise<boolean> {
    try {
      console.log('🔐 Intentando login con:', { cedula, password });
      
      const response = await firstValueFrom(
        this.http.post<any>(`${this.apiBase}/auth/login`, { cedula, password })
      );
      
      console.log('📦 Respuesta del backend:', response);
      
      if (!response || !response.accessToken) {
        console.error('❌ No se recibió token');
        return false;
      }
      
      const claims = this.decodeJwt(response.accessToken);
      console.log('📋 Claims del token:', claims);
      
      const session: Session = {
        token: response.accessToken,
        tokenType: response.tokenType || 'Bearer',
        expiresIn: response.expiresIn,
        role: response.rol,
        user: {
          id: claims.sub ? Number(claims.sub) : null,
          cedula: claims.cedula || cedula,
          nombre: claims.nombre || 'Usuario',
          email: claims.email || '',
        },
      };
      
      this.saveSession(session);
      console.log('✅ Sesión guardada correctamente');
      return true;
    } catch (error: any) {
      console.error('❌ Error en login:', error);
      if (error.error?.message) {
        console.error('Mensaje del backend:', error.error.message);
      }
      return false;
    }
  }

  logout(): void {
    this.saveSession(null);
    this.router.navigate(['/']);
  }
  
  getToken(): string | undefined {
    return this.sessionSignal()?.token;
  }
}