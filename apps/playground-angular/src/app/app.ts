import { Component } from '@angular/core';
import { CardonCard } from '@cardon/angular';
import {
  CardBuilder,
  CardBuilderFactory,
  HORIZONTAL_CARD_PRESET,
  type CardConfig,
} from '@cardon/core';
import {
  BadgeFactory,
  EXPERIENCE_LOCATION_PRESET,
  type ExperienceLocation,
} from '@cardon/plugin-experience';
import {
  TRAVEL_PACKAGE_PRESET,
  type TravelPackage,
} from '@cardon/plugin-travel';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CardonCard],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  readonly experiencePreset = EXPERIENCE_LOCATION_PRESET;
  readonly travelPreset = TRAVEL_PACKAGE_PRESET;
  readonly horizontalPreset = HORIZONTAL_CARD_PRESET;

  readonly customOverlay = new CardBuilder()
    .setLayout('image-overlay')
    .setMaxWidth('360px')
    .setImageHeight('320px')
    .setOverlay(0.35, 'rgba(15, 118, 110, 0.45)', true)
    .enableHover()
    .enableClick()
    .setHoverScale(1.04)
    .setContentPadding('20px')
    .build();

  readonly responsiveConfig = CardBuilderFactory.horizontal()
    .setMaxWidth('640px')
    .enableClick()
    .build();

  readonly interactiveConfig = new CardBuilder()
    .setLayout('image-top')
    .setMaxWidth('320px')
    .setImageHeight('200px')
    .enableClick()
    .enableHover()
    .setHoverScale(1.03)
    .setVariant('outlined')
    .build();

  readonly locations: ExperienceLocation[] = [
    {
      id: 1,
      locationTitle: 'Florianópolis',
      cityName: 'Santa Catarina',
      locationImage:
        'https://images.unsplash.com/photo-1566552881560-0be862a7c445?w=400&h=500&fit=crop',
      numberOfExperiences: 12,
      badges: [BadgeFactory.featured()],
    },
    {
      id: 2,
      locationTitle: 'Gramado',
      cityName: 'Rio Grande do Sul',
      locationImage:
        'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&h=500&fit=crop',
      numberOfExperiences: 8,
      discount: 15,
      badges: [BadgeFactory.discount(15)],
    },
    {
      id: 3,
      locationTitle: 'Bonito',
      cityName: 'Mato Grosso do Sul',
      locationImage:
        'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&h=500&fit=crop',
      numberOfExperiences: 15,
      badges: [BadgeFactory.new()],
    },
  ];

  readonly packages: TravelPackage[] = [
    {
      id: 1,
      packageName: 'Coast weekend',
      packageImage:
        'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&h=400&fit=crop',
      packageRating: 4.8,
      packageLocation: 'Florianópolis, SC',
      packageDescription: 'Beaches, dunes, and fresh seafood.',
      packagePrice: 'R$ 1.290',
      packageDuration: '3 days',
      isFavorited: true,
    },
    {
      id: 2,
      packageName: 'Mountain escape',
      packageImage:
        'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&h=400&fit=crop',
      packageRating: 4.9,
      packageLocation: 'Gramado, RS',
      packageDescription: 'Cabins, trails, and chocolate.',
      packagePrice: 'R$ 1.850',
      packageDuration: '4 days',
    },
  ];

  lastClick = '';

  onCardClick(label: string): void {
    this.lastClick = label;
  }

  favoriteLabel(pkg: TravelPackage): string {
    return pkg.isFavorited ? '♥' : '♡';
  }

  asConfig(config: Partial<CardConfig>): Partial<CardConfig> {
    return config;
  }
}
