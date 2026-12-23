/**
 * Configuración global de la app (providers), consumida por `bootstrapApplication` en main.ts.
 */
import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, withHashLocation, withInMemoryScrolling, withRouterConfig, withViewTransitions } from '@angular/router';

import { routes } from './app.routes';

/**
 * Providers: detección de cambios con zone.js y router con hash, scroll a anclas y View Transitions
 * (animación desactivada con prefers-reduced-motion en styles.scss).
 */
export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection(),
    provideRouter(
      routes,
      // Hash: permite recargar cualquier ruta en un hosting estático como GitHub Pages.
      withHashLocation(),
      withInMemoryScrolling({ scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled' }),
      // 'reload' re-dispara el scroll al fragmento (#proyectos) aunque la URL no cambie.
      withRouterConfig({ onSameUrlNavigation: 'reload' }),
      withViewTransitions(),
    ),
  ],
};
