import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AppComponent } from './app.component';
import { routes } from './app.routes';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  it('should render the navigation tabs', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const tabs = fixture.nativeElement.querySelectorAll('nav a');
    expect(tabs.length).toBe(2);
    expect(tabs[1].getAttribute('href')).toBe('/proyectos');
  });
});
