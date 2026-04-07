// src/features/contact-dialog/model/contact-dialog.types.ts

import { FormControl } from '@angular/forms';
import { OrderFormControls } from '@features/order-form/model/order-form.types';

export type ContactDialogContactType = 'telegram' | 'email';
export type ContactDialogType = 'brief' | 'letstalk';

export interface ContactDialogControls extends OrderFormControls {
  price: FormControl<string | null>;
  estimate: FormControl<string | null>;
}

export type ContactDialogInit = {
  type: ContactDialogType;
  formatContact: ContactDialogContactType;
};
