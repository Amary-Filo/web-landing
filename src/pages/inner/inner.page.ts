// src/pages/inner/inner.page.ts

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { WidgetFooter, WidgetHeaderLegal } from '@widgets';
import { UIArrowLine } from '@ui/blocks';

@Component({
  selector: 'page-inner',
  standalone: true,
  imports: [WidgetFooter, WidgetHeaderLegal, RouterOutlet, UIArrowLine],
  templateUrl: './inner.page.html',
  styleUrl: './inner.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InnerPage {}
