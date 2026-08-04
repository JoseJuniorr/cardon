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
}

/**
 * Merges defaults + base config + responsive patches into a single active config.
 * Nested `breakpoints` are stripped from the result (leaf config only).
 */
export function resolveCardConfig(
  config: Partial<CardConfig> | undefined,
  options: ResolveCardConfigOptions,
): CardConfig {
  const base: CardConfig = {
    ...DEFAULT_CARD_CONFIG,
    ...config,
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
