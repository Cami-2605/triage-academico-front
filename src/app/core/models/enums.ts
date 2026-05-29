export type Rol = 'ESTUDIANTE' | 'GESTOR_SOLICITUDES' | 'ADMINISTRADOR';

export type EstadoUsuario = 'ACTIVO' | 'INACTIVO' | 'ELIMINADO';

export type EstadoSolicitud = 'REGISTRADA' | 'CLASIFICADA' | 'EN_ATENCION' | 'ATENDIDA' | 'CERRADA';

export type TipoSolicitud =
  | 'REGISTRO_ASIGNATURAS'
  | 'HOMOLOGACION'
  | 'CANCELACION_ASIGNATURAS'
  | 'SOLICITUD_CUPO'
  | 'CONSULTA_ACADEMICA';

export type TipoPrioridad = 'BAJA' | 'MEDIA' | 'ALTA' | 'CRITICA';

export type CanalOrigen = 'CSU' | 'CORREO' | 'SAC' | 'TELEFONICO';

export const ENUMS = {
  estados: ['REGISTRADA', 'CLASIFICADA', 'EN_ATENCION', 'ATENDIDA', 'CERRADA'] as EstadoSolicitud[],
  tipos: [
    'REGISTRO_ASIGNATURAS',
    'HOMOLOGACION',
    'CANCELACION_ASIGNATURAS',
    'SOLICITUD_CUPO',
    'CONSULTA_ACADEMICA',
  ] as TipoSolicitud[],
  prioridades: ['BAJA', 'MEDIA', 'ALTA', 'CRITICA'] as TipoPrioridad[],
  canales: ['CSU', 'CORREO', 'SAC', 'TELEFONICO'] as CanalOrigen[],
  roles: ['ESTUDIANTE', 'GESTOR_SOLICITUDES', 'ADMINISTRADOR'] as Rol[],
};

export const LABELS: Record<string, string> = {
  REGISTRADA: 'Registrada',
  CLASIFICADA: 'Clasificada',
  EN_ATENCION: 'En atención',
  ATENDIDA: 'Atendida',
  CERRADA: 'Cerrada',
  REGISTRO_ASIGNATURAS: 'Registro de asignaturas',
  HOMOLOGACION: 'Homologación',
  CANCELACION_ASIGNATURAS: 'Cancelación de asignaturas',
  SOLICITUD_CUPO: 'Solicitud de cupo',
  CONSULTA_ACADEMICA: 'Consulta académica',
  BAJA: 'Baja',
  MEDIA: 'Media',
  ALTA: 'Alta',
  CRITICA: 'Crítica',
  CSU: 'CSU',
  CORREO: 'Correo',
  SAC: 'SAC',
  TELEFONICO: 'Telefónico',
  ESTUDIANTE: 'Estudiante',
  GESTOR_SOLICITUDES: 'Gestor de solicitudes',
  ADMINISTRADOR: 'Administrador',
  ACTIVO: 'Activo',
  INACTIVO: 'Inactivo',
  ELIMINADO: 'Eliminado',
  CREACION: 'Creación',
  CLASIFICACION: 'Clasificación',
  PRIORIZACION: 'Priorización',
  ASIGNACION: 'Asignación',
  CAMBIO_ESTADO: 'Cambio de estado',
  CIERRE: 'Cierre',
};