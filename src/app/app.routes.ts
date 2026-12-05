import { Routes } from '@angular/router';
import { HomeComponent } from './views/home/home.component';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Jorge Villagra | Desarrollador' },
  {
    path: 'proyectos',
    loadComponent: () => import('./views/projects/projects.component').then((m) => m.ProjectsComponent),
    title: 'Proyectos | Jorge Villagra',
  },
  { path: '**', redirectTo: '' },
];
