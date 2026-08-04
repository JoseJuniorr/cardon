import type { CardConfig, CardonPlugin, PluginRegistry } from '@cardon/core';

export interface CardonOptions {
  defaults?: Partial<CardConfig>;
  /** @default true */
  cascade?: boolean;
  plugins?: CardonPlugin[];
  /** SSR / initial width when window is unavailable. @default 1024 */
  initialWidth?: number;
  /** Subscribe to window resize. @default true */
  trackViewport?: boolean;
}

export interface CardonContextValue {
  options: CardonOptions;
  registry: PluginRegistry | null;
  width: number;
  setWidth: (width: number) => void;
}
