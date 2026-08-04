import {
  resolveCardConfig,
  type ResolveCardConfigOptions,
} from '../resolve';
import type { CardConfig } from '../types';

export interface PluginContext {
  registerPreset(name: string, preset: CardConfig): void;
  getPreset(name: string): CardConfig | undefined;
  listPresets(): Readonly<Record<string, CardConfig>>;
}

export interface BeforeResolveHookContext {
  input: Partial<CardConfig> | undefined;
  width: number;
  cascade: boolean;
  ctx: PluginContext;
}

export interface AfterResolveHookContext {
  input: Partial<CardConfig> | undefined;
  resolved: CardConfig;
  width: number;
  cascade: boolean;
  ctx: PluginContext;
}

/**
 * Cardon plugin — contribute presets and optional resolve hooks.
 * Domain packages (`@cardon/plugin-travel`, etc.) implement this contract.
 */
export interface CardonPlugin {
  name: string;
  /** Presets registered during `initialize`. */
  presets?: Record<string, CardConfig>;
  initialize?(ctx: PluginContext): void;
  destroy?(ctx: PluginContext): void;
  /** Patch the input config before core resolution. */
  beforeResolve?(
    ctx: BeforeResolveHookContext,
  ): Partial<CardConfig> | void;
  /** Patch the resolved leaf config after cascade merge. */
  afterResolve?(
    ctx: AfterResolveHookContext,
  ): Partial<CardConfig> | void;
}

export interface PluginRegistry {
  use(plugin: CardonPlugin): void;
  initialize(): void;
  destroy(): void;
  list(): readonly CardonPlugin[];
  getPreset(name: string): CardConfig | undefined;
  listPresets(): Readonly<Record<string, CardConfig>>;
  /**
   * Resolve config through plugin hooks + core cascade.
   * Call `initialize()` first if plugins contribute presets/hooks.
   */
  resolve(
    config: Partial<CardConfig> | undefined,
    options: ResolveCardConfigOptions,
  ): CardConfig;
}

export function createPluginRegistry(
  initialPlugins: CardonPlugin[] = [],
): PluginRegistry {
  const plugins: CardonPlugin[] = [];
  const presets: Record<string, CardConfig> = {};
  let initialized = false;

  const ctx = (): PluginContext => ({
    registerPreset(name, preset) {
      if (presets[name]) {
        throw new Error(`Preset already registered: ${name}`);
      }
      presets[name] = preset;
    },
    getPreset(name) {
      return presets[name];
    },
    listPresets() {
      return presets;
    },
  });

  const registry: PluginRegistry = {
    use(plugin) {
      if (plugins.some((p) => p.name === plugin.name)) {
        throw new Error(`Plugin already registered: ${plugin.name}`);
      }
      plugins.push(plugin);
      if (initialized) {
        registerPluginPresets(plugin, ctx());
        plugin.initialize?.(ctx());
      }
    },
    initialize() {
      if (initialized) return;
      for (const plugin of plugins) {
        registerPluginPresets(plugin, ctx());
        plugin.initialize?.(ctx());
      }
      initialized = true;
    },
    destroy() {
      [...plugins].reverse().forEach((p) => p.destroy?.(ctx()));
      for (const key of Object.keys(presets)) delete presets[key];
      initialized = false;
    },
    list: () => plugins,
    getPreset(name) {
      return presets[name];
    },
    listPresets() {
      return presets;
    },
    resolve(config, options) {
      const cascade = options.cascade !== false;
      let input = config ? { ...config } : undefined;

      for (const plugin of plugins) {
        const patch = plugin.beforeResolve?.({
          input,
          width: options.width,
          cascade,
          ctx: ctx(),
        });
        if (patch) {
          input = { ...input, ...patch };
        }
      }

      let resolved = resolveCardConfig(input, options);

      for (const plugin of plugins) {
        const patch = plugin.afterResolve?.({
          input,
          resolved,
          width: options.width,
          cascade,
          ctx: ctx(),
        });
        if (patch) {
          const { breakpoints: _bp, ...flat } = patch;
          resolved = { ...resolved, ...flat };
        }
      }

      return resolved;
    },
  };

  initialPlugins.forEach((p) => registry.use(p));
  return registry;
}

function registerPluginPresets(
  plugin: CardonPlugin,
  context: PluginContext,
): void {
  if (!plugin.presets) return;
  for (const [name, preset] of Object.entries(plugin.presets)) {
    context.registerPreset(name, preset);
  }
}
