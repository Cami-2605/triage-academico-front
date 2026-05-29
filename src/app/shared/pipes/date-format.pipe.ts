import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'dateFormat' })
export class DateFormatPipe implements PipeTransform {
  transform(value: string | null | undefined, format: 'datetime' | 'date' = 'datetime'): string {
    if (!value) return 'Sin fecha';
    
    const date = new Date(value);
    if (format === 'date') {
      return new Intl.DateTimeFormat('es-CO', { dateStyle: 'medium' }).format(date);
    }
    return new Intl.DateTimeFormat('es-CO', { dateStyle: 'medium', timeStyle: 'short' }).format(date);
  }
}