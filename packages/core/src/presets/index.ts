import type { CardConfig } from '../types';

/** Overlay card — experience / destination style. */
export const EXPERIENCE_LOCATION_PRESET: CardConfig = {
  layout: 'image-overlay',
  variant: 'raised',
  maxWidth: '264px',
  minHeight: '413px',
  imageHeight: '413px',
  imageObjectFit: 'cover',
  overlayOpacity: 0.2,
  overlayColor: 'rgba(0, 0, 0, 0.2)',
  removeOverlayOnHover: true,
  hoverable: true,
  clickable: true,
  hoverScale: 1.05,
  transitionDuration: '400ms',
  transitionTiming: 'cubic-bezier(0.2, 0, 0, 1)',
  contentPadding: '0px',
};

/** Image-top card — travel / product package style. */
export const TRAVEL_PACKAGE_PRESET: CardConfig = {
  layout: 'image-top',
  variant: 'raised',
  maxWidth: '360px',
  minWidth: '360px',
  imageHeight: '221px',
  imageObjectFit: 'cover',
  hoverable: true,
  clickable: true,
  contentPadding: '16px',
  gap: '16px',
  hoverScale: 1.01,
  transitionDuration: '200ms',
  transitionTiming: 'ease-in-out',
};

/** Horizontal card that stacks on xs via breakpoints. */
export const HORIZONTAL_CARD_PRESET: CardConfig = {
  layout: 'image-left',
  variant: 'outlined',
  imageWidth: '40%',
  hoverable: true,
  contentPadding: '16px',
  gap: '16px',
  breakpoints: {
    xs: {
      layout: 'image-top',
      imageWidth: '100%',
      imageHeight: '200px',
    },
    sm: {
      layout: 'image-left',
      imageWidth: '40%',
    },
  },
};

export const CARD_PRESETS = {
  experienceLocation: EXPERIENCE_LOCATION_PRESET,
  travelPackage: TRAVEL_PACKAGE_PRESET,
  horizontal: HORIZONTAL_CARD_PRESET,
} as const;

export type CardPresetName = keyof typeof CARD_PRESETS;
