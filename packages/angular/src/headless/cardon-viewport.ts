import { DestroyRef, Injectable, inject, signal } from '@angular/core';
import { CARDON_OPTIONS } from './cardon.tokens.js';

const DEFAULT_SSR_WIDTH = 1024;

/**
 * Supplies viewport width to card hosts. Adapters never read `window` in core;
 * this bridge is the Angular-side width source.
 */
@Injectable()
export class CardonViewport {
  private readonly options = inject(CARDON_OPTIONS, { optional: true });
  private readonly destroyRef = inject(DestroyRef);

  readonly width = signal(this.readInitialWidth());

  constructor() {
    if (this.options?.trackViewport === false) return;
    if (typeof window === 'undefined') return;

    const onResize = () => this.width.set(window.innerWidth);
    window.addEventListener('resize', onResize, { passive: true });
    this.destroyRef.onDestroy(() => {
      window.removeEventListener('resize', onResize);
    });
  }

  setWidth(width: number): void {
    this.width.set(width);
  }

  private readInitialWidth(): number {
    if (typeof window !== 'undefined') return window.innerWidth;
    return this.options?.initialWidth ?? DEFAULT_SSR_WIDTH;
  }
}
