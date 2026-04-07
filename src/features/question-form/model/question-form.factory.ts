// src/features/question-form/model/question-form.factory.ts

import { inject } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

import {
  contactByTypeValidator,
  DataCollectorService,
  FormFactoryResult,
  markFormFresh,
} from '@lib/form';

import { QuestionFormControls, QuestionFormInit, QuestionFormType } from './question-form.types';

export function createQuestionForm(
  init: QuestionFormInit,
): FormFactoryResult<QuestionFormControls> {
  const dataCollector = inject(DataCollectorService);

  const form = new FormGroup<QuestionFormControls>({
    type: new FormControl<QuestionFormType>(init.type, {
      nonNullable: true,
      validators: [Validators.required],
    }),
    name: new FormControl<string>('', {
      nonNullable: true,
      validators: [Validators.required, Validators.minLength(2)],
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

  const resetDefaults = () => {
    form.reset({
      type: init.type,
      name: '',
      contact: '',
      message: '',
      meta: dataCollector.getMetaFormGroup().getRawValue(),
    });
    markFormFresh(form);
  };

  return { form, resetDefaults };
}
