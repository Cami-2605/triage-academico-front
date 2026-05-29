import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UsuarioService } from '../../core/services/usuario.service';
import { AuthService } from '../../core/services/auth.service';

interface Usuario {
  id: number;
  nombre: string;
  email: string;
  cedula: string;
  rol: string;
  estado: string;
}

@Component({
  selector: 'app-usuarios',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="usuarios-container">
      <div class="header">
        <h1>Usuarios del Sistema</h1>
        <p *ngIf="!isAdmin" class="warning">⚠️ Solo administradores pueden gestionar usuarios</p>
      </div>
      
      <div class="table-card" *ngIf="isAdmin">
        <div class="table-header">
          <h2>Lista de Usuarios</h2>
          <button class="btn btn-primary" (click)="cargarUsuarios()">Actualizar</button>
        </div>
        
        <div *ngIf="loading" class="loading">Cargando usuarios...</div>
        
        <div class="table-container" *ngIf="!loading && usuarios.length > 0">
          <table class="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Cédula</th>
                <th>Email</th>
                <th>Rol</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let usuario of usuarios">
                <td>{{ usuario.id }}</td>
                <td><strong>{{ usuario.nombre }}</strong></td>
                <td>{{ usuario.cedula }}</td>
                <td>{{ usuario.email }}</td>
                <td><span class="badge">{{ getRolLabel(usuario.rol) }}</span></td>
                <td><span class="badge" [class]="usuario.estado === 'ACTIVO' ? 'badge-success' : 'badge-warning'">
                  {{ getEstadoLabel(usuario.estado) }}
                </span></td>
              </tr>
            </tbody>
          </table>
        </div>
        
        <div *ngIf="!loading && usuarios.length === 0" class="empty-state">
          No hay usuarios registrados
        </div>
      </div>
      
      <div class="restricted-card" *ngIf="!isAdmin">
        <div class="restricted-icon">🔒</div>
        <h3>Acceso Restringido</h3>
        <p>No tienes permisos para ver esta sección.</p>
        <p>Esta área es solo para administradores del sistema.</p>
      </div>
    </div>
  `,
  styles: [`
    .usuarios-container {
      padding: 24px;
    }
    
    .header {
      margin-bottom: 24px;
    }
    
    .header h1 {
      color: var(--primary-navy);
      margin-bottom: 8px;
    }
    
    .warning {
      color: var(--primary-amber);
      background: var(--state-amber-soft);
      padding: 12px;
      border-radius: var(--radius-md);
      margin-top: 12px;
    }
    
    .table-card {
      background: white;
      border-radius: var(--radius-md);
      border: 1px solid var(--border-light);
      overflow: hidden;
    }
    
    .table-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 20px 24px;
      border-bottom: 1px solid var(--border-light);
    }
    
    .table-header h2 {
      font-size: 18px;
      color: var(--primary-navy);
    }
    
    .table-container {
      overflow-x: auto;
    }
    
    .data-table {
      width: 100%;
      border-collapse: collapse;
    }
    
    .data-table th,
    .data-table td {
      padding: 12px 16px;
      text-align: left;
      border-bottom: 1px solid var(--border-light);
    }
    
    .data-table th {
      background: var(--bg-soft);
      font-weight: 600;
      color: var(--text-muted);
      font-size: 13px;
    }
    
    .badge {
      display: inline-block;
      padding: 4px 10px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: 600;
      background: var(--bg-soft);
      color: var(--text-primary);
    }
    
    .badge-success {
      background: var(--state-green-soft);
      color: var(--primary-green-dark);
    }
    
    .badge-warning {
      background: var(--state-amber-soft);
      color: #8a5000;
    }
    
    .btn {
      padding: 8px 16px;
      border: none;
      border-radius: var(--radius-md);
      font-weight: 600;
      cursor: pointer;
      transition: all var(--transition-fast);
    }
    
    .btn-primary {
      background: var(--primary-blue);
      color: white;
    }
    
    .btn-primary:hover {
      background: var(--primary-blue-dark);
    }
    
    .loading, .empty-state {
      text-align: center;
      padding: 60px;
      color: var(--text-muted);
    }
    
    .restricted-card {
      background: white;
      border-radius: var(--radius-md);
      border: 1px solid var(--border-light);
      padding: 60px 40px;
      text-align: center;
      max-width: 500px;
      margin: 0 auto;
    }
    
    .restricted-icon {
      font-size: 64px;
      margin-bottom: 20px;
    }
    
    .restricted-card h3 {
      color: var(--primary-navy);
      margin-bottom: 12px;
    }
    
    .restricted-card p {
      color: var(--text-muted);
      margin-bottom: 8px;
    }
  `]
})
export class UsuariosComponent implements OnInit {
  private usuarioService = inject(UsuarioService);
  private authService = inject(AuthService);
  
  usuarios: Usuario[] = [];
  loading = false;
  
  get isAdmin(): boolean {
    return this.authService.isAdmin();
  }
  
  ngOnInit(): void {
    if (this.isAdmin) {
      this.cargarUsuarios();
    }
  }
  
  getRolLabel(rol: string): string {
    const labels: Record<string, string> = {
      ESTUDIANTE: 'Estudiante',
      GESTOR_SOLICITUDES: 'Gestor de solicitudes',
      ADMINISTRADOR: 'Administrador'
    };
    return labels[rol] || rol;
  }
  
  getEstadoLabel(estado: string): string {
    const labels: Record<string, string> = {
      ACTIVO: 'Activo',
      INACTIVO: 'Inactivo',
      ELIMINADO: 'Eliminado'
    };
    return labels[estado] || estado;
  }
  
  async cargarUsuarios(): Promise<void> {
    this.loading = true;
    try {
      const response = await this.usuarioService.listar().toPromise();
      this.usuarios = response || [];
    } catch (error) {
      console.error('Error cargando usuarios:', error);
    } finally {
      this.loading = false;
    }
  }
}