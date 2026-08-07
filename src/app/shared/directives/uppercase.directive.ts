import { Directive, ElementRef, inject } from '@angular/core';

@Directive({
  selector: '[appUppercase]',
  host: {
    '(input)': 'onInput()',
  },
})
export class UppercaseDirective {
  private el = inject(ElementRef<HTMLInputElement>);

  onInput(): void {
    const input = this.el.nativeElement;
    input.value = input.value.toUpperCase();
  }
}
