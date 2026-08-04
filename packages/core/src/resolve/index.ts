import { BreakpointCalculator } from '../breakpoint';
import {
  DEFAULT_CARD_CONFIG,
  type CardBreakpointName,
  type CardConfig,
} from '../types';

export interface ResolveCardConfigOptions {
  /** Viewport width in CSS pixels. */
  width: number;
  /**
   * When true (default), merges xs→active cascade.
   * When false, only the exact active breakpoint patch is applied (legacy template behavior).
   */
  cascade?: boolean;
  /**
   * Optional DI / host defaults applied before the local config
   * (merge order: library defaults → `defaults` → `config` → responsive patches).
   */
  defaults?: Partial<CardConfig>;
}

/**
 * Shallow-compose config layers (DI defaults → builder → local input).
 * Breakpoint maps and nested size/style bags are shallow-merged per layer.
 */
export function composeCardConfig(
  ...layers: Array<Partial<CardConfig> | undefined>
): Partial<CardConfig> {
  let result: Partial<CardConfig> = {};
  for (const layer of layers) {
    if (!layer) continue;
    const { breakpoints, size, customStyle, ...rest } = layer;
    result = { ...result, ...rest };
    if (size) result.size = { ...result.size, ...size };
    if (customStyle) {
      result.customStyle = { ...result.customStyle, ...customStyle };
    }
    if (breakpoints) {
      result.breakpoints = { ...result.breakpoints, ...breakpoints };
    }
  }
  return result;
}

/**
 * Merges defaults + base config + responsive patches into a single active config.
 * Nested `breakpoints` are stripped from the result (leaf config only).
 */
export function resolveCardConfig(
  config: Partial<CardConfig> | undefined,
  options: ResolveCardConfigOptions,
): CardConfig {
  const composed = composeCardConfig(options.defaults, config);
  const base: CardConfig = {
    ...DEFAULT_CARD_CONFIG,
    ...composed,
  };

  const { breakpoints, ...rest } = base;
  if (!breakpoints) return rest;

  const active = BreakpointCalculator.fromWidth(options.width);
  const cascade = options.cascade !== false;
  const keys = cascade
    ? BreakpointCalculator.cascadeKeys(active)
    : ([active] as CardBreakpointName[]);

  let merged: CardConfig = { ...rest };
  for (const key of keys) {
    const patch = breakpoints[key];
    if (!patch) continue;
    const { breakpoints: _nested, ...flat } = patch;
    merged = { ...merged, ...flat };
  }

  return merged;
}
