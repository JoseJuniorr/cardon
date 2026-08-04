import type { CardStyleMap } from '@cardon/core';

/** Convert core style bags into Angular `[style]` records. */
export function toStyleRecord(
  map: CardStyleMap,
): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [key, value] of Object.entries(map)) {
    if (value === undefined) continue;
    out[key] = String(value);
  }
  return out;
}
