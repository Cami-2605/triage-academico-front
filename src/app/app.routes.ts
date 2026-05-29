import { Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/auth/auth.component').then(m => m.AuthComponent)
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent),
    canActivate: [AuthGuard]
  },
  {
    path: 'solicitudes',
    loadComponent: () => import('./features/solicitudes/solicitudes.component').then(m => m.SolicitudesComponent),
    canActivate: [AuthGuard]
  },
  {
    path: 'nueva-solicitud',
    loadComponent: () => import('./features/nueva-solicitud/nueva-solicitud.component').then(m => m.NuevaSolicitudComponent),
    canActivate: [AuthGuard]
  },
  {
    path: 'usuarios',
    loadComponent: () => import('./features/usuarios/usuarios.component').then(m => m.UsuariosComponent),
    canActivate: [AuthGuard]
  },
  {
    path: '**',
    redirectTo: ''
  }
];