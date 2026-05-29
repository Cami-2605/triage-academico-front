import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastService } from '../../../core/services/toast.service';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="toast-container">
      <div *ngFor="let toast of toasts()" class="toast" [class]="toast.type">
        <button class="toast-close" (click)="closeToast(toast.id)">×</button>
        <strong>{{ toast.title }}</strong>
        <span>{{ toast.message }}</span>
      </div>
    </div>
  `,
  styles: [`
    .toast-container {
      position: fixed;
      bottom: 20px;
      right: 20px;
      z-index: 1000;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .toast {
      position: relative;
      width: 360px;
      padding: 14px 40px 14px 16px;
      background: white;
      border-radius: var(--radius-md);
      border-left: 4px solid var(--primary-blue);
      box-shadow: var(--shadow-md);
      animation: slideIn 0.3s ease;
    }
    .toast.success {
      border-left-color: var(--primary-green);
    }
    .toast.error {
      border-left-color: var(--primary-red);
    }
    .toast strong {
      display: block;
      margin-bottom: 4px;
    }
    .toast span {
      display: block;
      color: var(--text-muted);
      font-size: 13px;
    }
    .toast-close {
      position: absolute;
      top: 8px;
      right: 8px;
      width: 24px;
      height: 24px;
      display: grid;
      place-items: center;
      background: var(--bg-soft);
      border-radius: 50%;
      font-size: 16px;
      cursor: pointer;
      transition: background var(--transition-fast);
    }
    .toast-close:hover {
      background: var(--border-light);
    }
    @keyframes slideIn {
      from {
        transform: translateX(100%);
        opacity: 0;
      }
      to {
        transform: translateX(0);
        opacity: 1;
      }
    }
    @media (max-width: 480px) {
      .toast {
        width: calc(100vw - 40px);
      }
    }
  `]
})
export class ToastComponent {
  private toastService = inject(ToastService);
  toasts = this.toastService.toasts;

  closeToast(id: number): void {
    this.toastService.removeToast(id);
  }
}