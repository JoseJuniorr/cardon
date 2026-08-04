import {
  EXPERIENCE_LOCATION_PRESET,
  HORIZONTAL_CARD_PRESET,
  TRAVEL_PACKAGE_PRESET,
} from '../presets';
import { CardBuilder } from './card-builder';

/** Named preset entry points for common card layouts. */
export class CardBuilderFactory {
  static experienceLocation(): CardBuilder {
    return new CardBuilder().fromPreset(EXPERIENCE_LOCATION_PRESET);
  }

  static travelPackage(): CardBuilder {
    return new CardBuilder().fromPreset(TRAVEL_PACKAGE_PRESET);
  }

  static horizontal(): CardBuilder {
    return new CardBuilder().fromPreset(HORIZONTAL_CARD_PRESET);
  }

  static fromPreset(preset: Parameters<CardBuilder['fromPreset']>[0]): CardBuilder {
    return new CardBuilder().fromPreset(preset);
  }
}
