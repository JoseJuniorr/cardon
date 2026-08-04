export interface Badge {
  type: string;
  label: string;
  icon?: string;
}

export interface ExperienceLocation {
  id: number | string;
  locationImage: string;
  locationTitle: string;
  cityName: string;
  locationSubtitle?: string;
  numberOfExperiences: number;
  rating?: number;
  reviewsCount?: number;
  startingPrice?: number;
  currency?: string;
  tags?: string[];
  badges?: Badge[];
  discount?: number;
  description?: string;
}
