import { Component, input, output } from '@angular/core';

export type ViewMode = 'grid' | 'list';

@Component({
  selector: 'app-view-toggle',
  imports: [],
  templateUrl: './view-toggle.html',
  styleUrl: './view-toggle.scss',
})
export class ViewToggle {
  readonly viewMode = input.required<ViewMode>();
  readonly viewModeChange = output<ViewMode>();
}
