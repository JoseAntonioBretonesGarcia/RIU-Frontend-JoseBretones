import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MAT_SNACK_BAR_DATA } from '@angular/material/snack-bar';

import { SuccessSnackbar } from './success-snackbar';

describe('SuccessSnackbar', () => {
  let component: SuccessSnackbar;
  let fixture: ComponentFixture<SuccessSnackbar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SuccessSnackbar],
      providers: [{ provide: MAT_SNACK_BAR_DATA, useValue: 'Héroe eliminado correctamente' }],
    }).compileComponents();

    fixture = TestBed.createComponent(SuccessSnackbar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('debería mostrar el mensaje recibido', () => {
    expect(fixture.nativeElement.textContent).toContain('Héroe eliminado correctamente');
  });
});
