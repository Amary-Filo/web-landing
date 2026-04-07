import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ControlValueAccessor } from '@angular/forms';
import { injectRadioGroupState, NgpRadioGroup } from 'ng-primitives/radio';
import { ChangeFn, provideValueAccessor, TouchedFn } from 'ng-primitives/utils';

@Component({
  selector: 'ui-radio-group',
  standalone: true,
  hostDirectives: [
    {
      directive: NgpRadioGroup,
      inputs: [
        'ngpRadioGroupValue:value',
        'ngpRadioGroupDisabled:disabled',
        'ngpRadioGroupOrientation:orientation',
      ],
      outputs: ['ngpRadioGroupValueChange:valueChange'],
    },
  ],
  providers: [provideValueAccessor(UIRadioGroup)],
  template: ` <ng-content /> `,
  styles: `
    :host {
      display: grid;
      grid-template-columns: 1fr 1fr;
      min-height: 42px;
      border: 1px solid #29293f;
      border-radius: 10px;
      overflow: hidden;
    }
  `,
  host: {
    '(focusout)': 'onTouched?.()',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UIRadioGroup implements ControlValueAccessor {
  protected readonly state = injectRadioGroupState<string>();
  private onChange?: ChangeFn<string | null>;
  protected onTouched?: TouchedFn;

  constructor() {
    this.state().valueChange.subscribe((value) => this.onChange?.(value));
  }

  writeValue(value: string): void {
    this.state().value.set(value);
  }

  registerOnChange(onChange: ChangeFn<string | null>): void {
    this.onChange = onChange;
  }

  registerOnTouched(onTouched: TouchedFn): void {
    this.onTouched = onTouched;
  }
}
