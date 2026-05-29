import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'truncate' })
export class TruncatePipe implements PipeTransform {
  transform(value: string | null | undefined, length: number = 86): string {
    if (!value) return '';
    return value.length > length ? `${value.slice(0, length - 1)}...` : value;
  }
}