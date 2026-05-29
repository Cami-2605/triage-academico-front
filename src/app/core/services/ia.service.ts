import { Injectable, inject } from '@angular/core';
import { SolicitudService } from './solicitud.service';
import { IASugerenciaResponse, IAResumenResponse } from '../models/solicitud.model';

@Injectable({ providedIn: 'root' })
export class IaService {
  private solicitudService = inject(SolicitudService);

  async sugerirClasificacion(descripcion: string): Promise<IASugerenciaResponse | null> {
    try {
      return await this.solicitudService.sugerirClasificacion(descripcion).toPromise() || null;
    } catch (error) {
      console.error('Error al generar sugerencia IA:', error);
      return null;
    }
  }

  async generarResumen(solicitudId: number): Promise<string | null> {
    try {
      const response = await this.solicitudService.generarResumen(solicitudId).toPromise();
      return response?.resumen || null;
    } catch (error) {
      console.error('Error al generar resumen IA:', error);
      return null;
    }
  }
}