import {
  TRAVEL_PACKAGE_PRESET,
  type CardConfig,
  type CardonPlugin,
} from '@cardon/core';

export type { TravelPackage } from './types';

/** Re-export core preset for consumers that depend on the travel plugin only. */
export { TRAVEL_PACKAGE_PRESET };

/** Optional recipe helpers for travel cards. */
export function travelPackageConfig(
  overrides: Partial<CardConfig> = {},
): CardConfig {
  return { ...TRAVEL_PACKAGE_PRESET, ...overrides };
}

export interface TravelPluginOptions {
  /** Extra named presets registered alongside `travelPackage`. */
  presets?: Record<string, CardConfig>;
}

/** Registers the travel package preset on the Cardon plugin registry. */
export function travelPlugin(options: TravelPluginOptions = {}): CardonPlugin {
  return {
    name: 'cardon-travel',
    presets: {
      travelPackage: TRAVEL_PACKAGE_PRESET,
      ...options.presets,
    },
  };
}
