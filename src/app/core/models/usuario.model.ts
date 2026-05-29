import { Rol, EstadoUsuario } from './enums';

export interface Usuario {
  id: number;
  nombre: string;
  email: string;
  cedula: string;
  rol: Rol;
  estado: EstadoUsuario;
}

export interface CrearUsuarioDTO {
  nombre: string;
  email: string;
  cedula: string;
  rol: string;
  password: string;
}