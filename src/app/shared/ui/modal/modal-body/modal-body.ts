import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-modal-body',
  styleUrl: './modal-body.scss',
  templateUrl: './modal-body.html',
  host: {
    class: 'block flex-1 min-h-0 overflow-y-auto',
  },
})
export class ModalBody {}
