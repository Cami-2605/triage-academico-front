import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { SolicitudService, Solicitud } from '../../core/services/solicitud.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="dashboard">
      <!-- Header -->
      <div class="dashboard-header">
        <div>
          <h1>Panel de Control</h1>
          <p class="welcome-text">Bienvenido, {{ userNombre }}</p>
        </div>
        <div class="role-badge" [class]="rolClass">
          <span class="role-icon">{{ rolIcon }}</span>
          <span>{{ rolNombre }}</span>
        </div>
      </div>

      <!-- Stats Cards -->
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-icon blue">📋</div>
          <div class="stat-info">
            <span class="stat-value">{{ totalSolicitudes }}</span>
            <span class="stat-label">Total Solicitudes</span>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon green">🔄</div>
          <div class="stat-info">
            <span class="stat-value">{{ solicitudesActivas }}</span>
            <span class="stat-label">Solicitudes Activas</span>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon orange">⚠️</div>
          <div class="stat-info">
            <span class="stat-value">{{ solicitudesCriticas }}</span>
            <span class="stat-label">Prioridad Crítica</span>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-icon purple">✅</div>
          <div class="stat-info">
            <span class="stat-value">{{ solicitudesCerradas }}</span>
            <span class="stat-label">Solicitudes Cerradas</span>
          </div>
        </div>
      </div>

      <!-- Recent Requests -->
      <div class="recent-section">
        <div class="section-header">
          <h2>Solicitudes Recientes</h2>
          <a routerLink="/solicitudes" class="view-all">Ver todas →</a>
        </div>
        
        <div *ngIf="loading" class="loading-state">
          <div class="spinner"></div>
          <p>Cargando solicitudes...</p>
        </div>

        <div *ngIf="!loading && solicitudesRecientes.length === 0" class="empty-state">
          <div class="empty-icon">📭</div>
          <p>No hay solicitudes para mostrar</p>
        </div>

        <div class="requests-table" *ngIf="!loading && solicitudesRecientes.length > 0">
          <div class="table-header">
            <span>ID</span>
            <span>Tipo</span>
            <span>Estado</span>
            <span>Prioridad</span>
            <span>Fecha</span>
          </div>
          <div class="table-row" *ngFor="let solicitud of solicitudesRecientes" [routerLink]="['/solicitudes']">
            <span class="solicitud-id">#{{ solicitud.id }}</span>
            <span>{{ getTipoLabel(solicitud.tipoSolicitud) }}</span>
            <span>
              <span class="status-badge" [class]="getEstadoClass(solicitud.estadoSolicitud)">
                {{ getEstadoLabel(solicitud.estadoSolicitud) }}
              </span>
            </span>
            <span>
              <span class="priority-badge" [class]="getPrioridadClass(solicitud.tipoPrioridad)">
                {{ getPrioridadLabel(solicitud.tipoPrioridad) }}
              </span>
            </span>
            <span>{{ formatDate(solicitud.fechaRegistro) }}</span>
          </div>
        </div>
      </div>

      <!-- User Info Card -->
      <div class="user-card">
        <div class="user-avatar">
          <span>{{ userInitial }}</span>
        </div>
        <div class="user-details">
          <strong>{{ userNombre }}</strong>
          <span>Cédula: {{ userCedula }}</span>
          <span class="user-role">{{ rolNombre }}</span>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dashboard {
      padding: 32px;
      max-width: 1400px;
      margin: 0 auto;
    }

    .dashboard-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 32px;
      flex-wrap: wrap;
      gap: 16px;
    }

    .dashboard-header h1 {
      font-size: 32px;
      color: #0b2f4a;
      margin-bottom: 8px;
      font-weight: 700;
    }

    .welcome-text {
      color: #647788;
      font-size: 15px;
    }

    .role-badge {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 10px 20px;
      border-radius: 100px;
      font-weight: 600;
      font-size: 14px;
    }

    .role-badge.admin {
      background: #e0e7ff;
      color: #4338ca;
    }

    .role-badge.gestor {
      background: #dcfce7;
      color: #166534;
    }

    .role-badge.estudiante {
      background: #fef3c7;
      color: #92400e;
    }

    .role-icon {
      font-size: 18px;
    }

    /* Stats Grid */
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 20px;
      margin-bottom: 40px;
    }

    .stat-card {
      background: white;
      border-radius: 20px;
      padding: 24px;
      display: flex;
      align-items: center;
      gap: 16px;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
      border: 1px solid #e2e8f0;
      transition: all 0.2s;
    }

    .stat-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1);
    }

    .stat-icon {
      width: 56px;
      height: 56px;
      border-radius: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 28px;
    }

    .stat-icon.blue { background: #dbeafe; }
    .stat-icon.green { background: #dcfce7; }
    .stat-icon.orange { background: #fed7aa; }
    .stat-icon.purple { background: #e9d5ff; }

    .stat-info {
      flex: 1;
    }

    .stat-value {
      display: block;
      font-size: 32px;
      font-weight: 700;
      color: #0b2f4a;
    }

    .stat-label {
      display: block;
      font-size: 13px;
      color: #647788;
      margin-top: 4px;
    }

    /* Recent Section */
    .recent-section {
      background: white;
      border-radius: 20px;
      border: 1px solid #e2e8f0;
      overflow: hidden;
      margin-bottom: 32px;
    }

    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 20px 24px;
      border-bottom: 1px solid #e2e8f0;
    }

    .section-header h2 {
      font-size: 18px;
      color: #0b2f4a;
      font-weight: 600;
    }

    .view-all {
      color: #0f6fb3;
      text-decoration: none;
      font-size: 14px;
      font-weight: 500;
    }

    .view-all:hover {
      text-decoration: underline;
    }

    /* Table Styles */
    .requests-table {
      overflow-x: auto;
    }

    .table-header {
      display: grid;
      grid-template-columns: 80px 1fr 120px 100px 110px;
      padding: 16px 24px;
      background: #f8fafc;
      font-weight: 600;
      font-size: 13px;
      color: #647788;
      border-bottom: 1px solid #e2e8f0;
    }

    .table-row {
      display: grid;
      grid-template-columns: 80px 1fr 120px 100px 110px;
      padding: 16px 24px;
      align-items: center;
      cursor: pointer;
      transition: background 0.2s;
      border-bottom: 1px solid #f1f5f9;
    }

    .table-row:hover {
      background: #f8fafc;
    }

    .solicitud-id {
      font-weight: 600;
      color: #0b2f4a;
    }

    /* Badges */
    .status-badge {
      display: inline-block;
      padding: 4px 12px;
      border-radius: 100px;
      font-size: 12px;
      font-weight: 600;
    }

    .status-registrada { background: #e2e8f0; color: #475569; }
    .status-clasificada { background: #dbeafe; color: #1e40af; }
    .status-en_atencion { background: #fed7aa; color: #9a3412; }
    .status-atendida { background: #dcfce7; color: #166534; }
    .status-cerrada { background: #e9d5ff; color: #6b21a5; }

    .priority-badge {
      display: inline-block;
      padding: 4px 12px;
      border-radius: 100px;
      font-size: 12px;
      font-weight: 600;
    }

    .priority-baja { background: #dcfce7; color: #166534; }
    .priority-media { background: #dbeafe; color: #1e40af; }
    .priority-alta { background: #fed7aa; color: #9a3412; }
    .priority-critica { background: #fee2e2; color: #dc2626; }

    /* User Card */
    .user-card {
      background: linear-gradient(135deg, #0f6fb3, #119a7b);
      border-radius: 20px;
      padding: 24px;
      display: flex;
      align-items: center;
      gap: 20px;
      color: white;
    }

    .user-avatar {
      width: 64px;
      height: 64px;
      background: rgba(255, 255, 255, 0.2);
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 28px;
      font-weight: 600;
    }

    .user-details {
      flex: 1;
    }

    .user-details strong {
      display: block;
      font-size: 18px;
      margin-bottom: 4px;
    }

    .user-details span {
      display: block;
      font-size: 13px;
      opacity: 0.9;
      margin-bottom: 2px;
    }

    .user-role {
      margin-top: 8px;
      background: rgba(255, 255, 255, 0.2);
      display: inline-block;
      padding: 4px 12px;
      border-radius: 100px;
      font-size: 12px;
    }

    /* Loading & Empty States */
    .loading-state {
      text-align: center;
      padding: 60px;
    }

    .spinner {
      width: 40px;
      height: 40px;
      border: 3px solid #e2e8f0;
      border-top-color: #0f6fb3;
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
      margin: 0 auto 16px;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }

    .empty-state {
      text-align: center;
      padding: 60px;
      color: #647788;
    }

    .empty-icon {
      font-size: 48px;
      margin-bottom: 16px;
    }

    /* Responsive */
    @media (max-width: 768px) {
      .dashboard {
        padding: 20px;
      }

      .dashboard-header {
        flex-direction: column;
        align-items: flex-start;
      }

      .table-header, .table-row {
        grid-template-columns: 60px 1fr 100px 90px 90px;
        gap: 8px;
        font-size: 12px;
      }

      .stats-grid {
        grid-template-columns: repeat(2, 1fr);
      }
    }

    @media (max-width: 640px) {
      .table-header, .table-row {
        grid-template-columns: 50px 1fr;
        gap: 12px;
      }
      
      .table-header span:nth-child(3),
      .table-header span:nth-child(4),
      .table-header span:nth-child(5),
      .table-row span:nth-child(3),
      .table-row span:nth-child(4),
      .table-row span:nth-child(5) {
        display: none;
      }
    }
  `]
})
export class DashboardComponent implements OnInit {
  private authService = inject(AuthService);
  private solicitudService = inject(SolicitudService);
  
  solicitudes: Solicitud[] = [];
  loading = false;
  
  get userNombre(): string {
    return this.authService.session()?.user.nombre || 'Usuario';
  }
  
  get userCedula(): string {
    return this.authService.session()?.user.cedula || '';
  }
  
  get userInitial(): string {
    return this.userNombre.charAt(0).toUpperCase();
  }
  
  get rolNombre(): string {
    const role = this.authService.session()?.role;
    if (role === 'ADMINISTRADOR') return 'Administrador';
    if (role === 'GESTOR_SOLICITUDES') return 'Gestor de Solicitudes';
    return 'Estudiante';
  }
  
  get rolClass(): string {
    const role = this.authService.session()?.role;
    if (role === 'ADMINISTRADOR') return 'admin';
    if (role === 'GESTOR_SOLICITUDES') return 'gestor';
    return 'estudiante';
  }
  
  get rolIcon(): string {
    const role = this.authService.session()?.role;
    if (role === 'ADMINISTRADOR') return '👑';
    if (role === 'GESTOR_SOLICITUDES') return '📋';
    return '🎓';
  }
  
  get totalSolicitudes(): number {
    return this.solicitudes.length;
  }
  
  get solicitudesActivas(): number {
    return this.solicitudes.filter(s => s.estadoSolicitud !== 'CERRADA').length;
  }
  
  get solicitudesCriticas(): number {
    return this.solicitudes.filter(s => s.tipoPrioridad === 'CRITICA').length;
  }
  
  get solicitudesCerradas(): number {
    return this.solicitudes.filter(s => s.estadoSolicitud === 'CERRADA').length;
  }
  
  get solicitudesRecientes(): Solicitud[] {
    return [...this.solicitudes]
      .sort((a, b) => new Date(b.fechaRegistro).getTime() - new Date(a.fechaRegistro).getTime())
      .slice(0, 5);
  }
  
  getTipoLabel(value: string | null | undefined): string {
    if (!value) return 'Sin dato';
    const labels: Record<string, string> = {
      'REGISTRO_ASIGNATURAS': 'Registro de asignaturas',
      'HOMOLOGACION': 'Homologación',
      'CANCELACION_ASIGNATURAS': 'Cancelación de asignaturas',
      'SOLICITUD_CUPO': 'Solicitud de cupo',
      'CONSULTA_ACADEMICA': 'Consulta académica'
    };
    return labels[value] || value;
  }
  
  getEstadoLabel(estado: string | null | undefined): string {
    if (!estado) return 'Sin dato';
    const labels: Record<string, string> = {
      'REGISTRADA': 'Registrada',
      'CLASIFICADA': 'Clasificada',
      'EN_ATENCION': 'En atención',
      'ATENDIDA': 'Atendida',
      'CERRADA': 'Cerrada'
    };
    return labels[estado] || estado;
  }
  
  getPrioridadLabel(prioridad: string | null | undefined): string {
    if (!prioridad) return 'Sin prioridad';
    const labels: Record<string, string> = {
      'BAJA': 'Baja',
      'MEDIA': 'Media',
      'ALTA': 'Alta',
      'CRITICA': 'Crítica'
    };
    return labels[prioridad] || prioridad;
  }
  
  getEstadoClass(estado: string | null | undefined): string {
    if (!estado) return 'status-registrada';
    const classes: Record<string, string> = {
      'REGISTRADA': 'status-registrada',
      'CLASIFICADA': 'status-clasificada',
      'EN_ATENCION': 'status-en_atencion',
      'ATENDIDA': 'status-atendida',
      'CERRADA': 'status-cerrada'
    };
    return classes[estado] || 'status-registrada';
  }
  
  getPrioridadClass(prioridad: string | null | undefined): string {
    if (!prioridad) return 'priority-baja';
    const classes: Record<string, string> = {
      'BAJA': 'priority-baja',
      'MEDIA': 'priority-media',
      'ALTA': 'priority-alta',
      'CRITICA': 'priority-critica'
    };
    return classes[prioridad] || 'priority-baja';
  }
  
  formatDate(dateStr: string): string {
    if (!dateStr) return 'Sin fecha';
    return new Date(dateStr).toLocaleDateString('es-CO');
  }
  
  async ngOnInit(): Promise<void> {
    await this.cargarSolicitudes();
  }
  
  async cargarSolicitudes(): Promise<void> {
    this.loading = true;
    try {
      const filtros = { estadoSolicitud: '', tipoSolicitud: '', prioridad: '', idResponsable: '' };
      this.solicitudes = await this.solicitudService.listar(filtros).toPromise() || [];
    } catch (error) {
      console.error('Error cargando solicitudes:', error);
    } finally {
      this.loading = false;
    }
  }
}