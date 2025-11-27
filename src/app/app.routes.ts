import { Routes } from '@angular/router';
import { Part11Component } from './components/part1-1/part1-1.component';
import { Part12Component } from './components/part1-2/part1-2.component';
export const routes: Routes = [
    { path: '', redirectTo: 'posts', pathMatch: 'full' },
    { path: 'posts', component: Part11Component },
    { path: 'users', component: Part12Component },
];
