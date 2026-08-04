import { describe, expect, it } from 'vitest';
import { HORIZONTAL_CARD_PRESET } from '../src/presets';
import { composeCardConfig, resolveCardConfig } from '../src/resolve';

describe('composeCardConfig', () => {
  it('merges layers left-to-right with nested bags', () => {
    const composed = composeCardConfig(
      { maxWidth: '400px', customStyle: { color: 'red' } },
      { maxWidth: '500px', customStyle: { opacity: '1' }, size: { preset: 'md' } },
    );

    expect(composed.maxWidth).toBe('500px');
    expect(composed.customStyle).toEqual({ color: 'red', opacity: '1' });
    expect(composed.size).toEqual({ preset: 'md' });
  });
});

describe('resolveCardConfig', () => {
  it('applies library defaults', () => {
    const resolved = resolveCardConfig({}, { width: 1024 });
    expect(resolved.layout).toBe('image-top');
    expect(resolved.maxWidth).toBe('360px');
    expect(resolved.role).toBe('article');
  });

  it('applies DI defaults before local config', () => {
    const resolved = resolveCardConfig(
      { maxWidth: '280px' },
      {
        width: 800,
        defaults: { variant: 'outlined', maxWidth: '500px', hoverable: true },
      },
    );
    expect(resolved.variant).toBe('outlined');
    expect(resolved.hoverable).toBe(true);
    expect(resolved.maxWidth).toBe('280px');
  });

  it('cascades xs→active by default', () => {
    const resolved = resolveCardConfig(
      {
        layout: 'image-top',
        breakpoints: {
          xs: { imageHeight: '100px' },
          sm: { imageHeight: '150px', gap: '12px' },
          md: { layout: 'image-left' },
        },
      },
      { width: 1000 },
    );

    expect(resolved.layout).toBe('image-left');
    expect(resolved.imageHeight).toBe('150px');
    expect(resolved.gap).toBe('12px');
    expect(resolved.breakpoints).toBeUndefined();
  });

  it('exact-match only when cascade is false', () => {
    const resolved = resolveCardConfig(
      {
        layout: 'image-top',
        imageHeight: '240px',
        breakpoints: {
          xs: { imageHeight: '100px' },
          md: { layout: 'image-left' },
        },
      },
      { width: 1000, cascade: false },
    );

    expect(resolved.layout).toBe('image-left');
    expect(resolved.imageHeight).toBe('240px');
  });

  it('resolves horizontal preset at md with cascade', () => {
    const resolved = resolveCardConfig(HORIZONTAL_CARD_PRESET, {
      width: 1024,
    });
    expect(resolved.layout).toBe('image-left');
    expect(resolved.imageWidth).toBe('40%');
  });

  it('stacks horizontal preset on xs', () => {
    const resolved = resolveCardConfig(HORIZONTAL_CARD_PRESET, {
      width: 400,
    });
    expect(resolved.layout).toBe('image-top');
    expect(resolved.imageWidth).toBe('100%');
    expect(resolved.imageHeight).toBe('200px');
  });
});
