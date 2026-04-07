// src/pages/main/components/create-project/create-project.component.ts

import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { NgpDialogManager } from 'ng-primitives/dialog';

import { BriefTypesDialog } from '@features/brief-types-dialog';
import { OrderForm } from '@features/order-form';

import { ScrollService } from '@lib/scroll.service';
import { UICallout } from '@ui/blocks';

type TData = {
  title: string;
  text: string;
  from: string;
  estimate: string;
  color: string;
};

@Component({
  selector: 'section-create-project',
  standalone: true,
  imports: [UICallout, OrderForm],
  templateUrl: './create-project.component.html',
  styleUrl: './create-project.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CreateProjectSection {
  private scroll = inject(ScrollService);
  private dialogManager = inject(NgpDialogManager);

  readonly data: TData[] = [
    {
      title: 'Proof of concept',
      text: 'Launch a clickable Web3 interface fast, with clear scope and weekly demos.',
      from: '6.5k',
      estimate: '2-4',
      color: 'aqua-1',
    },
    {
      title: 'Minimal viable product',
      text: 'The sweet spot for real users—modular features, API wiring, and calm UX.',
      from: '10k',
      estimate: '3-5',
      color: 'purple-5',
    },
  ];

  readonly selected = signal<number>(0);
  readonly formData = computed<TData>(() => this.data[this.selected()]);

  openDialog() {
    this.dialogManager.open(BriefTypesDialog);
  }

  goTo(id: string) {
    this.scroll.scrollTo(id);
  }
}
