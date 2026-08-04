import { CARD_SIZE_PRESETS, type CardConfig, type CardStyleMap } from '../types';

export interface CardInteractionState {
  hovered?: boolean;
  focused?: boolean;
}

export interface CardViewModel {
  /** Space-separated CSS classes for the card root. */
  className: string;
  rootStyle: CardStyleMap;
  imageStyle: CardStyleMap;
  overlayStyle: CardStyleMap;
  contentStyle: CardStyleMap;
  hasOverlay: boolean;
  isOverlayLayout: boolean;
  isHorizontalLayout: boolean;
  config: CardConfig;
}

/** Maps resolved config (+ interaction) to class names and inline styles for any UI. */
export function resolveCardView(
  config: CardConfig,
  interaction: CardInteractionState = {},
): CardViewModel {
  const classes = ['cardon-card'];

  if (config.layout) classes.push(`cardon-card--layout-${config.layout}`);
  if (config.variant) classes.push(`cardon-card--variant-${config.variant}`);
  if (config.imageObjectFit) classes.push(`cardon-card--fit-${config.imageObjectFit}`);
  if (config.clickable) classes.push('cardon-card--clickable');
  if (config.hoverable) classes.push('cardon-card--hoverable');
  if (config.disabled) classes.push('cardon-card--disabled');
  if (config.selected) classes.push('cardon-card--selected');
  if (interaction.hovered) classes.push('cardon-card--hovered');
  if (interaction.focused) classes.push('cardon-card--focused');
  if (config.customClass) classes.push(config.customClass);

  const rootStyle: CardStyleMap = {};

  if (config.size?.preset) {
    const preset = CARD_SIZE_PRESETS[config.size.preset];
    rootStyle.width = preset.width;
    if (preset.height !== 'auto') rootStyle.height = preset.height;
  }
  if (config.size?.custom?.width) rootStyle.width = config.size.custom.width;
  if (config.size?.custom?.height) rootStyle.height = config.size.custom.height;

  if (config.minWidth) rootStyle.minWidth = config.minWidth;
  if (config.maxWidth) rootStyle.maxWidth = config.maxWidth;
  if (config.minHeight) rootStyle.minHeight = config.minHeight;
  if (config.maxHeight) rootStyle.maxHeight = config.maxHeight;
  if (config.aspectRatio) rootStyle.aspectRatio = config.aspectRatio.replace(':', ' / ');

  if (config.layout === 'image-overlay' && config.imageHeight && !rootStyle.height) {
    rootStyle.height = config.imageHeight;
  }

  if (config.gap) rootStyle.gap = config.gap;
  rootStyle.transition = `all ${config.transitionDuration ?? '400ms'} ${config.transitionTiming ?? 'ease'}`;

  if (config.hoverable && config.hoverScale && interaction.hovered) {
    rootStyle.transform = `scale(${config.hoverScale})`;
  }

  if (config.customStyle) Object.assign(rootStyle, config.customStyle);

  const imageStyle: CardStyleMap = {};
  if (config.imageHeight) imageStyle.height = config.imageHeight;
  if (config.imageWidth) imageStyle.width = config.imageWidth;

  const overlayStyle: CardStyleMap = {};
  const hasOverlay = (config.overlayOpacity ?? 0) > 0;
  if (hasOverlay) {
    const show = !config.removeOverlayOnHover || !interaction.hovered;
    overlayStyle.background = config.overlayColor ?? 'rgba(0, 0, 0, 0.2)';
    overlayStyle.opacity = show ? String(config.overlayOpacity) : '0';
  }

  const contentStyle: CardStyleMap = {};
  if (config.contentPadding) contentStyle.padding = config.contentPadding;

  const layout = config.layout;
  return {
    className: classes.join(' '),
    rootStyle,
    imageStyle,
    overlayStyle,
    contentStyle,
    hasOverlay,
    isOverlayLayout: layout === 'image-overlay',
    isHorizontalLayout: layout === 'image-left' || layout === 'image-right',
    config,
  };
}
