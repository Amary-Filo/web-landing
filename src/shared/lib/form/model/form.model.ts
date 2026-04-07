// src/shared/lib/form/mode/form.model.ts

import { inject, signal } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { FormSubmitService } from '../api/form-submit.service';
import { FormFactoryResult, TControlsMap } from './form.utils';

export abstract class BaseFormModel<T extends TControlsMap<T>> {
  private readonly formSubmit = inject(FormSubmitService);

  readonly isSubmitting = signal(false);
  readonly formSent = signal(false);

  protected abstract formFactory: FormFactoryResult<T>;

  get form(): FormGroup<T> {
    return this.formFactory.form;
  }

  onSubmit(): void {
    this.form.markAllAsTouched();
    if (this.form.invalid) return;

    this.isSubmitting.set(true);

    this.formSubmit.submit(this.form.getRawValue()).subscribe({
      next: () => {
        this.isSubmitting.set(false);
        this.formFactory.resetDefaults();
        this.formSent.set(true);
      },
      error: () => {
        this.isSubmitting.set(false);
        this.formSent.set(false);
      },
    });
  }
}
