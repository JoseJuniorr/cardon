import { describe, expect, it } from 'vitest';
import { CardBuilderFactory } from '../src/builder';
import {
  EXPERIENCE_LOCATION_PRESET,
  HORIZONTAL_CARD_PRESET,
  TRAVEL_PACKAGE_PRESET,
} from '../src/presets';

describe('CardBuilderFactory', () => {
  it('creates experience location builder from preset', () => {
    expect(CardBuilderFactory.experienceLocation().build()).toEqual(
      EXPERIENCE_LOCATION_PRESET,
    );
  });

  it('creates travel package builder from preset', () => {
    expect(CardBuilderFactory.travelPackage().build()).toEqual(
      TRAVEL_PACKAGE_PRESET,
    );
  });

  it('creates horizontal builder from preset', () => {
    expect(CardBuilderFactory.horizontal().build()).toEqual(
      HORIZONTAL_CARD_PRESET,
    );
  });

  it('creates builder from arbitrary preset', () => {
    const preset = { layout: 'custom' as const, maxWidth: '100%' };
    expect(CardBuilderFactory.fromPreset(preset).build()).toEqual(preset);
  });
});
