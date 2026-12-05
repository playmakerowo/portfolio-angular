import { TestBed } from '@angular/core/testing';

import { THEME_STORAGE_KEY, ThemeService } from './theme.service';

describe('ThemeService', () => {
  let systemChange: () => void;
  let system: { matches: boolean };

  const create = (prefersLight: boolean) => {
    system = {
      matches: prefersLight,
      addEventListener: (_: string, listener: () => void) => (systemChange = listener),
      removeEventListener: () => {},
    } as unknown as MediaQueryList;
    spyOn(window, 'matchMedia').and.returnValue(system as MediaQueryList);
    return TestBed.inject(ThemeService);
  };

  beforeEach(() => localStorage.removeItem(THEME_STORAGE_KEY));
  afterEach(() => {
    localStorage.removeItem(THEME_STORAGE_KEY);
    delete document.documentElement.dataset['theme'];
  });

  it('should fall back to the system preference without persisting it', () => {
    expect(create(true).theme()).toBe('light');
    expect(document.documentElement.dataset['theme']).toBe('light');
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBeNull();
  });

  it('should prefer the stored choice over the system', () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'dark');
    expect(create(true).theme()).toBe('dark');
  });

  it('should toggle and persist the choice', () => {
    const service = create(false);
    service.toggle();
    expect(service.theme()).toBe('light');
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('light');
  });

  it('should follow system changes only until the user chooses', () => {
    const service = create(false);
    system.matches = true;
    systemChange();
    expect(service.theme()).toBe('light');

    service.toggle();
    systemChange();
    expect(service.theme()).toBe('dark');
  });
});
