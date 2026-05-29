import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';

export interface Usuario {
  id: number;
  nombre: string;
  email: string;
  cedula: string;
  rol: string;
  estado: string;
}

@Injectable({ providedIn: 'root' })
export class UsuarioService {
  private api = inject(ApiService);

  listar(): Observable<Usuario[]> {
    return this.api.get<Usuario[]>('/usuarios');
  }

  obtener(id: number): Observable<Usuario> {
    return this.api.get<Usuario>(`/usuarios/${id}`);
  }
}