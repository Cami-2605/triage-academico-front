import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { SolicitudService } from '../../core/services/solicitud.service';
import { AuthService } from '../../core/services/auth.service';
import { ToastService } from '../../core/services/toast.service';
import { CrearSolicitudDTO } from '../../core/models/solicitud.model';

@Component({
  selector: 'app-nueva-solicitud',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="nueva-solicitud-container">
      <div class="form-card">
        <h1>Nueva Solicitud</h1>
        <p>Complete el formulario para crear una nueva solicitud académica.</p>
        
        <div *ngIf="error" class="error-message">
          {{ error }}
        </div>
        
        <form (ngSubmit)="crearSolicitud()">
          <div class="form-group">
            <label>Tipo de solicitud *</label>
            <select class="form-control" [(ngModel)]="solicitud.tipoSolicitud" name="tipoSolicitud" required>
              <option value="">Seleccione un tipo</option>
              <option value="REGISTRO_ASIGNATURAS">Registro de asignaturas</option>
              <option value="HOMOLOGACION">Homologación</option>
              <option value="CANCELACION_ASIGNATURAS">Cancelación de asignaturas</option>
              <option value="SOLICITUD_CUPO">Solicitud de cupo</option>
              <option value="CONSULTA_ACADEMICA">Consulta académica</option>
            </select>
          </div>
          
          <div class="form-group">
            <label>Canal de origen *</label>
            <select class="form-control" [(ngModel)]="solicitud.canalOrigen" name="canalOrigen" required>
              <option value="CSU">CSU</option>
              <option value="CORREO">Correo</option>
              <option value="SAC">SAC</option>
              <option value="TELEFONICO">Telefónico</option>
            </select>
          </div>
          
          <div class="form-group">
            <label>Descripción *</label>
            <textarea class="form-control" rows="6" [(ngModel)]="solicitud.descripcion" 
                      name="descripcion" required minlength="10" maxlength="2000"
                      placeholder="Describa detalladamente su solicitud..."></textarea>
            <small>{{ solicitud.descripcion.length }}/2000 caracteres</small>
          </div>
          
          <div class="form-actions">
            <button type="button" class="btn btn-secondary" (click)="cancelar()">Cancelar</button>
            <button type="submit" class="btn btn-primary" [disabled]="loading">
              {{ loading ? 'Creando...' : 'Crear Solicitud' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .nueva-solicitud-container {
      padding: 24px;
      max-width: 800px;
      margin: 0 auto;
    }
    
    .form-card {
      background: white;
      border-radius: var(--radius-md);
      border: 1px solid var(--border-light);
      padding: 32px;
    }
    
    .form-card h1 {
      margin-bottom: 8px;
      color: var(--primary-navy);
    }
    
    .form-card p {
      color: var(--text-muted);
      margin-bottom: 32px;
    }
    
    .error-message {
      background: var(--state-red-soft);
      color: var(--primary-red);
      padding: 12px;
      border-radius: var(--radius-md);
      margin-bottom: 20px;
    }
    
    .form-group {
      margin-bottom: 24px;
    }
    
    .form-group label {
      display: block;
      margin-bottom: 8px;
      font-weight: 600;
      color: var(--text-primary);
    }
    
    .form-control {
      width: 100%;
      padding: 12px;
      border: 1px solid var(--border-light);
      border-radius: var(--radius-md);
      font-size: 14px;
      transition: all var(--transition-fast);
    }
    
    .form-control:focus {
      outline: none;
      border-color: var(--primary-blue);
      box-shadow: 0 0 0 3px rgba(15, 111, 179, 0.1);
    }
    
    textarea.form-control {
      resize: vertical;
      font-family: inherit;
    }
    
    .form-group small {
      display: block;
      margin-top: 6px;
      color: var(--text-muted);
      font-size: 12px;
    }
    
    .form-actions {
      display: flex;
      justify-content: flex-end;
      gap: 16px;
      margin-top: 32px;
    }
    
    .btn {
      padding: 12px 24px;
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
    
    .btn-primary:hover:not(:disabled) {
      background: var(--primary-blue-dark);
      transform: translateY(-1px);
    }
    
    .btn-secondary {
      background: var(--bg-soft);
      color: var(--text-primary);
      border: 1px solid var(--border-light);
    }
    
    .btn-secondary:hover {
      background: var(--bg-strong);
    }
    
    .btn-primary:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }
    
    @media (max-width: 640px) {
      .form-card {
        padding: 20px;
      }
      
      .form-actions {
        flex-direction: column;
      }
      
      .form-actions button {
        width: 100%;
      }
    }
  `]
})
export class NuevaSolicitudComponent {
  private solicitudService = inject(SolicitudService);
  private authService = inject(AuthService);
  private router = inject(Router);
  private toast = inject(ToastService);
  
  solicitud: CrearSolicitudDTO = {
    tipoSolicitud: '',
    canalOrigen: 'SAC',
    descripcion: ''
  };
  
  loading = false;
  error = '';
  
  get isAuthenticated(): boolean {
    return this.authService.isAuthenticated();
  }
  
  async crearSolicitud(): Promise<void> {
    if (!this.solicitud.tipoSolicitud) {
      this.error = 'Seleccione un tipo de solicitud';
      return;
    }
    
    if (!this.solicitud.descripcion || this.solicitud.descripcion.length < 10) {
      this.error = 'La descripción debe tener al menos 10 caracteres';
      return;
    }
    
    this.error = '';
    this.loading = true;
    
    try {
      const creada = await this.solicitudService.crear(this.solicitud).toPromise();
      this.toast.success('Éxito', `Solicitud #${creada?.id} creada correctamente`);
      this.router.navigate(['/solicitudes']);
    } catch (error) {
      this.error = 'No se pudo crear la solicitud. Verifique su conexión.';
      this.toast.error('Error', 'No se pudo crear la solicitud');
      console.error(error);
    } finally {
      this.loading = false;
    }
  }
  
  cancelar(): void {
    this.router.navigate(['/dashboard']);
  }
}