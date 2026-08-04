/**
 * Card layout / presentation types — framework-agnostic.
 */

export type CardLayout =
  | 'image-overlay'
  | 'image-top'
  | 'image-bottom'
  | 'image-left'
  | 'image-right'
  | 'custom';

export type CardImagePosition =
  | 'top'
  | 'bottom'
  | 'left'
  | 'right'
  | 'overlay'
  | 'background';

export type CardVariant = 'raised' | 'outlined' | 'filled';

export type CardOverlayPosition =
  | 'top-left'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-right'
  | 'center';

export type CardBreakpointName = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export type ImageObjectFit = 'cover' | 'contain' | 'fill' | 'none' | 'scale-down';

export interface CardSize {
  /** Named width preset (applied by style resolver). */
  preset?: CardBreakpointName;
  custom?: {
    width?: string;
    height?: string;
  };
}

/** Serializable style bag (no DOM CSSStyleDeclaration). */
export interface CardStyleMap {
  width?: string | number;
  height?: string | number;
  minWidth?: string | number;
  maxWidth?: string | number;
  minHeight?: string | number;
  maxHeight?: string | number;
  aspectRatio?: string | number;
  gap?: string | number;
  transition?: string | number;
  transform?: string | number;
  background?: string | number;
  opacity?: string | number;
  padding?: string | number;
  color?: string | number;
  [key: string]: string | number | undefined;
}

export interface CardConfig {
  layout?: CardLayout;
  variant?: CardVariant;
  size?: CardSize;

  minWidth?: string;
  /** @default '360px' */
  maxWidth?: string;
  minHeight?: string;
  maxHeight?: string;
  /** @example '16:9' */
  aspectRatio?: string;

  imagePosition?: CardImagePosition;
  imageHeight?: string;
  imageWidth?: string;
  imageObjectFit?: ImageObjectFit;

  clickable?: boolean;
  hoverable?: boolean;
  disabled?: boolean;
  selected?: boolean;

  overlayOpacity?: number;
  overlayColor?: string;
  removeOverlayOnHover?: boolean;

  /** Per-breakpoint patches (merged for the active viewport). */
  breakpoints?: CardBreakpoints;

  contentPadding?: string;
  gap?: string;
  hoverScale?: number;
  transitionDuration?: string;
  transitionTiming?: string;

  ariaLabel?: string;
  role?: string;
  tabindex?: number;

  customClass?: string;
  customStyle?: CardStyleMap;
}

export type CardBreakpoints = Partial<Record<CardBreakpointName, Partial<CardConfig>>>;

export const BREAKPOINT_VALUES = {
  xs: 0,
  sm: 600,
  md: 960,
  lg: 1280,
  xl: 1920,
} as const;

export const CARD_SIZE_PRESETS: Record<
  NonNullable<CardSize['preset']>,
  { width: string; height: string }
> = {
  xs: { width: '240px', height: 'auto' },
  sm: { width: '280px', height: 'auto' },
  md: { width: '360px', height: 'auto' },
  lg: { width: '480px', height: 'auto' },
  xl: { width: '600px', height: 'auto' },
};

export const DEFAULT_CARD_CONFIG: Required<
  Omit<
    CardConfig,
    | 'breakpoints'
    | 'ariaLabel'
    | 'customClass'
    | 'customStyle'
    | 'size'
    | 'minWidth'
    | 'minHeight'
    | 'maxHeight'
    | 'aspectRatio'
    | 'imageWidth'
  >
> = {
  layout: 'image-top',
  variant: 'raised',
  maxWidth: '360px',
  imagePosition: 'top',
  imageHeight: '240px',
  imageObjectFit: 'cover',
  clickable: false,
  hoverable: false,
  disabled: false,
  selected: false,
  overlayOpacity: 0,
  overlayColor: 'rgba(0, 0, 0, 0.2)',
  removeOverlayOnHover: false,
  contentPadding: '16px',
  gap: '8px',
  hoverScale: 1.0,
  transitionDuration: '400ms',
  transitionTiming: 'cubic-bezier(0.2, 0, 0, 1)',
  role: 'article',
  tabindex: 0,
};
