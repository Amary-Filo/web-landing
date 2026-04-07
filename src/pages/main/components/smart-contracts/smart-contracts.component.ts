// src/pages/main/components/smart-contracts/smart-contracts.component.ts

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { UIIcon } from '@ui/kit';

@Component({
  selector: 'section-smart-contracts',
  standalone: true,
  imports: [UIIcon],
  templateUrl: './smart-contracts.component.html',
  styleUrl: './smart-contracts.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SmartContractsSection {}
