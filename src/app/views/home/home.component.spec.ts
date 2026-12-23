import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { PROJECTS } from '../../data/projects.data';
import { HomeComponent } from './home.component';

describe('HomeComponent', () => {
  it('should link to the projects section from the hero', async () => {
    await TestBed.configureTestingModule({
      imports: [HomeComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    const fixture = TestBed.createComponent(HomeComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.hero a').getAttribute('href')).toBe('/#proyectos');
  });

  it('should render app-projects inside #proyectos', async () => {
    await TestBed.configureTestingModule({
      imports: [HomeComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    const fixture = TestBed.createComponent(HomeComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('#proyectos app-projects')).toBeTruthy();
  });

  it('should render a decorative hero marquee with project screenshots', async () => {
    await TestBed.configureTestingModule({
      imports: [HomeComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    const fixture = TestBed.createComponent(HomeComponent);
    fixture.detectChanges();
    const marquee: HTMLElement = fixture.nativeElement.querySelector('#inicio .marquee');
    expect(marquee.getAttribute('aria-hidden')).toBe('true');
    expect(marquee.querySelectorAll('.marquee__row').length).toBe(2);
    const shots = Array.from<HTMLImageElement>(marquee.querySelectorAll('img'));
    expect(shots.some((img) => img.getAttribute('src') === (PROJECTS[0].thumb?.src ?? PROJECTS[0].image.webp.src))).toBeTrue();
    expect(shots.every((img) => img.getAttribute('alt') === '' && img.getAttribute('loading') === 'lazy')).toBeTrue();
  });

  it('should render the sections in navigation order', async () => {
    await TestBed.configureTestingModule({
      imports: [HomeComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    const fixture = TestBed.createComponent(HomeComponent);
    fixture.detectChanges();
    const ids = Array.from<HTMLElement>(fixture.nativeElement.querySelectorAll('.band[id]')).map((el) => el.id);
    expect(ids).toEqual(['inicio', 'experiencia', 'sobre-mi', 'proyectos', 'contacto']);
    expect(fixture.nativeElement.querySelector('#sobre-mi app-sobre-mi h2').textContent).toContain('Sobre mí');
  });
});
