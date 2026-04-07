// src/features/order-form/model/order-form.types.ts

import { FormControl } from '@angular/forms';
import { FormMetaGroup } from '@lib/form';

export type ContactType = 'telegram' | 'email';
export type OrderFormType = 'brief' | 'letstalk';

export interface OrderFormControls {
  type: FormControl<OrderFormType>;
  name: FormControl<string>;
  formatContact: FormControl<ContactType>;
  contact: FormControl<string>;
  message: FormControl<string>;
  meta: FormMetaGroup;
}

export type OrderFormInit = {
  type: OrderFormType;
  formatContact: ContactType;
  price: string | null;
  estimate: string | null;
};
