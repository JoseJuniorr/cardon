import type { EnvironmentProviders, Provider } from '@angular/core';
import { makeEnvironmentProviders } from '@angular/core';
import { createPluginRegistry } from '@cardon/core';
import type { CardonOptions } from './cardon-options.js';
import { CARDON_OPTIONS, CARDON_PLUGIN_REGISTRY } from './cardon.tokens.js';
import { CardonViewport } from './cardon-viewport.js';

/**
 * Registers Cardon DI defaults, optional plugin registry, and viewport bridge.
 *
 * ```ts
 * bootstrapApplication(App, {
 *   providers: [provideCardon({ defaults: { variant: 'outlined' } })],
 * });
 * ```
 */
export function provideCardon(
  options: CardonOptions = {},
): EnvironmentProviders {
  const providers: Provider[] = [
    { provide: CARDON_OPTIONS, useValue: options },
    {
      provide: CARDON_PLUGIN_REGISTRY,
      useFactory: () => {
        const registry = createPluginRegistry(options.plugins ?? []);
        registry.initialize();
        return registry;
      },
    },
    CardonViewport,
  ];

  return makeEnvironmentProviders(providers);
}
