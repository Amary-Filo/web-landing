// src/widgets/footer/footer.component.ts

import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { UIIcon } from '@ui/kit';
import { UICallout } from '@ui/blocks';

@Component({
  selector: 'widget-footer',
  standalone: true,
  imports: [UICallout, UIIcon, RouterLink],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WidgetFooter {}
