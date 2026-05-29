import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';

export interface Solicitud {
  id: number;
  descripcion: string;
  fechaRegistro: string;
  tipoSolicitud: string;
  canalOrigen: string;
  estadoSolicitud: string;
  solicitanteId: number;
  solicitanteNombre: string;
  responsableId: number | null;
  responsableNombre: string | null;
  tipoPrioridad: string | null;
  justificacionPrioridad: string | null;
  impactoPrioridad: number | null;
  fechaLimitePrioridad: string | null;
  iaResumenGeneral: string | null;
  iaPendiente: boolean | null;
  historia?: any[];
}

export interface SolicitudFiltros {
  estadoSolicitud?: string;
  tipoSolicitud?: string;
  prioridad?: string;
  idResponsable?: string;
  idSolicitante?: string;
}

export interface CrearSolicitudDTO {
  tipoSolicitud: string;
  canalOrigen: string;
  descripcion: string;
}

@Injectable({ providedIn: 'root' })
export class SolicitudService {
  private api = inject(ApiService);

  listar(filtros: SolicitudFiltros = {}): Observable<Solicitud[]> {
    const params = new URLSearchParams();
    if (filtros.estadoSolicitud) params.set('estadoSolicitud', filtros.estadoSolicitud);
    if (filtros.tipoSolicitud) params.set('tipoSolicitud', filtros.tipoSolicitud);
    if (filtros.prioridad) params.set('prioridad', filtros.prioridad);
    if (filtros.idResponsable) params.set('idResponsable', filtros.idResponsable);
    if (filtros.idSolicitante) params.set('idSolicitante', filtros.idSolicitante);
    
    const query = params.toString();
    return this.api.get<Solicitud[]>(`/solicitudes${query ? `?${query}` : ''}`);
  }

  obtener(id: number): Observable<Solicitud> {
    return this.api.get<Solicitud>(`/solicitudes/${id}`);
  }

  crear(data: CrearSolicitudDTO): Observable<Solicitud> {
    return this.api.post<Solicitud>('/solicitudes', data);
  }

  obtenerHistorial(id: number): Observable<any[]> {
    return this.api.get<any[]>(`/solicitudes/${id}/historial`);
  }
}