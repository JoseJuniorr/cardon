/**
 * Stable headless slot names.
 * Angular maps via content projection; React via named children/slots.
 */
export const CARDON_SLOTS = [
  'image',
  'overlay-top-left',
  'overlay-top-right',
  'overlay-bottom-left',
  'overlay-bottom-right',
  'overlay-center',
  'header',
  'content',
  'footer',
  'actions',
] as const;

export type CardonSlot = (typeof CARDON_SLOTS)[number];
