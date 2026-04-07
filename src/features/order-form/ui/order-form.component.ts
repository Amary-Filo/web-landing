// src/features/order-form/ui/order-from.component.ts

import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { BaseFormModel } from '@shared/lib/form';
import { UITextarea, UIRadioGroup, UIRadioItem, UIIcon, UIInput } from '@ui/kit';

import { createOrderForm } from '../model/order-form.factory';
import { OrderFormControls } from '../model/order-form.types';

@Component({
  selector: 'order-form',
  standalone: true,
  templateUrl: './order-form.component.html',
  styleUrl: './order-form.component.scss',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    RouterLink,
    UIInput,
    UITextarea,
    UIRadioGroup,
    UIRadioItem,
    UIIcon,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class OrderForm extends BaseFormModel<OrderFormControls> {
  readonly gradient = input<string>('blue-5');
  readonly price = input<string>('10000');
  readonly estimate = input<string>('4+');

  protected override formFactory = computed(() =>
    createOrderForm({
      type: 'brief',
      formatContact: 'telegram',
      price: this.price(),
      estimate: this.estimate(),
    }),
  )();
}
