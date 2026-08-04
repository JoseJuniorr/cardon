import { describe, expect, it } from 'vitest';
import { createPluginRegistry, type CardonPlugin } from '../src/plugin';

describe('createPluginRegistry', () => {
  it('registers plugins and presets', () => {
    const plugin: CardonPlugin = {
      name: 'demo',
      presets: {
        compact: { maxWidth: '200px', layout: 'image-top' },
      },
    };

    const registry = createPluginRegistry([plugin]);
    registry.initialize();

    expect(registry.list()).toHaveLength(1);
    expect(registry.getPreset('compact')).toEqual({
      maxWidth: '200px',
      layout: 'image-top',
    });
  });

  it('rejects duplicate plugin names', () => {
    const registry = createPluginRegistry();
    registry.use({ name: 'a' });
    expect(() => registry.use({ name: 'a' })).toThrow(
      /Plugin already registered/,
    );
  });

  it('runs beforeResolve and afterResolve hooks', () => {
    const registry = createPluginRegistry([
      {
        name: 'hooks',
        beforeResolve({ input }) {
          return { ...input, gap: '24px' };
        },
        afterResolve({ resolved }) {
          return { ...resolved, customClass: 'hooked' };
        },
      },
    ]);
    registry.initialize();

    const resolved = registry.resolve(
      { layout: 'image-top', maxWidth: '300px' },
      { width: 800 },
    );

    expect(resolved.gap).toBe('24px');
    expect(resolved.customClass).toBe('hooked');
    expect(resolved.maxWidth).toBe('300px');
  });

  it('destroys plugins in reverse order', () => {
    const order: string[] = [];
    const registry = createPluginRegistry([
      {
        name: 'first',
        destroy() {
          order.push('first');
        },
      },
      {
        name: 'second',
        destroy() {
          order.push('second');
        },
      },
    ]);
    registry.initialize();
    registry.destroy();
    expect(order).toEqual(['second', 'first']);
    expect(registry.listPresets()).toEqual({});
  });
});
