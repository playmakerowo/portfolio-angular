import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';

import { routes } from './app.routes';

describe('routes', () => {
  it('should redirect /proyectos to / with fragment proyectos', async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    const router = TestBed.inject(Router);
    await router.navigateByUrl('/proyectos');
    expect(router.url).toBe('/#proyectos');
    expect(router.parseUrl(router.url).fragment).toBe('proyectos');
  });
});
