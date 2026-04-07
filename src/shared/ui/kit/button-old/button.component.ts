// src/shared/ui/kit/button/button.component.ts

import {
  Component,
  computed,
  input,
  booleanAttribute,
  ChangeDetectionStrategy,
} from '@angular/core';
import { NgpButton } from 'ng-primitives/button';

import { UIIcon } from '../icon/icon.component';
import { IconName } from '../icon/types';
import { UISpinner } from '../spinner.component';

export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg' | 'extra-lg';
export type ButtonVariant = 'primary' | 'secondary' | 'outlined' | 'ghost' | 'link';

@Component({
  selector: 'button[ui-button], a[ui-button]',
  standalone: true,
  hostDirectives: [{ directive: NgpButton, inputs: ['disabled'] }],
  imports: [UISpinner, UIIcon],
  templateUrl: './button.component.html',
  styleUrl: './button.component.scss',
  host: {
    '[attr.data-size]': 'size()',
    '[attr.data-variant]': 'variant()',
    '[attr.data-pill]': 'pill() ? "" : null',
    '[attr.data-icon-only]': 'iconOnly() ? "" : null',
    '[attr.data-loading]': 'loading() ? "" : null',
    '[attr.aria-busy]': 'loading() ? "" : null',
    '[attr.data-full]': 'fill() ? "" : null',
    '[attr.data-uppercase]': 'uppercase() ? "" : null',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UIButton {
  readonly pill = input(false, { transform: booleanAttribute });
  readonly uppercase = input(false, { transform: booleanAttribute });
  readonly icon = input<IconName | null>(null);
  readonly iconOnly = input(false, { transform: booleanAttribute });
  readonly fill = input(false, { transform: booleanAttribute });
  readonly loading = input(false);
  readonly size = input<ButtonSize>('md');
  readonly variant = input<ButtonVariant>('primary');

  readonly showLeadingIcon = computed(() => !this.loading() && !!this.icon() && !this.iconOnly());
}
