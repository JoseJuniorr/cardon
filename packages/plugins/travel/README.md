# @cardon/plugin-travel

Travel package preset, DTO, and plugin registration. No closed UI.

```ts
import { travelPlugin, TRAVEL_PACKAGE_PRESET, type TravelPackage } from '@cardon/plugin-travel';
import { provideCardon } from '@cardon/angular';

provideCardon({ plugins: [travelPlugin()] });
```
