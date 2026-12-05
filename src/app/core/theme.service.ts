import { DOCUMENT } from '@angular/common';
import { DestroyRef, Injectable, inject, signal } from '@angular/core';

export type Theme = 'light' | 'dark';

/** La misma clave se lee en el script de index.html (evita el parpadeo al cargar). */
export const THEME_STORAGE_KEY = 'theme';

const BROWSER_COLOR: Record<Theme, string> = { dark: '#050d1f', light: '#eef5ff' };

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly systemLight = window.matchMedia('(prefers-color-scheme: light)');
  private readonly current = signal<Theme>(this.stored() ?? this.system());

  readonly theme = this.current.asReadonly();

  constructor() {
    this.apply(this.current());

    // Mientras el usuario no elija, se sigue el tema del sistema en vivo.
    const onSystemChange = () => {
      if (!this.stored()) this.apply(this.system());
    };
    this.systemLight.addEventListener('change', onSystemChange);
    inject(DestroyRef).onDestroy(() => this.systemLight.removeEventListener('change', onSystemChange));
  }

  toggle(): void {
    const next: Theme = this.current() === 'dark' ? 'light' : 'dark';
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      // Almacenamiento bloqueado: el tema se aplica solo durante esta visita.
    }
    this.apply(next);
  }

  private apply(theme: Theme): void {
    this.current.set(theme);
    this.document.documentElement.dataset['theme'] = theme;
    this.document.querySelector('meta[name="theme-color"]')?.setAttribute('content', BROWSER_COLOR[theme]);
  }

  private stored(): Theme | null {
    try {
      const value = localStorage.getItem(THEME_STORAGE_KEY);
      return value === 'light' || value === 'dark' ? value : null;
    } catch {
      return null;
    }
  }

  private system(): Theme {
    return this.systemLight.matches ? 'light' : 'dark';
  }
}
