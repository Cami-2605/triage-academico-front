import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { AuthService } from './auth.service';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);
  private authService = inject(AuthService);
  private apiBase = '/api';

  setApiBase(baseUrl: string): void {
    this.apiBase = baseUrl.replace(/\/$/, '');
  }

  getApiBase(): string {
    return this.apiBase;
  }

  private getHeaders(): HttpHeaders {
    let headers = new HttpHeaders().set('Content-Type', 'application/json');
    const token = this.authService.getToken();
    if (token) {
      headers = headers.set('Authorization', `Bearer ${token}`);
    }
    return headers;
  }

  // Métodos HTTP básicos
  get<T>(path: string): Observable<T> {
    return this.http.get<T>(`${this.apiBase}${path}`, { headers: this.getHeaders() })
      .pipe(catchError(this.handleError));
  }

  post<T>(path: string, body?: any): Observable<T> {
    return this.http.post<T>(`${this.apiBase}${path}`, body, { headers: this.getHeaders() })
      .pipe(catchError(this.handleError));
  }

  put<T>(path: string, body?: any): Observable<T> {
    return this.http.put<T>(`${this.apiBase}${path}`, body, { headers: this.getHeaders() })
      .pipe(catchError(this.handleError));
  }

  patch<T>(path: string, body?: any): Observable<T> {
    return this.http.patch<T>(`${this.apiBase}${path}`, body, { headers: this.getHeaders() })
      .pipe(catchError(this.handleError));
  }

  delete<T>(path: string): Observable<T> {
    return this.http.delete<T>(`${this.apiBase}${path}`, { headers: this.getHeaders() })
      .pipe(catchError(this.handleError));
  }

  // Método request genérico para compatibilidad
  request<T>(method: string, path: string, body?: any): Observable<T> {
    const url = `${this.apiBase}${path}`;
    const options = { headers: this.getHeaders() };
    
    switch (method.toUpperCase()) {
      case 'GET': return this.http.get<T>(url, options).pipe(catchError(this.handleError));
      case 'POST': return this.http.post<T>(url, body, options).pipe(catchError(this.handleError));
      case 'PUT': return this.http.put<T>(url, body, options).pipe(catchError(this.handleError));
      case 'PATCH': return this.http.patch<T>(url, body, options).pipe(catchError(this.handleError));
      case 'DELETE': return this.http.delete<T>(url, options).pipe(catchError(this.handleError));
      default: return this.http.get<T>(url, options).pipe(catchError(this.handleError));
    }
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    console.error('API Error:', error);
    let errorMessage = 'Ocurrió un error en la comunicación con el servidor';
    
    if (error.error) {
      if (error.error.message) {
        errorMessage = error.error.message;
      } else if (error.error.error) {
        errorMessage = error.error.error;
      } else if (typeof error.error === 'string') {
        errorMessage = error.error;
      }
    } else if (error.status === 0) {
      errorMessage = 'No se pudo conectar con el servidor. Verifique que el backend esté corriendo en el puerto 8080.';
    } else if (error.status === 401) {
      errorMessage = 'No autorizado. Por favor inicie sesión nuevamente.';
    } else if (error.status === 403) {
      errorMessage = 'No tiene permisos para realizar esta operación.';
    } else if (error.status === 404) {
      errorMessage = 'El recurso solicitado no existe.';
    }
    
    return throwError(() => new Error(errorMessage));
  }
}