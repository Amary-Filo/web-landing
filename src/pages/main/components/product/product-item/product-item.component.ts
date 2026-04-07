// src/pages/main/components/product/product-item/product-item.component.ts

import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

import { IProduct } from '../product.component';
import { UIIcon } from '@ui/kit';

@Component({
  selector: 'section-product-item',
  standalone: true,
  imports: [UIIcon],
  templateUrl: './product-item.component.html',
  styleUrl: './product-item.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductItem {
  readonly data = input.required<IProduct>();

  readonly itemColorClass = computed(() => {
    const color = this.data().color;
    return color ? `cl-g-${color}` : '';
  });

  readonly itemImgSrc = computed(() => {
    const imgName = this.data().img;
    return imgName ? `./assets/img/${imgName}` : null;
  });
}
