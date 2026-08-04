import {
  EXPERIENCE_LOCATION_PRESET,
  type CardConfig,
  type CardonPlugin,
} from '@cardon/core';
import { BadgeFactory } from './badge-factory';

export type { Badge, ExperienceLocation } from './types';
export { BadgeFactory };
export { EXPERIENCE_LOCATION_PRESET };

export function experienceLocationConfig(
  overrides: Partial<CardConfig> = {},
): CardConfig {
  return { ...EXPERIENCE_LOCATION_PRESET, ...overrides };
}

export interface ExperiencePluginOptions {
  presets?: Record<string, CardConfig>;
}

/** Registers the experience location preset on the Cardon plugin registry. */
export function experiencePlugin(
  options: ExperiencePluginOptions = {},
): CardonPlugin {
  return {
    name: 'cardon-experience',
    presets: {
      experienceLocation: EXPERIENCE_LOCATION_PRESET,
      ...options.presets,
    },
  };
}
