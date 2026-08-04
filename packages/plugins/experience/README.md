# @cardon/plugin-experience

Experience location preset, DTOs, and `BadgeFactory`. No closed UI.

```ts
import {
  experiencePlugin,
  BadgeFactory,
  type ExperienceLocation,
} from '@cardon/plugin-experience';
import { provideCardon } from '@cardon/angular';

provideCardon({ plugins: [experiencePlugin()] });
```
