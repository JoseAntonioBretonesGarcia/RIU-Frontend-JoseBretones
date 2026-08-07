import { Component, inject } from '@angular/core';
import { MAT_SNACK_BAR_DATA } from '@angular/material/snack-bar';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-success-snackbar',
  imports: [MatIconModule],
  templateUrl: './success-snackbar.html',
  styleUrl: './success-snackbar.scss',
})
export class SuccessSnackbar {
  message = inject<string>(MAT_SNACK_BAR_DATA);
}
