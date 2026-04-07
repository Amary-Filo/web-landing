// src/pages/main/components/comparison/comparison.component.ts

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { UIIcon } from '@ui/kit';

@Component({
  selector: 'section-comparison',
  standalone: true,
  imports: [UIIcon],
  templateUrl: './comparison.component.html',
  styleUrl: './comparison.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ComparisonSection {}
