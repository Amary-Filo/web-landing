// src/features/contact-dialog/model/contact-dialog.factory.ts

import { inject } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import {
  contactByTypeValidator,
  DataCollectorService,
  FormFactoryResult,
  markFormFresh,
} from '@lib/form';

import {
  ContactDialogInit,
  ContactDialogControls,
  ContactDialogType,
  ContactDialogContactType,
} from './contact-dialog.types';

export function createContactDialog(
  init: ContactDialogInit,
): FormFactoryResult<ContactDialogControls> {
  const dataCollector = inject(DataCollectorService);

  const form = new FormGroup<ContactDialogControls>({
    type: new FormControl<ContactDialogType>(init.type, {
      nonNullable: true,
      validators: [Validators.required],
    }),
    name: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(2)],
    }),
    formatContact: new FormControl<ContactDialogContactType>(init.formatContact, {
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
    price: new FormControl<string>(''),
    estimate: new FormControl<string>(''),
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
      price: '',
      estimate: '',
      meta: dataCollector.getMetaFormGroup().getRawValue(),
    });
    markFormFresh(form);
  };

  return { form, resetDefaults };
}
