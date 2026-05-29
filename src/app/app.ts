import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { AuthService } from './core/services/auth.service';
import { SidebarComponent } from './shared/components/sidebar/sidebar.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, SidebarComponent],
  template: `
    <div class="app-container">
      <ng-container *ngIf="isAuthenticated; else authOutlet">
        <app-sidebar></app-sidebar>
        <main class="main-content">
          <router-outlet></router-outlet>
        </main>
      </ng-container>
      <ng-template #authOutlet>
        <router-outlet></router-outlet>
      </ng-template>
    </div>
  `,
  styles: [`
    .app-container {
      display: flex;
      min-height: 100vh;
    }
    .main-content {
      flex: 1;
      background: #edf5f7;
    }
  `]
})
export class AppComponent {
  private authService = inject(AuthService);
  
  get isAuthenticated(): boolean {
    return this.authService.isAuthenticated();
  }
}