import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { CountUpDirective } from './count-up.directive';
import { RevealDirective } from './reveal.directive';

@Component({
  imports: [CountUpDirective, RevealDirective],
  changeDetection: ChangeDetectionStrategy.Eager,
  template: '<section appReveal><span appCountUp="4"></span></section>'
})
class HostComponent {}

describe('Scroll animations', () => {
  let enterViewport: (() => void)[];
  const originalObserver = window.IntersectionObserver;

  const render = (reducedMotion: boolean) => {
    spyOn(window, 'matchMedia').and.returnValue({ matches: reducedMotion } as MediaQueryList);
    const fixture = TestBed.createComponent(HostComponent);
    fixture.detectChanges();
    const section: HTMLElement = fixture.nativeElement.querySelector('section');
    return { section, number: section.querySelector('span')! };
  };

  beforeEach(() => {
    enterViewport = [];
    window.IntersectionObserver = class {
      constructor(private readonly callback: IntersectionObserverCallback) {}
      observe(): void {
        enterViewport.push(() => this.callback([{ isIntersecting: true } as IntersectionObserverEntry], this as never));
      }
      disconnect(): void {}
    } as unknown as typeof IntersectionObserver;
  });

  afterEach(() => (window.IntersectionObserver = originalObserver));

  it('should reveal an element once it enters the viewport', () => {
    const { section } = render(false);
    expect(section.classList).toContain('reveal');
    expect(section.classList).not.toContain('is-visible');

    enterViewport.forEach((enter) => enter());
    expect(section.classList).toContain('is-visible');
  });

  it('should show the final state with reduced motion', () => {
    const { section, number } = render(true);
    expect(section.classList).not.toContain('reveal');
    expect(number.textContent).toBe('4');
  });
});
