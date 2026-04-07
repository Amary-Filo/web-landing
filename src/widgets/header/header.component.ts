// src/widgets/header/header.component.ts

import {
  Component,
  AfterViewInit,
  OnDestroy,
  ChangeDetectionStrategy,
  signal,
} from '@angular/core';

import { UIIcon, UIButton } from '@shared/ui/kit';
import { HeaderBase } from '@shared/ui/header/model/header-base';

@Component({
  selector: 'widget-header',
  standalone: true,
  imports: [UIIcon, UIButton],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WidgetHeader extends HeaderBase implements AfterViewInit, OnDestroy {
  private observer?: IntersectionObserver;

  readonly navItems = [
    { id: 'product', label: 'Product' },
    { id: 'about', label: 'About' },
    { id: 'showcases', label: 'Showcase' },
    { id: 'brief', label: 'Brief' },
    { id: 'faq', label: 'FAQ' },
  ];

  readonly activeSection = signal<string>('hero');

  ngAfterViewInit(): void {
    if (typeof window === 'undefined') return;

    this.observer = new IntersectionObserver(
      (entries) => {
        let best: { id: string; ratio: number } | null = null;

        for (const entry of entries) {
          if (!entry.isIntersecting) continue;

          const id = (entry.target as HTMLElement).id;
          if (!id) continue;

          if (!best || entry.intersectionRatio > best.ratio) {
            best = { id, ratio: entry.intersectionRatio };
          }
        }

        if (best) {
          this.activeSection.set(best.id);
        }
      },
      { root: null, threshold: 0.4 },
    );

    for (const item of this.navItems) {
      const el = document.getElementById(item.id);
      if (el) {
        this.observer.observe(el);
      }
    }
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }

  onNavItemClick(id: string): void {
    this.scroll.scrollTo(id);
    this.activeSection.set(id);
    this.closeMenuOnMobile();
  }
}
