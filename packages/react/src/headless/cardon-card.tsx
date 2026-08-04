import {
  useMemo,
  useState,
  type FocusEvent,
  type MouseEvent,
  type ReactNode,
} from 'react';
import {
  resolveCardConfig,
  resolveCardView,
  type CardConfig,
} from '@cardon/core';
import { useCardonContext } from './cardon-provider';
import { toCssProperties } from './style-record';

export interface CardonCardProps {
  config?: Partial<CardConfig>;
  /** Explicit width override (testing / controlled layout). */
  width?: number;
  className?: string;
  image?: ReactNode;
  overlayTopLeft?: ReactNode;
  overlayTopRight?: ReactNode;
  overlayBottomLeft?: ReactNode;
  overlayBottomRight?: ReactNode;
  overlayCenter?: ReactNode;
  header?: ReactNode;
  content?: ReactNode;
  footer?: ReactNode;
  actions?: ReactNode;
  /** Extra content projected into the content region. */
  children?: ReactNode;
  onCardClick?: (event: MouseEvent<HTMLElement>) => void;
  onCardHover?: (hovered: boolean) => void;
  onCardFocus?: (event: FocusEvent<HTMLElement>) => void;
  onCardBlur?: (event: FocusEvent<HTMLElement>) => void;
}

export function CardonCard({
  config,
  width: widthOverride,
  className,
  image,
  overlayTopLeft,
  overlayTopRight,
  overlayBottomLeft,
  overlayBottomRight,
  overlayCenter,
  header,
  content,
  footer,
  actions,
  children,
  onCardClick,
  onCardHover,
  onCardFocus,
  onCardBlur,
}: CardonCardProps) {
  const ctx = useCardonContext();
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  const width =
    widthOverride ??
    ctx?.width ??
    (typeof window !== 'undefined' ? window.innerWidth : ctx?.options.initialWidth ?? 1024);

  const cascade = ctx?.options.cascade !== false;
  const defaults = ctx?.options.defaults;

  const view = useMemo(() => {
    const resolved = ctx?.registry
      ? ctx.registry.resolve(config, { width, cascade, defaults })
      : resolveCardConfig(config, { width, cascade, defaults });
    return resolveCardView(resolved, { hovered, focused });
  }, [ctx?.registry, config, width, cascade, defaults, hovered, focused]);

  const rootClass = className
    ? `${view.className} ${className}`
    : view.className;

  const tabIndex = view.config.disabled ? -1 : (view.config.tabindex ?? 0);

  return (
    <article
      className={rootClass}
      style={toCssProperties(view.rootStyle)}
      role={view.config.role}
      tabIndex={tabIndex}
      aria-label={view.config.ariaLabel}
      aria-disabled={view.config.disabled || undefined}
      onClick={(event) => {
        if (!view.config.disabled && view.config.clickable) {
          onCardClick?.(event);
        }
      }}
      onMouseEnter={() => {
        if (view.config.hoverable && !view.config.disabled) {
          setHovered(true);
          onCardHover?.(true);
        }
      }}
      onMouseLeave={() => {
        if (view.config.hoverable && !view.config.disabled) {
          setHovered(false);
          onCardHover?.(false);
        }
      }}
      onFocus={(event) => {
        if (!view.config.disabled) {
          setFocused(true);
          onCardFocus?.(event);
        }
      }}
      onBlur={(event) => {
        setFocused(false);
        onCardBlur?.(event);
      }}
    >
      <div className="cardon-card__root">
        <div className="cardon-card__visual">
          <div
            className="cardon-card__image"
            style={toCssProperties(view.imageStyle)}
          >
            {image}
            {view.hasOverlay ? (
              <div
                className="cardon-card__overlay"
                style={toCssProperties(view.overlayStyle)}
              />
            ) : null}
            <div className="cardon-card__overlay-slot cardon-card__overlay-slot--top-left">
              {overlayTopLeft}
            </div>
            <div className="cardon-card__overlay-slot cardon-card__overlay-slot--top-right">
              {overlayTopRight}
            </div>
            <div className="cardon-card__overlay-slot cardon-card__overlay-slot--bottom-left">
              {overlayBottomLeft}
            </div>
            <div className="cardon-card__overlay-slot cardon-card__overlay-slot--bottom-right">
              {overlayBottomRight}
            </div>
            <div className="cardon-card__overlay-slot cardon-card__overlay-slot--center">
              {overlayCenter}
            </div>
          </div>
        </div>

        <div
          className="cardon-card__body"
          style={toCssProperties(view.contentStyle)}
        >
          <div className="cardon-card__header">{header}</div>
          <div className="cardon-card__content">
            {content}
            {children}
          </div>
          <div className="cardon-card__footer">{footer}</div>
          <div className="cardon-card__actions">{actions}</div>
        </div>
      </div>
    </article>
  );
}
