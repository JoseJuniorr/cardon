import type { CSSProperties } from 'react';
import type { CardStyleMap } from '@cardon/core';

export function toCssProperties(map: CardStyleMap): CSSProperties {
  const out: Record<string, string> = {};
  for (const [key, value] of Object.entries(map)) {
    if (value === undefined) continue;
    out[key] = String(value);
  }
  return out as CSSProperties;
}
