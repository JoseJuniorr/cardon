import { NgStyle } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import {
  resolveCardConfig,
  resolveCardView,
  type CardConfig,
} from '@cardon/core';
import { CARDON_OPTIONS, CARDON_PLUGIN_REGISTRY } from './cardon.tokens.js';
import { CardonViewport } from './cardon-viewport.js';
import { toStyleRecord } from './style-record.js';

/**
 * Headless card host. Chrome comes from `@cardon/theme-default` (or consumer tokens).
 *
 * Slots (attribute selectors):
 * `cardon-image`, `cardon-overlay-top-left|top-right|bottom-left|bottom-right|center`,
 * `cardon-header`, `cardon-content`, `cardon-footer`, `cardon-actions`.
 */
@Component({
  selector: 'cardon-card',
  standalone: true,
  imports: [NgStyle],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'view().className',
    '[style]': 'rootStyle()',
    '[attr.role]': 'view().config.role || null',
    '[attr.tabindex]': 'tabIndex()',
    '[attr.aria-label]': 'view().config.ariaLabel || null',
    '[attr.aria-disabled]': 'view().config.disabled ? true : null',
    '(click)': 'onClick($event)',
    '(mouseenter)': 'onMouseEnter()',
    '(mouseleave)': 'onMouseLeave()',
    '(focus)': 'onFocus($event)',
    '(blur)': 'onBlur($event)',
  },
  template: `
    <div class="cardon-card__root">
      <div class="cardon-card__visual">
        <div class="cardon-card__image" [ngStyle]="imageStyle()">
          <ng-content select="[cardon-image]" />

          @if (view().hasOverlay) {
            <div class="cardon-card__overlay" [ngStyle]="overlayStyle()"></div>
          }

          <div class="cardon-card__overlay-slot cardon-card__overlay-slot--top-left">
            <ng-content select="[cardon-overlay-top-left]" />
          </div>
          <div class="cardon-card__overlay-slot cardon-card__overlay-slot--top-right">
            <ng-content select="[cardon-overlay-top-right]" />
          </div>
          <div class="cardon-card__overlay-slot cardon-card__overlay-slot--bottom-left">
            <ng-content select="[cardon-overlay-bottom-left]" />
          </div>
          <div class="cardon-card__overlay-slot cardon-card__overlay-slot--bottom-right">
            <ng-content select="[cardon-overlay-bottom-right]" />
          </div>
          <div class="cardon-card__overlay-slot cardon-card__overlay-slot--center">
            <ng-content select="[cardon-overlay-center]" />
          </div>
        </div>
      </div>

      <div class="cardon-card__body" [ngStyle]="contentStyle()">
        <div class="cardon-card__header">
          <ng-content select="[cardon-header]" />
        </div>
        <div class="cardon-card__content">
          <ng-content select="[cardon-content]" />
          <ng-content />
        </div>
        <div class="cardon-card__footer">
          <ng-content select="[cardon-footer]" />
        </div>
        <div class="cardon-card__actions">
          <ng-content select="[cardon-actions]" />
        </div>
      </div>
    </div>
  `,
})
export class CardonCard {
  private readonly options = inject(CARDON_OPTIONS, { optional: true });
  private readonly registry = inject(CARDON_PLUGIN_REGISTRY, { optional: true });
  private readonly viewport = inject(CardonViewport, { optional: true });

  /** Local card config (merged after DI defaults). */
  readonly config = input<Partial<CardConfig> | undefined>(undefined);

  /**
   * Explicit viewport width override (testing / controlled layout).
   * When omitted, uses {@link CardonViewport} or SSR `initialWidth`.
   */
  readonly width = input<number | undefined>(undefined);

  readonly cardClick = output<MouseEvent>();
  readonly cardHover = output<boolean>();
  readonly cardFocus = output<FocusEvent>();
  readonly cardBlur = output<FocusEvent>();

  protected readonly hovered = signal(false);
  protected readonly focused = signal(false);

  protected readonly resolvedWidth = computed(() => {
    const explicit = this.width();
    if (explicit != null) return explicit;
    if (this.viewport) return this.viewport.width();
    if (typeof window !== 'undefined') return window.innerWidth;
    return this.options?.initialWidth ?? 1024;
  });

  protected readonly view = computed(() => {
    const width = this.resolvedWidth();
    const cascade = this.options?.cascade !== false;
    const inputConfig = this.config();
    const defaults = this.options?.defaults;

    const resolved = this.registry
      ? this.registry.resolve(inputConfig, { width, cascade, defaults })
      : resolveCardConfig(inputConfig, { width, cascade, defaults });

    return resolveCardView(resolved, {
      hovered: this.hovered(),
      focused: this.focused(),
    });
  });

  protected readonly rootStyle = computed(() =>
    toStyleRecord(this.view().rootStyle),
  );
  protected readonly imageStyle = computed(() =>
    toStyleRecord(this.view().imageStyle),
  );
  protected readonly overlayStyle = computed(() =>
    toStyleRecord(this.view().overlayStyle),
  );
  protected readonly contentStyle = computed(() =>
    toStyleRecord(this.view().contentStyle),
  );

  protected readonly tabIndex = computed(() => {
    const cfg = this.view().config;
    return cfg.disabled ? -1 : (cfg.tabindex ?? 0);
  });

  protected onClick(event: MouseEvent): void {
    const cfg = this.view().config;
    if (!cfg.disabled && cfg.clickable) {
      this.cardClick.emit(event);
    }
  }

  protected onMouseEnter(): void {
    const cfg = this.view().config;
    if (cfg.hoverable && !cfg.disabled) {
      this.hovered.set(true);
      this.cardHover.emit(true);
    }
  }

  protected onMouseLeave(): void {
    const cfg = this.view().config;
    if (cfg.hoverable && !cfg.disabled) {
      this.hovered.set(false);
      this.cardHover.emit(false);
    }
  }

  protected onFocus(event: FocusEvent): void {
    if (!this.view().config.disabled) {
      this.focused.set(true);
      this.cardFocus.emit(event);
    }
  }

  protected onBlur(event: FocusEvent): void {
    this.focused.set(false);
    this.cardBlur.emit(event);
  }
}
