import { Component, Input, Output, EventEmitter, OnChanges } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule, NgIf],
  template: `
  <article
      tabindex="0"
      role="article"
      class="card-base card-custom p-4"
      [attr.aria-labelledby]="'title-' + card?.id">

    <div class="flex justify-between items-start">

      <div class="flex-1">

        @if (!editing) {
          <div class="mb-2">
            <h3
              class="text-lg font-semibold"
              [attr.id]="'title-' + card?.id">
              {{ card.title }}
            </h3>

            <p class="text-sm text-gray-600 dark:text-gray-300">
              {{ card.description }}
            </p>
          </div>
        } @else {
          <div class="space-y-2">
            <input
              class="w-full border p-2 rounded"
              [(ngModel)]="editTitle">

            <textarea
              class="w-full border p-2 rounded"
              [(ngModel)]="editDesc">
            </textarea>
          </div>
        }

      </div>

      <div class="ml-4 flex flex-col gap-2">

        <button
          (click)="toggleEdit()"
          [attr.aria-pressed]="editing"
          class="px-2 py-1 border rounded">
          {{ editing ? 'Save' : 'Edit' }}
        </button>

        <button
          (click)="onOpen()"
          class="px-2 py-1 border rounded">
          Open
        </button>

        <button
          (click)="onDelete()"
          class="px-2 py-1 border rounded text-red-600">
          Delete
        </button>

      </div>

    </div>
  </article>
  `
})
export class CardComponent implements OnChanges {
  @Input() card!: { id?: number; title: string; description: string; status?: string };

  @Output() deleteCard = new EventEmitter<any>();
  @Output() saveInline = new EventEmitter<any>();
  @Output() openEdit = new EventEmitter<any>();

  editing = false;
  editTitle = '';
  editDesc = '';

  ngOnChanges() {
    if (this.card) {
      this.editTitle = this.card.title;
      this.editDesc = this.card.description;
    }
  }

  toggleEdit() {
    if (this.editing) {
      this.card.title = this.editTitle;
      this.card.description = this.editDesc;
      this.saveInline.emit(this.card);
    }
    this.editing = !this.editing;
  }

  onDelete() {
    this.deleteCard.emit(this.card);
  }

  onOpen() {
    this.openEdit.emit(this.card);
  }
}
