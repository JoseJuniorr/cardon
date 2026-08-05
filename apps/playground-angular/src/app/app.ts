import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CardonCard } from '@cardon/angular';
import {
  CardBuilder,
  CardBuilderFactory,
  type CardConfig,
  type CardLayout,
  type CardVariant,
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

type Tab = 'studio' | 'showcase' | 'recipes';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CardonCard, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  readonly tabs: { id: Tab; label: string }[] = [
    { id: 'studio', label: 'Live studio' },
    { id: 'showcase', label: 'Showcase' },
    { id: 'recipes', label: 'Recipes' },
  ];

  readonly layouts: CardLayout[] = [
    'image-top',
    'image-overlay',
    'image-bottom',
    'image-left',
    'image-right',
  ];
  readonly variants: CardVariant[] = ['raised', 'outlined', 'filled'];

  readonly tab = signal<Tab>('studio');
  readonly lastClick = signal('');

  readonly layout = signal<CardLayout>('image-top');
  readonly variant = signal<CardVariant>('outlined');
  readonly maxWidth = signal('320px');
  readonly imageHeight = signal('200px');
  readonly contentPadding = signal('16px');
  readonly hoverScale = signal(1.03);
  readonly overlayOpacity = signal(0);
  readonly simulatedWidth = signal(1024);
  readonly clickable = signal(true);
  readonly hoverable = signal(true);
  readonly disabled = signal(false);

  readonly experiencePreset = EXPERIENCE_LOCATION_PRESET;
  readonly travelPreset = TRAVEL_PACKAGE_PRESET;

  readonly responsiveConfig = CardBuilderFactory.horizontal()
    .setMaxWidth('640px')
    .enableClick()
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
      badges: [BadgeFactory.discount(15)],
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
  ];

  readonly studioConfig = computed(() => this.buildStudioConfig());
  readonly studioCode = computed(() => this.buildStudioSnippet());

  readonly recipes = [
    {
      title: 'Angular provideCardon + card',
      code: `provideCardon({ cascade: true, defaults: { variant: 'outlined' } });

readonly config = new CardBuilder()
  .setLayout('image-top')
  .setMaxWidth('320px')
  .enableClick()
  .build();

<cardon-card [config]="config" (cardClick)="onClick($event)">
  <img cardon-image src="…" alt="" />
  <div cardon-header><strong>Title</strong></div>
  <div cardon-content>Body</div>
</cardon-card>`,
    },
    {
      title: 'Travel preset',
      code: `import { CardBuilderFactory } from '@cardon/core';

const config = CardBuilderFactory.travelPackage()
  .setMaxWidth('360px')
  .build();`,
    },
    {
      title: 'Cascade breakpoints',
      code: `new CardBuilder()
  .setLayout('image-left')
  .setImageWidth('40%')
  .addBreakpoint('xs', {
    layout: 'image-top',
    imageWidth: '100%',
    imageHeight: '200px',
  })
  .build();`,
    },
  ];

  setTab(tab: Tab): void {
    this.tab.set(tab);
  }

  onCardClick(label: string): void {
    this.lastClick.set(label);
  }

  favoriteLabel(pkg: TravelPackage): string {
    return pkg.isFavorited ? '♥' : '♡';
  }

  async copy(text: string): Promise<void> {
    await navigator.clipboard.writeText(text);
    this.lastClick.set('copied');
  }

  private buildStudioConfig(): Partial<CardConfig> {
    const builder = new CardBuilder()
      .setLayout(this.layout())
      .setVariant(this.variant())
      .setMaxWidth(this.maxWidth())
      .setImageHeight(this.imageHeight())
      .setContentPadding(this.contentPadding())
      .setHoverScale(this.hoverScale())
      .setDisabled(this.disabled());

    if (this.clickable()) builder.enableClick();
    else builder.disableClick();
    if (this.hoverable()) builder.enableHover();
    else builder.disableHover();
    if (this.overlayOpacity() > 0) {
      builder.setOverlay(this.overlayOpacity(), 'rgba(15, 118, 110, 0.4)', true);
    }
    if (this.layout() === 'image-left' || this.layout() === 'image-right') {
      builder.setImageWidth('40%').addBreakpoint('xs', {
        layout: 'image-top',
        imageWidth: '100%',
        imageHeight: '180px',
      });
    }
    return builder.build();
  }

  private buildStudioSnippet(): string {
    const overlay =
      this.overlayOpacity() > 0
        ? `\n  .setOverlay(${this.overlayOpacity()}, 'rgba(15, 118, 110, 0.4)', true)`
        : '';
    return `import { CardBuilder } from '@cardon/core';
import { provideCardon, CardonCard } from '@cardon/angular';

// providers
provideCardon({ cascade: true });

// component
readonly config = new CardBuilder()
  .setLayout('${this.layout()}')
  .setVariant('${this.variant()}')
  .setMaxWidth('${this.maxWidth()}')
  .setImageHeight('${this.imageHeight()}')
  .setContentPadding('${this.contentPadding()}')
  .setHoverScale(${this.hoverScale()})${
      this.clickable() ? '\n  .enableClick()' : '\n  .disableClick()'
    }${this.hoverable() ? '\n  .enableHover()' : '\n  .disableHover()'}${
      this.disabled() ? '\n  .setDisabled(true)' : ''
    }${overlay}
  .build();

// template
<cardon-card [config]="config" [width]="${this.simulatedWidth()}" (cardClick)="onClick($event)">
  <img cardon-image src="…" alt="" />
  <div cardon-header><strong>Title</strong></div>
  <div cardon-content>Body copy</div>
  <div cardon-actions><button type="button">Action</button></div>
</cardon-card>`;
  }
}
