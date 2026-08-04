import { InjectionToken } from '@angular/core';
import type { PluginRegistry } from '@cardon/core';
import type { CardonOptions } from './cardon-options.js';

export const CARDON_OPTIONS = new InjectionToken<CardonOptions>('CARDON_OPTIONS');

export const CARDON_PLUGIN_REGISTRY = new InjectionToken<PluginRegistry>(
  'CARDON_PLUGIN_REGISTRY',
);
