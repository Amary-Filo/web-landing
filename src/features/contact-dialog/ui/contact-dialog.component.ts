// src/features/contact-dialog/ui/contact-dialog.component.ts

import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed } from '@angular/core';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { injectDialogRef, NgpDialog, NgpDialogOverlay } from 'ng-primitives/dialog';

import { BaseFormModel } from '@lib/form';
import { UIInput, UITextarea, UIRadioGroup, UIRadioItem, UIIcon } from '@ui/kit';

import { createContactDialog } from '../model/contact-dialog.factory';
import { ContactDialogControls } from '../model/contact-dialog.types';

@Component({
  selector: 'ui-dialog-talk',
  standalone: true,
  imports: [
    NgpDialog,
    NgpDialogOverlay,
    ReactiveFormsModule,
    FormsModule,
    CommonModule,
    UIInput,
    UITextarea,
    UIRadioGroup,
    UIRadioItem,
    UIIcon,
    RouterLink,
  ],
  templateUrl: './contact-dialog.component.html',
  styleUrl: './contact-dialog.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactDialog extends BaseFormModel<ContactDialogControls> {
  protected readonly dialogRef = injectDialogRef<string>();

  protected override formFactory = computed(() =>
    createContactDialog({
      type: 'letstalk',
      formatContact: 'telegram',
    }),
  )();

  close() {
    this.dialogRef.close();
  }
}
