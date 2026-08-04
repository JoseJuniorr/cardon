import { describe, expect, it } from 'vitest';
import { resolveCardView } from '../src/style';
import { DEFAULT_CARD_CONFIG, type CardConfig } from '../src/types';

describe('resolveCardView', () => {
  it('builds class hooks and style bags', () => {
    const config: CardConfig = {
      ...DEFAULT_CARD_CONFIG,
      layout: 'image-overlay',
      variant: 'outlined',
      clickable: true,
      hoverable: true,
      overlayOpacity: 0.3,
      size: { preset: 'md' },
      customClass: 'my-card',
    };

    const view = resolveCardView(config, { hovered: true });

    expect(view.className).toContain('cardon-card');
    expect(view.className).toContain('cardon-card--layout-image-overlay');
    expect(view.className).toContain('cardon-card--variant-outlined');
    expect(view.className).toContain('cardon-card--clickable');
    expect(view.className).toContain('cardon-card--hovered');
    expect(view.className).toContain('my-card');
    expect(view.rootStyle.width).toBe('360px');
    expect(view.rootStyle.transform).toBe('scale(1)');
    expect(view.hasOverlay).toBe(true);
    expect(view.isOverlayLayout).toBe(true);
    expect(view.overlayStyle.opacity).toBe('0.3');
  });

  it('hides overlay on hover when configured', () => {
    const view = resolveCardView(
      {
        ...DEFAULT_CARD_CONFIG,
        overlayOpacity: 0.4,
        removeOverlayOnHover: true,
      },
      { hovered: true },
    );
    expect(view.overlayStyle.opacity).toBe('0');
  });

  it('flags horizontal layouts', () => {
    const view = resolveCardView({
      ...DEFAULT_CARD_CONFIG,
      layout: 'image-left',
    });
    expect(view.isHorizontalLayout).toBe(true);
  });
});
