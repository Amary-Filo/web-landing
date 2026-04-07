// src/pages/main/components/hero/hero.component.ts

import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ScrollService } from '@lib/scroll.service';
import { UIButton } from '@ui/kit';

@Component({
  selector: 'section-hero',
  standalone: true,
  imports: [UIButton],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroSection {
  private scroll = inject(ScrollService);

  goTo(id: string) {
    this.scroll.scrollTo(id);
  }
}
