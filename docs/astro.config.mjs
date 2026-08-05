import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://cardon-docs.example.com',
  integrations: [
    starlight({
      title: 'Cardon',
      description:
        'Framework-agnostic card layout engine. Configure any card with a builder; render headlessly in any UI.',
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/JoseJuniorr/cardon',
        },
      ],
      sidebar: [
        {
          label: 'Start',
          items: [
            { label: 'Introduction', slug: '' },
            { label: 'Getting started', slug: 'getting-started' },
            { label: 'Philosophy', slug: 'philosophy' },
          ],
        },
        {
          label: 'Guides',
          items: [
            { label: 'Core API', slug: 'guides/core' },
            { label: 'Playgrounds', slug: 'guides/playgrounds' },
            { label: 'Examples', slug: 'guides/examples' },
            { label: 'Angular', slug: 'guides/angular' },
            { label: 'React', slug: 'guides/react' },
            { label: 'Theming', slug: 'guides/theming' },
            { label: 'Plugins', slug: 'guides/plugins' },
            { label: 'Cascade & breakpoints', slug: 'guides/cascade' },
            { label: 'Migration from template', slug: 'guides/migration' },
            { label: 'Publishing to npm', slug: 'guides/publishing' },
          ],
        },
      ],
    }),
  ],
});
