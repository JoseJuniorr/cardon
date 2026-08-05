import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideCardon } from '@cardon/angular';

/** Drop into your Angular bootstrap `providers`. */
export const exampleAppConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideCardon({
      cascade: true,
      defaults: { variant: 'outlined' },
    }),
  ],
};
