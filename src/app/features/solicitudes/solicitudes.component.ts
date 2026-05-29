import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SolicitudService } from '../../core/services/solicitud.service';
import { AuthService } from '../../core/services/auth.service';
import { Solicitud, SolicitudFiltros } from '../../core/models/solicitud.model';

@Component({
  selector: 'app-solicitudes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="solicitudes-container">
      <h1>Solicitudes</h1>
      
      <!-- Filtros -->
      <div class="filters-card">
        <div class="filters-grid">
          <div class="filter-group">
            <label>Estado</label>
            <select class="form-control" [(ngModel)]="filtros.estadoSolicitud">
              <option value="">Todos</option>
              <option value="REGISTRADA">Registrada</option>
              <option value="CLASIFICADA">Clasificada</option>
              <option value="EN_ATENCION">En atención</option>
              <option value="ATENDIDA">Atendida</option>
              <option value="CERRADA">Cerrada</option>
            </select>
          </div>
          
          <div class="filter-group">
            <label>Tipo</label>
            <select class="form-control" [(ngModel)]="filtros.tipoSolicitud">
              <option value="">Todos</option>
              <option value="REGISTRO_ASIGNATURAS">Registro de asignaturas</option>
              <option value="HOMOLOGACION">Homologación</option>
              <option value="CANCELACION_ASIGNATURAS">Cancelación de asignaturas</option>
              <option value="SOLICITUD_CUPO">Solicitud de cupo</option>
              <option value="CONSULTA_ACADEMICA">Consulta académica</option>
            </select>
          </div>
          
          <div class="filter-group">
            <label>Prioridad</label>
            <select class="form-control" [(ngModel)]="filtros.prioridad">
              <option value="">Todos</option>
              <option value="BAJA">Baja</option>
              <option value="MEDIA">Media</option>
              <option value="ALTA">Alta</option>
              <option value="CRITICA">Crítica</option>
            </select>
          </div>
          
          <div class="filter-actions">
            <button class="btn btn-primary" (click)="cargarSolicitudes()">Filtrar</button>
            <button class="btn btn-secondary" (click)="limpiarFiltros()">Limpiar</button>
          </div>
        </div>
      </div>
      
      <!-- Lista de solicitudes -->
      <div class="solicitudes-layout">
        <div class="solicitudes-list">
          <div *ngIf="loading" class="loading">Cargando...</div>
          <div *ngIf="!loading && solicitudes.length === 0" class="empty-state">
            No hay solicitudes para mostrar
          </div>
          
          <div *ngFor="let solicitud of solicitudes" 
               class="solicitud-card"
               [class.selected]="selectedId === solicitud.id"
               (click)="seleccionarSolicitud(solicitud.id)">
            <div class="solicitud-header">
              <strong>#{{ solicitud.id }}</strong>
              <span class="badge" [class]="'badge-' + getEstadoClass(solicitud.estadoSolicitud)">
                {{ getEstadoLabel(solicitud.estadoSolicitud) }}
              </span>
            </div>
            <div class="solicitud-body">
              <div class="solicitud-body">  <p>{{ (solicitud.descripcion || 'Sin descripción').slice(0, 100) }}{{ (solicitud.descripcion && solicitud.descripcion.length > 100) ? '...' : '' }}</p></div>
            </div>
            <div class="solicitud-footer">
              <span>{{ getTipoLabel(solicitud.tipoSolicitud) }}</span>
              <span class="priority-badge" [class]="'priority-' + getPrioridadClass(solicitud.tipoPrioridad)">
                {{ getPrioridadLabel(solicitud.tipoPrioridad) }}
              </span>
            </div>
          </div>
        </div>
        
        <!-- Detalle de solicitud -->
        <div class="solicitud-detalle" *ngIf="selectedSolicitud">
          <div class="detalle-header">
            <h2>Solicitud #{{ selectedSolicitud.id }}</h2>
            <span class="badge" [class]="'badge-' + getEstadoClass(selectedSolicitud.estadoSolicitud)">
              {{ getEstadoLabel(selectedSolicitud.estadoSolicitud) }}
            </span>
          </div>
          
          <div class="detalle-section">
            <label>Descripción</label>
            <p>{{ selectedSolicitud.descripcion || 'Sin descripción' }}</p>
          </div>
          
          <div class="detalle-grid">
            <div class="detalle-item">
              <label>Tipo</label>
              <span>{{ getTipoLabel(selectedSolicitud.tipoSolicitud) }}</span>
            </div>
            <div class="detalle-item">
              <label>Canal</label>
              <span>{{ getCanalLabel(selectedSolicitud.canalOrigen) }}</span>
            </div>
            <div class="detalle-item">
              <label>Solicitante</label>
              <span>{{ selectedSolicitud.solicitanteNombre }}</span>
            </div>
            <div class="detalle-item">
              <label>Responsable</label>
              <span>{{ selectedSolicitud.responsableNombre || 'Sin asignar' }}</span>
            </div>
            <div class="detalle-item">
              <label>Prioridad</label>
              <span class="priority-badge" [class]="'priority-' + getPrioridadClass(selectedSolicitud.tipoPrioridad)">
                {{ getPrioridadLabel(selectedSolicitud.tipoPrioridad) }}
              </span>
            </div>
            <div class="detalle-item">
              <label>Fecha registro</label>
              <span>{{ selectedSolicitud.fechaRegistro | date:'dd/MM/yyyy HH:mm' }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .solicitudes-container {
      padding: 24px;
    }
    
    .solicitudes-container h1 {
      margin-bottom: 24px;
      color: var(--primary-navy);
    }
    
    .filters-card {
      background: white;
      border-radius: var(--radius-md);
      padding: 20px;
      margin-bottom: 24px;
      border: 1px solid var(--border-light);
    }
    
    .filters-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 16px;
      align-items: end;
    }
    
    .filter-group {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    
    .filter-group label {
      font-weight: 600;
      font-size: 13px;
      color: var(--text-muted);
    }
    
    .filter-actions {
      display: flex;
      gap: 12px;
    }
    
    .solicitudes-layout {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 24px;
    }
    
    .solicitudes-list {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    
    .solicitud-card {
      background: white;
      border: 1px solid var(--border-light);
      border-radius: var(--radius-md);
      padding: 16px;
      cursor: pointer;
      transition: all var(--transition-fast);
    }
    
    .solicitud-card:hover {
      transform: translateY(-2px);
      box-shadow: var(--shadow-sm);
    }
    
    .solicitud-card.selected {
      border-color: var(--primary-blue);
      box-shadow: 0 0 0 3px rgba(15, 111, 179, 0.1);
    }
    
    .solicitud-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 12px;
    }
    
    .solicitud-body p {
      color: var(--text-muted);
      margin-bottom: 12px;
      line-height: 1.5;
    }
    
    .solicitud-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 13px;
    }
    
    .solicitud-detalle {
      background: white;
      border: 1px solid var(--border-light);
      border-radius: var(--radius-md);
      padding: 24px;
      position: sticky;
      top: 24px;
      max-height: calc(100vh - 48px);
      overflow-y: auto;
    }
    
    .detalle-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 24px;
      padding-bottom: 16px;
      border-bottom: 1px solid var(--border-light);
    }
    
    .detalle-header h2 {
      font-size: 20px;
      color: var(--primary-navy);
    }
    
    .detalle-section {
      margin-bottom: 20px;
    }
    
    .detalle-section label {
      display: block;
      font-weight: 600;
      margin-bottom: 8px;
      color: var(--text-muted);
      font-size: 13px;
    }
    
    .detalle-section p {
      color: var(--text-primary);
      line-height: 1.6;
    }
    
    .detalle-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 16px;
    }
    
    .detalle-item {
      padding: 12px;
      background: var(--bg-soft);
      border-radius: var(--radius-sm);
    }
    
    .detalle-item label {
      display: block;
      font-size: 11px;
      font-weight: 600;
      color: var(--text-muted);
      margin-bottom: 6px;
      text-transform: uppercase;
    }
    
    .badge {
      display: inline-block;
      padding: 4px 10px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: 600;
    }
    
    .badge-registrada { background: var(--bg-soft); color: var(--text-muted); }
    .badge-clasificada { background: #e5ebff; color: #3151a3; }
    .badge-en_atencion { background: var(--state-amber-soft); color: #8a5000; }
    .badge-atendida { background: var(--state-green-soft); color: var(--primary-green-dark); }
    .badge-cerrada { background: #e9eef1; color: #455866; }
    
    .priority-badge {
      display: inline-block;
      padding: 4px 10px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: 600;
    }
    
    .priority-baja { background: var(--state-green-soft); color: var(--primary-green-dark); }
    .priority-media { background: var(--state-blue-soft); color: var(--primary-blue-dark); }
    .priority-alta { background: var(--state-amber-soft); color: #8a5000; }
    .priority-critica { background: var(--state-red-soft); color: var(--primary-red); }
    
    .loading, .empty-state {
      text-align: center;
      padding: 60px;
      color: var(--text-muted);
    }
    
    .btn {
      padding: 10px 20px;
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
    
    .btn-secondary {
      background: var(--bg-soft);
      color: var(--text-primary);
      border: 1px solid var(--border-light);
    }
    
    .btn-secondary:hover {
      background: var(--bg-strong);
    }
    
    .form-control {
      width: 100%;
      padding: 10px;
      border: 1px solid var(--border-light);
      border-radius: var(--radius-md);
      font-size: 14px;
    }
    
    .form-control:focus {
      outline: none;
      border-color: var(--primary-blue);
    }
    
    @media (max-width: 768px) {
      .solicitudes-layout {
        grid-template-columns: 1fr;
      }
      
      .filters-grid {
        grid-template-columns: 1fr;
      }
      
      .detalle-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
export class SolicitudesComponent implements OnInit {
  private solicitudService = inject(SolicitudService);
  private authService = inject(AuthService);
  
  solicitudes: Solicitud[] = [];
  selectedId: number | null = null;
  selectedSolicitud: Solicitud | null = null;
  loading = false;
  
  filtros: SolicitudFiltros = {
    estadoSolicitud: '',
    tipoSolicitud: '',
    prioridad: '',
    idResponsable: ''
  };
  
  ngOnInit(): void {
    this.cargarSolicitudes();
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
  
  getCanalLabel(canal: string | null | undefined): string {
    if (!canal) return 'Sin dato';
    const labels: Record<string, string> = {
      'CSU': 'CSU',
      'CORREO': 'Correo',
      'SAC': 'SAC',
      'TELEFONICO': 'Telefónico'
    };
    return labels[canal] || canal;
  }
  
  getEstadoClass(estado: string | null | undefined): string {
    if (!estado) return 'registrada';
    return estado.toLowerCase();
  }
  
  getPrioridadClass(prioridad: string | null | undefined): string {
    if (!prioridad) return 'baja';
    return prioridad.toLowerCase();
  }
  
  async cargarSolicitudes(): Promise<void> {
    this.loading = true;
    try {
      const response = await this.solicitudService.listar(this.filtros).toPromise();
      this.solicitudes = response || [];
      if (this.solicitudes.length > 0 && !this.selectedId) {
        this.seleccionarSolicitud(this.solicitudes[0].id);
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      this.loading = false;
    }
  }
  
  limpiarFiltros(): void {
    this.filtros = {
      estadoSolicitud: '',
      tipoSolicitud: '',
      prioridad: '',
      idResponsable: ''
    };
    this.cargarSolicitudes();
  }
  
  async seleccionarSolicitud(id: number): Promise<void> {
    this.selectedId = id;
    try {
      this.selectedSolicitud = await this.solicitudService.obtener(id).toPromise() || null;
    } catch (error) {
      console.error('Error:', error);
    }
  }
}