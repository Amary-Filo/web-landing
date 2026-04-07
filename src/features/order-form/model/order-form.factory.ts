// src/features/order-form/model/order-form.factory.ts

import { inject } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import {
  contactByTypeValidator,
  DataCollectorService,
  FormFactoryResult,
  markFormFresh,
} from '@lib/form';

import { OrderFormControls, OrderFormInit, ContactType, OrderFormType } from './order-form.types';

export function createOrderForm(init: OrderFormInit): FormFactoryResult<OrderFormControls> {
  const dataCollector = inject(DataCollectorService);

  const form = new FormGroup<OrderFormControls>({
    type: new FormControl<OrderFormType>(init.type, {
      nonNullable: true,
      validators: [Validators.required],
    }),
    name: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(2)],
    }),
    formatContact: new FormControl<ContactType>(init.formatContact, {
      nonNullable: true,
      validators: [Validators.required],
    }),
    contact: new FormControl<string>('', {
      nonNullable: true,
      validators: [contactByTypeValidator()],
    }),
    message: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(2000)],
    }),
    meta: dataCollector.getMetaFormGroup(),
  });

  form.controls.formatContact.valueChanges.subscribe(() => {
    form.controls.contact.updateValueAndValidity({ onlySelf: true });
  });

  const resetDefaults = () => {
    form.reset({
      type: init.type,
      name: '',
      formatContact: init.formatContact,
      contact: '',
      message: '',
      meta: dataCollector.getMetaFormGroup().getRawValue(),
    });
    markFormFresh(form);
  };

  return { form, resetDefaults };
}
