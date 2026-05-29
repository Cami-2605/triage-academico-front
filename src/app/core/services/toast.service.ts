import { Injectable, signal } from '@angular/core';

export interface Toast {
  id: number;
  title: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  private toastsSignal = signal<Toast[]>([]);
  toasts = this.toastsSignal.asReadonly();

  private addToast(title: string, message: string, type: Toast['type']): void {
    const id = Date.now();
    const toast = { id, title, message, type };
    this.toastsSignal.update(t => [...t, toast]);
    
    setTimeout(() => this.removeToast(id), 5000);
  }

  removeToast(id: number): void {
    this.toastsSignal.update(t => t.filter(toast => toast.id !== id));
  }

  success(title: string, message: string): void {
    this.addToast(title, message, 'success');
  }

  error(title: string, message: string): void {
    this.addToast(title, message, 'error');
  }

  info(title: string, message: string): void {
    this.addToast(title, message, 'info');
  }
}