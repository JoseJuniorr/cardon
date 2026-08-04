import { describe, expect, it, beforeEach } from 'vitest';
import { CardBuilder } from '../src/builder';
import { DEFAULT_CARD_CONFIG, type CardLayout } from '../src/types';

describe('CardBuilder', () => {
  let builder: CardBuilder;

  beforeEach(() => {
    builder = new CardBuilder();
  });

  it('builds from preset and overrides properties', () => {
    const config = builder
      .fromPreset(DEFAULT_CARD_CONFIG)
      .setLayout('image-overlay')
      .setVariant('outlined')
      .setMaxWidth('500px')
      .setMinWidth('200px')
      .setMaxHeight('400px')
      .setMinHeight('300px')
      .build();

    expect(config.layout).toBe('image-overlay');
    expect(config.variant).toBe('outlined');
    expect(config.maxWidth).toBe('500px');
    expect(config.minWidth).toBe('200px');
    expect(config.maxHeight).toBe('400px');
    expect(config.minHeight).toBe('300px');
  });

  it('sets size, aspect ratio, image and object fit', () => {
    const config = builder
      .setCustomSize('400px', '200px')
      .setAspectRatio('16:9')
      .setImagePosition('right')
      .setImageHeight('250px')
      .setImageWidth('300px')
      .setImageObjectFit('contain')
      .build();

    expect(config.size).toEqual({
      custom: { width: '400px', height: '200px' },
    });
    expect(config.aspectRatio).toBe('16:9');
    expect(config.imagePosition).toBe('right');
    expect(config.imageHeight).toBe('250px');
    expect(config.imageWidth).toBe('300px');
    expect(config.imageObjectFit).toBe('contain');
  });

  it('sets size preset', () => {
    expect(builder.setSizePreset('md').build().size).toEqual({ preset: 'md' });
  });

  it('sets clickable, hoverable, disabled, selected', () => {
    const config = builder
      .enableClick()
      .enableHover()
      .setDisabled(true)
      .setSelected(true)
      .build();

    expect(config.clickable).toBe(true);
    expect(config.hoverable).toBe(true);
    expect(config.disabled).toBe(true);
    expect(config.selected).toBe(true);

    const config2 = builder
      .disableClick()
      .disableHover()
      .setDisabled(false)
      .setSelected(false)
      .build();

    expect(config2.clickable).toBe(false);
    expect(config2.hoverable).toBe(false);
  });

  it('sets overlay properties', () => {
    const config = builder
      .setOverlay(0.5, 'red', true)
      .setOverlayOpacity(0.7)
      .setOverlayColor('blue')
      .setRemoveOverlayOnHover(false)
      .build();

    expect(config.overlayOpacity).toBe(0.7);
    expect(config.overlayColor).toBe('blue');
    expect(config.removeOverlayOnHover).toBe(false);
  });

  it('sets content padding, gap, hover scale, transition', () => {
    const config = builder
      .setContentPadding('8px')
      .setGap('12px')
      .setHoverScale(1.1)
      .setTransitionDuration('300ms')
      .setTransitionTiming('ease-in')
      .build();

    expect(config.contentPadding).toBe('8px');
    expect(config.gap).toBe('12px');
    expect(config.hoverScale).toBe(1.1);
    expect(config.transitionDuration).toBe('300ms');
    expect(config.transitionTiming).toBe('ease-in');
  });

  it('sets aria, role, tabindex', () => {
    const config = builder
      .setAriaLabel('label')
      .setRole('button')
      .setTabindex(2)
      .build();

    expect(config.ariaLabel).toBe('label');
    expect(config.role).toBe('button');
    expect(config.tabindex).toBe(2);
  });

  it('adds custom class and style as serializable map', () => {
    const config = builder
      .addCustomClass('my-class')
      .addCustomStyle({ color: 'red', width: '100px' })
      .build();

    expect(config.customClass).toBe('my-class');
    expect(config.customStyle).toEqual({ color: 'red', width: '100px' });
  });

  it('adds and replaces breakpoints', () => {
    builder.addBreakpoint('xs', { layout: 'image-top' });
    builder.addBreakpoint('md', { layout: 'image-left' });

    const config = builder.build();
    expect(config.breakpoints?.xs).toEqual({ layout: 'image-top' });
    expect(config.breakpoints?.md).toEqual({ layout: 'image-left' });

    const breakpoints = { sm: { layout: 'image-overlay' as CardLayout } };
    expect(builder.setBreakpoints(breakpoints).build().breakpoints).toEqual(
      breakpoints,
    );
  });

  it('merges configs without dropping nested bags', () => {
    const config = builder
      .setLayout('image-top')
      .addCustomStyle({ color: 'red' })
      .merge({
        layout: 'image-left',
        maxWidth: '100px',
        customStyle: { opacity: '0.5' },
      })
      .build();

    expect(config.layout).toBe('image-left');
    expect(config.maxWidth).toBe('100px');
    expect(config.customStyle).toEqual({ color: 'red', opacity: '0.5' });
  });

  it('resets builder', () => {
    builder.setLayout('image-top').setMaxWidth('100px').reset();
    expect(builder.build()).toEqual({});
  });

  it('clones without sharing mutable nested state', () => {
    builder
      .setLayout('image-top')
      .setMaxWidth('100px')
      .addBreakpoint('xs', { gap: '4px' });

    const clone = builder.clone();
    expect(clone.build()).toEqual(builder.build());

    clone.setLayout('image-left').addBreakpoint('xs', { gap: '8px' });

    expect(clone.build().layout).toBe('image-left');
    expect(builder.build().layout).toBe('image-top');
    expect(builder.build().breakpoints?.xs).toEqual({ gap: '4px' });
  });
});
