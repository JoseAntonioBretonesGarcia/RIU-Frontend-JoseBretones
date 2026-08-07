import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UppercaseDirective } from './uppercase.directive';

@Component({
  imports: [UppercaseDirective],
  template: `<input appUppercase />`,
})
class TestHost {}

describe('UppercaseDirective', () => {
  let fixture: ComponentFixture<TestHost>;
  let input: HTMLInputElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestHost],
    }).compileComponents();

    fixture = TestBed.createComponent(TestHost);
    fixture.detectChanges();
    input = fixture.nativeElement.querySelector('input');
  });

  it('should uppercase the input value as the user types', () => {
    input.value = 'spiderman';
    input.dispatchEvent(new Event('input'));

    expect(input.value).toBe('SPIDERMAN');
  });
});
