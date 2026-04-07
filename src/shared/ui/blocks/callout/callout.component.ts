import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'ui-callout',
  standalone: true,
  templateUrl: './callout.component.html',
  styleUrl: './callout.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UICallout {
  text = input<string>();
}
