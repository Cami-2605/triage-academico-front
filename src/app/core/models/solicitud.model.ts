export type EstadoSolicitud = 'REGISTRADA' | 'CLASIFICADA' | 'EN_ATENCION' | 'ATENDIDA' | 'CERRADA';
export type TipoSolicitud = 'REGISTRO_ASIGNATURAS' | 'HOMOLOGACION' | 'CANCELACION_ASIGNATURAS' | 'SOLICITUD_CUPO' | 'CONSULTA_ACADEMICA';
export type TipoPrioridad = 'BAJA' | 'MEDIA' | 'ALTA' | 'CRITICA';
export type CanalOrigen = 'CSU' | 'CORREO' | 'SAC' | 'TELEFONICO';

export interface Solicitud {
  id: number;
  descripcion: string;
  fechaRegistro: string;
  tipoSolicitud: TipoSolicitud | string;
  canalOrigen: CanalOrigen | string;
  estadoSolicitud: EstadoSolicitud | string;
  solicitanteId: number;
  solicitanteNombre: string;
  responsableId: number | null;
  responsableNombre: string | null;
  tipoPrioridad: TipoPrioridad | string | null;
  justificacionPrioridad: string | null;
  impactoPrioridad: number | null;
  fechaLimitePrioridad: string | null;
  iaResumenGeneral: string | null;
  iaPendiente: boolean | null;
  prioridadAutomatica?: boolean | null;
  iaTipoSugerido?: TipoSolicitud | string | null;
  iaPrioridadSugerida?: TipoPrioridad | string | null;
}

export interface SolicitudFiltros {
  estadoSolicitud: string;
  tipoSolicitud: string;
  prioridad: string;
  idResponsable: string;
}

export interface CrearSolicitudDTO {
  tipoSolicitud: string;
  canalOrigen: string;
  descripcion: string;
}