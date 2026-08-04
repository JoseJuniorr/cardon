import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
  provideZoneChangeDetection,
} from '@angular/core';
import { provideCardon } from '@cardon/angular';
import { experiencePlugin } from '@cardon/plugin-experience';
import { travelPlugin } from '@cardon/plugin-travel';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideCardon({
      cascade: true,
      plugins: [travelPlugin(), experiencePlugin()],
    }),
  ],
};
