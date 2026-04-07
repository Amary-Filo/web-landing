// src/pages/legal-notice/legal-notice.page.ts

import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'page-legal-notice',
  standalone: true,
  templateUrl: './legal-notice.page.html',
  styleUrl: './legal-notice.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LegalNoticePage {}
