// src/widgets/header-legal/header-legal.component.ts

import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';

import { UIIcon } from '@shared/ui/kit';
import { HeaderBase } from '@shared/ui/header/model/header-base';

@Component({
  selector: 'widget-header-legal',
  standalone: true,
  imports: [UIIcon, RouterLink],
  templateUrl: './header-legal.component.html',
  styleUrl: './header-legal.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WidgetHeaderLegal extends HeaderBase {
  readonly navItems = [{ link: '/', label: 'Home' }];

  onNavItemClick(): void {
    this.closeMenuOnMobile();
  }
}
