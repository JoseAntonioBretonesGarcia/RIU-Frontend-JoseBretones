import { TestBed } from '@angular/core/testing';
import { MatSnackBar } from '@angular/material/snack-bar';

import { NotificationService } from './notification.service';

describe('NotificationService', () => {
  let service: NotificationService;
  let snackBar: MatSnackBar;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(NotificationService);
    snackBar = TestBed.inject(MatSnackBar);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('success debería abrir un snackbar con el mensaje recibido', () => {
    // Arrange
    const openSpy = vi.spyOn(snackBar, 'openFromComponent');

    // Act
    service.success('Héroe eliminado correctamente');

    // Assert
    expect(openSpy).toHaveBeenCalledWith(
      expect.anything(),
      expect.objectContaining({ data: 'Héroe eliminado correctamente' }),
    );
  });
});
