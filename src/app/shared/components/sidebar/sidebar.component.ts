import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <aside class="sidebar">
      <div class="sidebar-header">
        <div class="logo">TA</div>
        <div class="brand">
          <strong>Triage Académico</strong>
          <span>Universidad del Quindío</span>
        </div>
      </div>
      
      <nav class="nav-menu">
        <a routerLink="/dashboard" routerLinkActive="active">
          <span>📊</span> Dashboard
        </a>
        <a routerLink="/solicitudes" routerLinkActive="active">
          <span>📋</span> Solicitudes
        </a>
        <a routerLink="/nueva-solicitud" routerLinkActive="active">
          <span>➕</span> Nueva Solicitud
        </a>
        <a *ngIf="isManager" routerLink="/usuarios" routerLinkActive="active">
          <span>👥</span> Usuarios
        </a>
      </nav>
      
      <div class="sidebar-footer">
        <div class="user-info">
          <strong>{{ session?.user?.nombre || 'Usuario' }}</strong>
          <span>{{ session?.user?.cedula || '' }}</span>
        </div>
        <button class="btn-logout" (click)="logout()">
          <span>🚪</span> Cerrar Sesión
        </button>
      </div>
    </aside>
  `,
  styles: [`
    .sidebar {
      width: 280px;
      background: white;
      border-right: 1px solid #d7e4e8;
      display: flex;
      flex-direction: column;
      height: 100vh;
      position: sticky;
      top: 0;
    }
    
    .sidebar-header {
      padding: 24px;
      border-bottom: 1px solid #d7e4e8;
      display: flex;
      align-items: center;
      gap: 12px;
    }
    
    .logo {
      width: 40px;
      height: 40px;
      background: linear-gradient(135deg, #0f6fb3, #119a7b);
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: bold;
      color: white;
    }
    
    .brand strong {
      display: block;
      font-size: 14px;
      color: #0b2f4a;
    }
    
    .brand span {
      font-size: 12px;
      color: #647788;
    }
    
    .nav-menu {
      flex: 1;
      padding: 20px;
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    
    .nav-menu a {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px;
      border-radius: 8px;
      color: #132433;
      text-decoration: none;
      transition: all 0.2s;
    }
    
    .nav-menu a:hover {
      background: #f6fafb;
    }
    
    .nav-menu a.active {
      background: #dceef8;
      color: #0b4e82;
      font-weight: 600;
    }
    
    .sidebar-footer {
      padding: 20px;
      border-top: 1px solid #d7e4e8;
    }
    
    .user-info {
      margin-bottom: 12px;
      padding: 8px;
    }
    
    .user-info strong {
      display: block;
      font-size: 14px;
      color: #0b2f4a;
    }
    
    .user-info span {
      font-size: 12px;
      color: #647788;
    }
    
    .btn-logout {
      width: 100%;
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 10px;
      border: none;
      border-radius: 8px;
      background: #f6fafb;
      cursor: pointer;
      transition: all 0.2s;
    }
    
    .btn-logout:hover {
      background: #e6f2f4;
    }
  `]
})
export class SidebarComponent {
  private authService = inject(AuthService);
  
  session = this.authService.session();
  isManager = this.authService.isManager();
  
  logout(): void {
    this.authService.logout();
  }
}