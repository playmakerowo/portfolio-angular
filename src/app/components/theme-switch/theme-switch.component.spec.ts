import { TestBed } from '@angular/core/testing';

import { THEME_STORAGE_KEY } from '../../core/theme.service';
import { ThemeSwitchComponent } from './theme-switch.component';

describe('ThemeSwitchComponent', () => {
  afterEach(() => {
    localStorage.removeItem(THEME_STORAGE_KEY);
    delete document.documentElement.dataset['theme'];
  });

  it('should expose the theme as a switch, toggle it and persist the choice', () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'dark');
    const fixture = TestBed.createComponent(ThemeSwitchComponent);
    fixture.detectChanges();
    const button: HTMLButtonElement = fixture.nativeElement.querySelector('button');

    expect(button.getAttribute('role')).toBe('switch');
    expect(button.getAttribute('aria-label')).toBe('Tema claro');
    expect(button.getAttribute('aria-checked')).toBe('false');

    button.click();
    fixture.detectChanges();
    expect(button.getAttribute('aria-checked')).toBe('true');
    expect(document.documentElement.dataset['theme']).toBe('light');
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('light');

    button.click();
    fixture.detectChanges();
    expect(button.getAttribute('aria-checked')).toBe('false');
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark');
  });
});
