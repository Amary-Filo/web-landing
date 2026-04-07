// src/pages/cookie-policy/cookie-policy.page.ts

import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'page-cookie-policy',
  standalone: true,
  templateUrl: './cookie-policy.page.html',
  styleUrl: './cookie-policy.page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CookiePolicyPage {}
