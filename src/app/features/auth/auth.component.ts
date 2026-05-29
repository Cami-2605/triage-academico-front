import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.css']
})
export class AuthComponent {
  private authService = inject(AuthService);
  private router = inject(Router);
  
  loginModel = { cedula: '', password: '' };
  loading = false;
  error = '';

  async onLogin(): Promise<void> {
    if (!this.loginModel.cedula || !this.loginModel.password) {
      this.error = 'Ingrese cédula y contraseña';
      return;
    }
    
    this.error = '';
    this.loading = true;
    console.log('Intentando login con:', this.loginModel.cedula);
    
    const success = await this.authService.login(this.loginModel.cedula, this.loginModel.password);
    
    this.loading = false;
    
    if (success) {
      console.log('Login exitoso, redirigiendo a dashboard');
      this.router.navigate(['/dashboard']);
    } else {
      this.error = 'Credenciales inválidas. Verifique cédula y contraseña.';
      console.error('Login fallido');
    }
  }

  fillDemo(role: 'admin' | 'gestor' | 'estudiante'): void {
    const demos = {
      admin: { cedula: '1000000001', password: 'admin123' },
      gestor: { cedula: '1000000002', password: 'gestor123' },
      estudiante: { cedula: '1000000003', password: 'estudiante123' }
    };
    this.loginModel.cedula = demos[role].cedula;
    this.loginModel.password = demos[role].password;
    this.onLogin();
  }
}