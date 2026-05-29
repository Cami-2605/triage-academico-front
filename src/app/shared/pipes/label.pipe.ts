import { Pipe, PipeTransform } from '@angular/core';
import { LABELS } from '../../core/models/enums';

@Pipe({ name: 'label' })
export class LabelPipe implements PipeTransform {
  transform(value: string | null | undefined): string {
    if (!value) return 'Sin dato';
    return LABELS[value] || value;
  }
}