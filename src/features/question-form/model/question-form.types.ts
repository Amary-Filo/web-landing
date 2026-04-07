// src/features/question-form/model/question-form.types.ts

import { FormControl } from '@angular/forms';
import { FormMetaGroup } from '@lib/form';

export type QuestionFormType = 'question';

export interface QuestionFormControls {
  type: FormControl<QuestionFormType>;
  name: FormControl<string>;
  contact: FormControl<string>;
  message: FormControl<string>;
  meta: FormMetaGroup;
}

export type QuestionFormInit = {
  type: QuestionFormType;
};
