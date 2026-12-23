import { TestBed } from '@angular/core/testing';

import { ABOUT_BACKGROUNDS, ABOUT_FACTS } from '../../data/about.data';
import { SobreMiComponent } from './sobre-mi.component';

describe('SobreMiComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [SobreMiComponent] }).compileComponents();
  });

  it('should render one decorative layer per background, first one active', () => {
    const fixture = TestBed.createComponent(SobreMiComponent);
    fixture.detectChanges();
    const layers = fixture.nativeElement.querySelectorAll('.bg__layer');
    expect(layers.length).toBe(ABOUT_BACKGROUNDS.length);
    expect(layers[0].classList).toContain('is-active');
  });

  it('should switch the background while a card with an image is hovered', () => {
    const fixture = TestBed.createComponent(SobreMiComponent);
    fixture.detectChanges();
    const card: HTMLElement = fixture.nativeElement.querySelector('li[tabindex="0"] ~ li[tabindex="0"]');
    card.dispatchEvent(new Event('mouseenter'));
    fixture.detectChanges();
    // El selector apunta a la 2.ª tarjeta enfocable (2.º dato): su fondo sale de los datos.
    expect(fixture.componentInstance.activeBg()).toBe(ABOUT_FACTS[1].bg!);
    card.dispatchEvent(new Event('mouseleave'));
    expect(fixture.componentInstance.pinnedBg()).toBeNull();
  });
});
