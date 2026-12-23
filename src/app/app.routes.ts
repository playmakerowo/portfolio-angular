/**
 * Rutas de la app (hash routing, ver app.config.ts). El sitio es una sola página: la home
 * contiene todas las secciones y la navegación entre ellas usa fragmentos (#proyectos, etc.).
 */
import { inject } from '@angular/core';
import { Router, Routes } from '@angular/router';
import { HomeComponent } from './views/home/home.component';

/** Tabla de rutas: home, redirección heredada `/proyectos` → `/#proyectos` y comodín a la home. */
export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Jorge Villagra | Desarrollador web y móvil' },
  // Los proyectos viven en la home; se conserva la ruta antigua para enlaces existentes.
  { path: 'proyectos', redirectTo: () => inject(Router).createUrlTree(['/'], { fragment: 'proyectos' }) },
  { path: '**', redirectTo: '' },
];
