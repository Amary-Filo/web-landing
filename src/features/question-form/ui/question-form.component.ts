// src/features/question-form/ui/question-form.component.ts

import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

import { BaseFormModel } from '@lib/form';
import { ScrollService } from '@lib/scroll.service';
import { UIIcon, UIInput, UITextarea } from '@ui/kit';

import { QuestionFormControls } from '../model/question-form.types';
import { createQuestionForm } from '../model/question-form.factory';

@Component({
  selector: 'question-form',
  standalone: true,
  templateUrl: './question-form.component.html',
  styleUrl: './question-form.component.scss',
  imports: [
    ReactiveFormsModule,
    FormsModule,
    CommonModule,
    UIInput,
    UITextarea,
    UIIcon,
    RouterLink,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QuestionForm extends BaseFormModel<QuestionFormControls> {
  readonly scroll = inject(ScrollService);

  protected override formFactory = computed(() => createQuestionForm({ type: 'question' }))();

  goTo(id: string) {
    this.scroll.scrollTo(id);
  }
}
