// src/app/pages/card-grid-page.component.ts
import { Component, OnInit, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormControl } from '@angular/forms';
import { CdkDragDrop, DragDropModule, moveItemInArray } from '@angular/cdk/drag-drop';
import { firstValueFrom } from 'rxjs';

import { ModalComponent } from '../../ui/modal/modal.component';
import { CardComponent } from '../../ui/card/card.component';

interface Card {
  id?: number;
  title: string;
  description: string;
  status: 'todo' | 'inprogress' | 'done';
}

@Component({
  selector: 'page-card-grid',
  standalone: true,
  imports: [
    CommonModule,
    CardComponent,
    FormsModule,
    ReactiveFormsModule,
    DragDropModule,
    ModalComponent
  ],
  template: `
    <!-- Search / Filter / Sort -->
    <div class="mb-4 flex gap-3">
      <input class="border p-2 rounded flex-1" placeholder="Search" [formControl]="searchCtrl"/>

      <select class="border p-2 rounded" [formControl]="statusCtrl">
        <option value="">All</option>
        <option value="todo">To Do</option>
        <option value="inprogress">In Progress</option>
        <option value="done">Done</option>
      </select>

      <select class="border p-2 rounded" [formControl]="sortCtrl">
        <option value="id">Sort: ID</option>
        <option value="title">Sort: Title</option>
      </select>

      <button class="px-3 py-2 rounded card-action" (click)="openCreate()">New</button>
    </div>

    <!-- Card Grid -->
    <div class="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
      <ng-container *ngFor="let c of pagedCards()">
        <div cdkDrag (dblclick)="openEdit(c)">
          <app-card
            [card]="c"
            (deleteCard)="deleteCard($event)"
            (saveInline)="saveInline($event)"
            (openEdit)="openEdit($event)">
          </app-card>
        </div>
      </ng-container>
    </div>

    <!-- Pagination -->
    <div class="mt-4 flex justify-between items-center">
      <div>Page {{ page() }} / {{ pages }}</div>

      <div class="flex gap-2">
        <button class="px-2 py-1 border rounded"
          (click)="prev()"
          [disabled]="page() === 1">Prev</button>

        <button class="px-2 py-1 border rounded"
          (click)="next()"
          [disabled]="page() === pages">Next</button>
      </div>
    </div>

    <!-- Modal -->
    <app-modal
      *ngIf="modalOpen()"
      [model]="editing()"
      (close)="closeModal($event)">

      <form (ngSubmit)="saveModal()">
        <label class="block mb-2">Title
          <input class="w-full border p-2 rounded" [(ngModel)]="editing()!.title" name="title"/>
        </label>

        <label class="block mb-2">Description
          <textarea class="w-full border p-2 rounded"
            [(ngModel)]="editing()!.description"
            name="description">
          </textarea>
        </label>

        <div class="flex gap-2 justify-end">
          <button class="px-3 py-2 rounded" type="button" (click)="closeModal(false)">Cancel</button>
          <button class="card-action" type="submit">Save</button>
        </div>
      </form>
    </app-modal>
  `
})
export class CardGridPageComponent implements OnInit {
  http = inject(HttpClient);

  // Signals
  cards = signal<Card[]>([]);
  page = signal(1);
  pageSize = 6;
  pages = 1;

  searchCtrl = new FormControl('');
  statusCtrl = new FormControl('');
  sortCtrl = new FormControl('id');

  modalOpen = signal(false);
  editing = signal<Card | null>(null);

  ngOnInit() {
    this.fetch();

    // Reactive filters
    this.searchCtrl.valueChanges.subscribe(() => { this.page.set(1); this.computePages(); });
    this.statusCtrl.valueChanges.subscribe(() => { this.page.set(1); this.computePages(); });
    this.sortCtrl.valueChanges.subscribe(() => { this.applySort(); });
  }

  async fetch() {
    const res = await firstValueFrom(this.http.get<Card[]>('http://localhost:3000/cards'));
    this.cards.set(res || []);
    this.computePages();
  }

  computePages() {
    const count = this.filtered().length;
    this.pages = Math.max(1, Math.ceil(count / this.pageSize));
  }

  filtered() {
    const s = (this.searchCtrl.value || '').toLowerCase();
    const status = this.statusCtrl.value;

    return this.cards().filter(c =>
      (!status || c.status === status) &&
      (!s || c.title.toLowerCase().includes(s) || c.description.toLowerCase().includes(s))
    );
  }

  applySort() {
    const key = this.sortCtrl.value || 'id';
    const sorted = [...this.filtered()].sort((a: any, b: any) =>
      a[key] > b[key] ? 1 : -1
    );

    this.cards.set(sorted);
    this.computePages();
  }

  pagedCards() {
    const arr = this.filtered();
    this.pages = Math.max(1, Math.ceil(arr.length / this.pageSize));

    const start = (this.page() - 1) * this.pageSize;
    return arr.slice(start, start + this.pageSize);
  }

  next() { if (this.page() < this.pages) this.page.set(this.page() + 1); }
  prev() { if (this.page() > 1) this.page.set(this.page() - 1); }

  openCreate() {
    this.editing.set({ title: '', description: '', status: 'todo' });
    this.modalOpen.set(true);
  }

  openEdit(card: Card) {
    this.editing.set({ ...card }); // clone to avoid mutation
    this.modalOpen.set(true);
  }

  closeModal(save: boolean) {
    if (!save) {
      this.modalOpen.set(false);
      this.editing.set(null);
      return;
    }
    this.saveModal();
  }

  async saveModal() {
    const e = this.editing();
    if (!e) return;

    if (e.id) {
      await firstValueFrom(this.http.put(`http://localhost:3000/cards/${e.id}`, e));
    } else {
      const created: any = await firstValueFrom(this.http.post('http://localhost:3000/cards', e));
      e.id = created.id;
    }

    await this.fetch();
    this.modalOpen.set(false);
    this.editing.set(null);
  }

  async deleteCard(card: Card) {
    if (!card.id) return;
    await firstValueFrom(this.http.delete(`http://localhost:3000/cards/${card.id}`));
    await this.fetch();
  }

  async saveInline(updated: Card) {
    if (!updated.id) return;
    await firstValueFrom(this.http.put(`http://localhost:3000/cards/${updated.id}`, updated));
    await this.fetch();
  }
}
