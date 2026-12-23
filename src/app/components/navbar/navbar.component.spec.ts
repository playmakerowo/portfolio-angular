import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { NavbarComponent } from './navbar.component';

describe('NavbarComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NavbarComponent],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should render the five section links with fragments', () => {
    const fixture = TestBed.createComponent(NavbarComponent);
    fixture.detectChanges();
    const hrefs = Array.from<HTMLAnchorElement>(fixture.nativeElement.querySelectorAll('nav a'))
      .map((a) => a.getAttribute('href'));
    expect(hrefs).toEqual(['/#inicio', '/#experiencia', '/#sobre-mi', '/#proyectos', '/#contacto']);
  });

  it('should mark only the active section with aria-current="location"', () => {
    const fixture = TestBed.createComponent(NavbarComponent);
    fixture.componentInstance.active.set('sobre-mi');
    fixture.detectChanges();
    const current = fixture.nativeElement.querySelectorAll('nav a[aria-current="location"]');
    expect(current.length).toBe(1);
    expect(current[0].textContent.trim()).toBe('Sobre mí');
  });
});
