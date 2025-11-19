// src/app/ui/modal.component.ts
import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-modal',
  standalone: true,
  template: `
  <div class="fixed inset-0 bg-black/40 flex items-center justify-center z-50" role="dialog" aria-modal="true">
    <div class="bg-white dark:bg-gray-800 rounded p-6 w-full max-w-lg">
      <button class="ml-auto mb-2" aria-label="Close" (click)="close.emit(false)">✕</button>
      <ng-content></ng-content>
    </div>
  </div>
  `
})
export class ModalComponent {
  @Input() model:any;
  @Output() close = new EventEmitter<boolean>();
}
