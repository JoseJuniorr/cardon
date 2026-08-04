import { BREAKPOINT_VALUES, type CardBreakpointName } from '../types';

/** Pure breakpoint math — no window dependency unless caller passes width. */
export class BreakpointCalculator {
  static fromWidth(width: number): CardBreakpointName {
    if (width < BREAKPOINT_VALUES.sm) return 'xs';
    if (width < BREAKPOINT_VALUES.md) return 'sm';
    if (width < BREAKPOINT_VALUES.lg) return 'md';
    if (width < BREAKPOINT_VALUES.xl) return 'lg';
    return 'xl';
  }

  static matches(breakpoint: CardBreakpointName, width: number): boolean {
    switch (breakpoint) {
      case 'xs':
        return width < BREAKPOINT_VALUES.sm;
      case 'sm':
        return width >= BREAKPOINT_VALUES.sm && width < BREAKPOINT_VALUES.md;
      case 'md':
        return width >= BREAKPOINT_VALUES.md && width < BREAKPOINT_VALUES.lg;
      case 'lg':
        return width >= BREAKPOINT_VALUES.lg && width < BREAKPOINT_VALUES.xl;
      case 'xl':
        return width >= BREAKPOINT_VALUES.xl;
      default:
        return false;
    }
  }

  static isDown(breakpoint: CardBreakpointName, width: number): boolean {
    return width < BREAKPOINT_VALUES[breakpoint];
  }

  static isUp(breakpoint: CardBreakpointName, width: number): boolean {
    return width >= BREAKPOINT_VALUES[breakpoint];
  }

  /** Mobile-first cascade: xs → … → active (later keys override). */
  static cascadeKeys(active: CardBreakpointName): CardBreakpointName[] {
    const order: CardBreakpointName[] = ['xs', 'sm', 'md', 'lg', 'xl'];
    const idx = order.indexOf(active);
    return order.slice(0, idx + 1);
  }

  static aspectRatioToNumber(aspectRatio: string): number {
    const [w, h] = aspectRatio.split(':').map(Number);
    if (!w || !h) return 1;
    return w / h;
  }

  static calculateHeight(width: number, aspectRatio: string): number {
    return width / this.aspectRatioToNumber(aspectRatio);
  }

  static calculateWidth(height: number, aspectRatio: string): number {
    return height * this.aspectRatioToNumber(aspectRatio);
  }
}
