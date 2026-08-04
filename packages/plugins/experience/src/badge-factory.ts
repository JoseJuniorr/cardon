import type { Badge } from './types';

/** Pure badge recipes for experience cards (no UI). */
export class BadgeFactory {
  static featured(): Badge {
    return { type: 'featured', label: 'Featured', icon: '★' };
  }

  static new(): Badge {
    return { type: 'new', label: 'New', icon: '✦' };
  }

  static discount(percentage: number): Badge {
    return { type: 'discount', label: `-${percentage}%` };
  }

  static custom(type: string, label: string, icon?: string): Badge {
    return { type, label, icon };
  }
}
