import type { CardConfig, CardonPlugin } from '@cardon/core';

export interface CardonOptions {
  /** Merged before local `[config]` (DI defaults → builder/preset → local). */
  defaults?: Partial<CardConfig>;
  /**
   * Mobile-first cascade for responsive patches.
   * @default true
   */
  cascade?: boolean;
  plugins?: CardonPlugin[];
  /**
   * Viewport width when `window` is unavailable (SSR).
   * @default 1024
   */
  initialWidth?: number;
  /**
   * Subscribe to `window` resize for breakpoint resolution.
   * @default true
   */
  trackViewport?: boolean;
}
