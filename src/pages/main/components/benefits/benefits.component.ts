// src/pages/main/components/benefits/benefits.component.ts

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { UIIcon } from '@ui/kit';

@Component({
  selector: 'section-benefits',
  standalone: true,
  imports: [UIIcon],
  templateUrl: './benefits.component.html',
  styleUrl: './benefits.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BenefitsSection {}
