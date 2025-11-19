// src/app/app.component.ts
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  template: `
    <div [class.dark]="isDark()" class="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <div class="max-w-6xl mx-auto p-6">
        <header class="flex items-center justify-between mb-6">
          <h1 class="text-2xl font-bold">Card POC — Angular 17 + Tailwind</h1>
          <div class="flex items-center gap-3">
            <button (click)="toggleTheme()" class="px-3 py-2 rounded bg-gray-200 dark:bg-gray-700">Toggle theme</button>
          </div>
        </header>
        <router-outlet></router-outlet>
      </div>
    </div>
  `,
})
export class AppComponent {
  isDark = signal<boolean>(localStorage.getItem('theme') === 'dark');

  toggleTheme() {
    const next = !this.isDark();
    this.isDark.set(next);
    localStorage.setItem('theme', next ? 'dark' : 'light');
  }
}
