import { describe, expect, it } from 'vitest';
import * as cardon from '../src/index';

describe('@cardon/core barrel', () => {
  it('exports the public API surface', () => {
    expect(cardon.CardBuilder).toBeTypeOf('function');
    expect(cardon.CardBuilderFactory).toBeTypeOf('function');
    expect(cardon.createCardBuilder).toBeTypeOf('function');
    expect(cardon.BreakpointCalculator).toBeTypeOf('function');
    expect(cardon.resolveCardConfig).toBeTypeOf('function');
    expect(cardon.composeCardConfig).toBeTypeOf('function');
    expect(cardon.resolveCardView).toBeTypeOf('function');
    expect(cardon.createPluginRegistry).toBeTypeOf('function');
    expect(cardon.CARD_PRESETS.horizontal).toBeDefined();
    expect(cardon.CARDON_SLOTS).toContain('image');
    expect(cardon.DEFAULT_CARD_CONFIG.layout).toBe('image-top');
  });
});
