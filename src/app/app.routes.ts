// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { AppComponent } from './app.component';
import { CardGridPageComponent } from './pages/card-grid-page/card-grid-page.component';

export const routes: Routes = [
  { path: '', component: CardGridPageComponent },
  { path: '**', redirectTo: '' }
];
