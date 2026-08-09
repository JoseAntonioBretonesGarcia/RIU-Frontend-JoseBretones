import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { form, FormField } from '@angular/forms/signals';
import { MatInputModule } from '@angular/material/input';

import { UppercaseDirective } from './uppercase.directive';

@Component({
  imports: [UppercaseDirective, FormField, MatInputModule],
  template: `<input matInput [formField]="testForm.name" appUppercase />`,
})
class TestHost {
  model = signal({ name: '' });
  testForm = form(this.model, () => {});
}

describe('UppercaseDirective', () => {
  let fixture: ComponentFixture<TestHost>;
  let host: TestHost;
  let input: HTMLInputElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestHost],
    }).compileComponents();

    fixture = TestBed.createComponent(TestHost);
    host = fixture.componentInstance;
    fixture.detectChanges();
    input = fixture.nativeElement.querySelector('input');
  });

  it('should uppercase the input value in the DOM as the user types', () => {
    input.value = 'spiderman';
    input.dispatchEvent(new Event('input'));

    expect(input.value).toBe('SPIDERMAN');
  });

  // Signal Forms does not capture the 'input' event's value at the instant it fires:
  // it rereads `input.value` directly from the DOM when it processes the event. That's why,
  // even though the directive mutates the input's value within the same event, the model
  // never desyncs (unlike classic Reactive Forms with ControlValueAccessor, which WOULD
  // capture the pre-transformation value).
  it('should keep the Signal Forms model in sync with the transformed DOM value', () => {
    input.value = 'spiderman';
    input.dispatchEvent(new Event('input'));

    expect(host.model().name).toBe('SPIDERMAN');
  });
});
