// src/pages/main/components/stack-tools/stack-tools.component.ts

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { UIIcon } from '@ui/kit';

@Component({
  selector: 'section-stack-tools',
  standalone: true,
  imports: [UIIcon],
  templateUrl: './stack-tools.component.html',
  styleUrl: './stack-tools.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StackToolsSection {}
