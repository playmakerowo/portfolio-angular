import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { HomeComponent } from './home.component';

describe('HomeComponent', () => {
  it('should link to the projects tab from the hero and the closing card', async () => {
    await TestBed.configureTestingModule({
      imports: [HomeComponent],
      providers: [provideRouter([])],
    }).compileComponents();

    const fixture = TestBed.createComponent(HomeComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.hero a').getAttribute('href')).toBe('/proyectos');
    expect(fixture.nativeElement.querySelector('.cta a').getAttribute('href')).toBe('/proyectos');
  });
});
