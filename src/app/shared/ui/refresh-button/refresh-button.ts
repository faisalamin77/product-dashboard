import { Component, input, output } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-refresh-button',
  styleUrl: './refresh-button.scss',
  templateUrl: './refresh-button.html',
})
export class RefreshButton {
  readonly isLoading = input(false);
  readonly label = input('Refresh');
  readonly refresh = output<void>();
}
