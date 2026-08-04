/**
 * Framework-agnostic travel package DTO.
 * UI hosts map fields into card slots; favorite state is a plain boolean.
 */
export interface TravelPackage {
  id: number | string;
  packageName: string;
  packageImage: string;
  packageRating: number;
  packageLocation: string;
  packageDescription: string;
  packagePrice: string;
  packageDuration: string;
  packageDurationIcon?: string;
  ratingIcon?: string;
  isFavorited?: boolean;
}
