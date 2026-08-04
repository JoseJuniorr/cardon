import type {
  CardBreakpointName,
  CardBreakpoints,
  CardConfig,
  CardImagePosition,
  CardLayout,
  CardStyleMap,
  CardVariant,
  ImageObjectFit,
} from '../types';

function cloneConfig(config: Partial<CardConfig>): Partial<CardConfig> {
  const next = { ...config };
  if (config.size) {
    next.size = {
      ...config.size,
      custom: config.size.custom ? { ...config.size.custom } : undefined,
    };
  }
  if (config.breakpoints) {
    next.breakpoints = { ...config.breakpoints };
  }
  if (config.customStyle) {
    next.customStyle = { ...config.customStyle };
  }
  return next;
}

/** Fluent builder for serializable card configs (no DOM). */
export class CardBuilder {
  private config: Partial<CardConfig> = {};

  fromPreset(preset: CardConfig): this {
    this.config = cloneConfig(preset);
    return this;
  }

  setLayout(layout: CardLayout): this {
    this.config.layout = layout;
    return this;
  }

  setVariant(variant: CardVariant): this {
    this.config.variant = variant;
    return this;
  }

  setSizePreset(preset: CardBreakpointName): this {
    this.config.size = { preset };
    return this;
  }

  setCustomSize(width: string, height?: string): this {
    this.config.size = { custom: { width, height } };
    return this;
  }

  setMinWidth(minWidth: string): this {
    this.config.minWidth = minWidth;
    return this;
  }

  setMaxWidth(maxWidth: string): this {
    this.config.maxWidth = maxWidth;
    return this;
  }

  setMinHeight(minHeight: string): this {
    this.config.minHeight = minHeight;
    return this;
  }

  setMaxHeight(maxHeight: string): this {
    this.config.maxHeight = maxHeight;
    return this;
  }

  setAspectRatio(aspectRatio: string): this {
    this.config.aspectRatio = aspectRatio;
    return this;
  }

  setImagePosition(position: CardImagePosition): this {
    this.config.imagePosition = position;
    return this;
  }

  setImageHeight(height: string): this {
    this.config.imageHeight = height;
    return this;
  }

  setImageWidth(width: string): this {
    this.config.imageWidth = width;
    return this;
  }

  setImageObjectFit(fit: ImageObjectFit): this {
    this.config.imageObjectFit = fit;
    return this;
  }

  enableClick(): this {
    this.config.clickable = true;
    return this;
  }

  disableClick(): this {
    this.config.clickable = false;
    return this;
  }

  enableHover(): this {
    this.config.hoverable = true;
    return this;
  }

  disableHover(): this {
    this.config.hoverable = false;
    return this;
  }

  setDisabled(disabled: boolean): this {
    this.config.disabled = disabled;
    return this;
  }

  setSelected(selected: boolean): this {
    this.config.selected = selected;
    return this;
  }

  setOverlay(opacity: number, color?: string, removeOnHover?: boolean): this {
    this.config.overlayOpacity = opacity;
    if (color) this.config.overlayColor = color;
    if (removeOnHover !== undefined) {
      this.config.removeOverlayOnHover = removeOnHover;
    }
    return this;
  }

  setOverlayOpacity(opacity: number): this {
    this.config.overlayOpacity = opacity;
    return this;
  }

  setOverlayColor(color: string): this {
    this.config.overlayColor = color;
    return this;
  }

  setRemoveOverlayOnHover(remove: boolean): this {
    this.config.removeOverlayOnHover = remove;
    return this;
  }

  setContentPadding(padding: string): this {
    this.config.contentPadding = padding;
    return this;
  }

  setGap(gap: string): this {
    this.config.gap = gap;
    return this;
  }

  setHoverScale(scale: number): this {
    this.config.hoverScale = scale;
    return this;
  }

  setTransitionDuration(duration: string): this {
    this.config.transitionDuration = duration;
    return this;
  }

  setTransitionTiming(timing: string): this {
    this.config.transitionTiming = timing;
    return this;
  }

  setAriaLabel(label: string): this {
    this.config.ariaLabel = label;
    return this;
  }

  setRole(role: string): this {
    this.config.role = role;
    return this;
  }

  setTabindex(index: number): this {
    this.config.tabindex = index;
    return this;
  }

  addCustomClass(className: string): this {
    this.config.customClass = className;
    return this;
  }

  addCustomStyle(style: CardStyleMap): this {
    this.config.customStyle = { ...this.config.customStyle, ...style };
    return this;
  }

  addBreakpoint(
    breakpoint: CardBreakpointName,
    config: Partial<CardConfig>,
  ): this {
    if (!this.config.breakpoints) {
      this.config.breakpoints = {};
    }
    this.config.breakpoints[breakpoint] = config;
    return this;
  }

  setBreakpoints(breakpoints: CardBreakpoints): this {
    this.config.breakpoints = breakpoints;
    return this;
  }

  merge(config: Partial<CardConfig>): this {
    const { breakpoints, size, customStyle, ...rest } = config;
    this.config = { ...this.config, ...rest };
    if (size) this.config.size = { ...this.config.size, ...size };
    if (customStyle) {
      this.config.customStyle = { ...this.config.customStyle, ...customStyle };
    }
    if (breakpoints) {
      this.config.breakpoints = { ...this.config.breakpoints, ...breakpoints };
    }
    return this;
  }

  reset(): this {
    this.config = {};
    return this;
  }

  build(): Partial<CardConfig> {
    return cloneConfig(this.config);
  }

  clone(): CardBuilder {
    const next = new CardBuilder();
    next.config = cloneConfig(this.config);
    return next;
  }
}

export function createCardBuilder(): CardBuilder {
  return new CardBuilder();
}
