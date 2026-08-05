import { StrictMode, useMemo, useState, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import {
  CardBuilder,
  CardBuilderFactory,
  type CardConfig,
  type CardLayout,
  type CardVariant,
} from '@cardon/core';
import { CardonCard, CardonProvider } from '@cardon/react';
import {
  BadgeFactory,
  EXPERIENCE_LOCATION_PRESET,
  experiencePlugin,
} from '@cardon/plugin-experience';
import { TRAVEL_PACKAGE_PRESET, travelPlugin } from '@cardon/plugin-travel';
import '@cardon/theme-default';
import './styles.css';

type Tab = 'studio' | 'showcase' | 'recipes';

const LAYOUTS: CardLayout[] = [
  'image-top',
  'image-overlay',
  'image-bottom',
  'image-left',
  'image-right',
];

const VARIANTS: CardVariant[] = ['raised', 'outlined', 'filled'];

interface StudioState {
  layout: CardLayout;
  variant: CardVariant;
  maxWidth: string;
  imageHeight: string;
  clickable: boolean;
  hoverable: boolean;
  disabled: boolean;
  hoverScale: number;
  overlayOpacity: number;
  contentPadding: string;
  simulatedWidth: number;
}

const initialStudio: StudioState = {
  layout: 'image-top',
  variant: 'outlined',
  maxWidth: '320px',
  imageHeight: '200px',
  clickable: true,
  hoverable: true,
  disabled: false,
  hoverScale: 1.03,
  overlayOpacity: 0,
  contentPadding: '16px',
  simulatedWidth: 1024,
};

function buildStudioConfig(state: StudioState): Partial<CardConfig> {
  const builder = new CardBuilder()
    .setLayout(state.layout)
    .setVariant(state.variant)
    .setMaxWidth(state.maxWidth)
    .setImageHeight(state.imageHeight)
    .setContentPadding(state.contentPadding)
    .setHoverScale(state.hoverScale)
    .setDisabled(state.disabled);

  if (state.clickable) builder.enableClick();
  else builder.disableClick();
  if (state.hoverable) builder.enableHover();
  else builder.disableHover();
  if (state.overlayOpacity > 0) {
    builder.setOverlay(state.overlayOpacity, 'rgba(15, 118, 110, 0.4)', true);
  }
  if (state.layout === 'image-left' || state.layout === 'image-right') {
    builder
      .setImageWidth('40%')
      .addBreakpoint('xs', {
        layout: 'image-top',
        imageWidth: '100%',
        imageHeight: '180px',
      });
  }
  return builder.build();
}

function studioSnippet(state: StudioState): string {
  const overlay =
    state.overlayOpacity > 0
      ? `\n  .setOverlay(${state.overlayOpacity}, 'rgba(15, 118, 110, 0.4)', true)`
      : '';
  return `import { CardBuilder } from '@cardon/core';
import { CardonCard, CardonProvider } from '@cardon/react';
import '@cardon/theme-default';

const config = new CardBuilder()
  .setLayout('${state.layout}')
  .setVariant('${state.variant}')
  .setMaxWidth('${state.maxWidth}')
  .setImageHeight('${state.imageHeight}')
  .setContentPadding('${state.contentPadding}')
  .setHoverScale(${state.hoverScale})${
    state.clickable ? '\n  .enableClick()' : '\n  .disableClick()'
  }${state.hoverable ? '\n  .enableHover()' : '\n  .disableHover()'}${
    state.disabled ? '\n  .setDisabled(true)' : ''
  }${overlay}
  .build();

export function Example() {
  return (
    <CardonProvider options={{ cascade: true }}>
      <CardonCard
        config={config}
        width={${state.simulatedWidth}}
        image={<img src="…" alt="" />}
        header={<strong>Title</strong>}
        content={<p>Body copy</p>}
        actions={<button type="button">Action</button>}
        onCardClick={() => console.log('clicked')}
      />
    </CardonProvider>
  );
}`;
}

const RECIPE_ANGULAR = `// app.config.ts
provideCardon({ cascade: true, defaults: { variant: 'outlined' } });

// component
readonly config = new CardBuilder()
  .setLayout('image-top')
  .setMaxWidth('320px')
  .enableClick()
  .build();

// template
<cardon-card [config]="config" (cardClick)="onClick($event)">
  <img cardon-image src="…" alt="" />
  <div cardon-header><strong>Title</strong></div>
  <div cardon-content>Body</div>
</cardon-card>`;

const RECIPE_TRAVEL = `import { CardBuilderFactory } from '@cardon/core';
import { TRAVEL_PACKAGE_PRESET } from '@cardon/plugin-travel';

const config = CardBuilderFactory.travelPackage()
  .setMaxWidth('360px')
  .build();
// or use TRAVEL_PACKAGE_PRESET directly`;

const RECIPE_CASCADE = `new CardBuilder()
  .setLayout('image-left')
  .setImageWidth('40%')
  .addBreakpoint('xs', {
    layout: 'image-top',
    imageWidth: '100%',
    imageHeight: '200px',
  })
  .build();
// cascade (default) merges xs → active`;

function Nav({
  tab,
  onChange,
}: {
  tab: Tab;
  onChange: (tab: Tab) => void;
}) {
  return (
    <nav className="pg-nav" aria-label="Playground sections">
      {(
        [
          ['studio', 'Live studio'],
          ['showcase', 'Showcase'],
          ['recipes', 'Recipes'],
        ] as const
      ).map(([id, label]) => (
        <button
          key={id}
          type="button"
          className={tab === id ? 'is-active' : undefined}
          onClick={() => onChange(id)}
        >
          {label}
        </button>
      ))}
    </nav>
  );
}

function Studio({
  state,
  setState,
  last,
  setLast,
}: {
  state: StudioState;
  setState: (next: StudioState) => void;
  last: string;
  setLast: (value: string) => void;
}) {
  const config = useMemo(() => buildStudioConfig(state), [state]);
  const code = useMemo(() => studioSnippet(state), [state]);

  const patch = <K extends keyof StudioState>(key: K, value: StudioState[K]) =>
    setState({ ...state, [key]: value });

  return (
    <section className="pg-studio">
      <div className="pg-studio__controls">
        <h2>Controls</h2>
        <label>
          Layout
          <select
            value={state.layout}
            onChange={(e) => patch('layout', e.target.value as CardLayout)}
          >
            {LAYOUTS.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>
        </label>
        <label>
          Variant
          <select
            value={state.variant}
            onChange={(e) => patch('variant', e.target.value as CardVariant)}
          >
            {VARIANTS.map((v) => (
              <option key={v} value={v}>
                {v}
              </option>
            ))}
          </select>
        </label>
        <label>
          Max width
          <input
            value={state.maxWidth}
            onChange={(e) => patch('maxWidth', e.target.value)}
          />
        </label>
        <label>
          Image height
          <input
            value={state.imageHeight}
            onChange={(e) => patch('imageHeight', e.target.value)}
          />
        </label>
        <label>
          Content padding
          <input
            value={state.contentPadding}
            onChange={(e) => patch('contentPadding', e.target.value)}
          />
        </label>
        <label>
          Hover scale
          <input
            type="number"
            step="0.01"
            min="1"
            max="1.2"
            value={state.hoverScale}
            onChange={(e) => patch('hoverScale', Number(e.target.value))}
          />
        </label>
        <label>
          Overlay opacity
          <input
            type="range"
            min="0"
            max="0.8"
            step="0.05"
            value={state.overlayOpacity}
            onChange={(e) => patch('overlayOpacity', Number(e.target.value))}
          />
          <span>{state.overlayOpacity}</span>
        </label>
        <label>
          Simulated width (cascade)
          <input
            type="range"
            min="320"
            max="1440"
            step="20"
            value={state.simulatedWidth}
            onChange={(e) => patch('simulatedWidth', Number(e.target.value))}
          />
          <span>{state.simulatedWidth}px</span>
        </label>
        <fieldset className="pg-checks">
          <label>
            <input
              type="checkbox"
              checked={state.clickable}
              onChange={(e) => patch('clickable', e.target.checked)}
            />
            Clickable
          </label>
          <label>
            <input
              type="checkbox"
              checked={state.hoverable}
              onChange={(e) => patch('hoverable', e.target.checked)}
            />
            Hoverable
          </label>
          <label>
            <input
              type="checkbox"
              checked={state.disabled}
              onChange={(e) => patch('disabled', e.target.checked)}
            />
            Disabled
          </label>
        </fieldset>
        {last ? <p className="pg-toast">Event: {last}</p> : null}
      </div>

      <div className="pg-studio__preview">
        <h2>Preview</h2>
        <CardonCard
          config={config}
          width={state.simulatedWidth}
          onCardClick={() => setLast('click')}
          onCardHover={(h) => setLast(h ? 'hover on' : 'hover off')}
          image={
            <img
              src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=800&h=500&fit=crop"
              alt="Preview"
            />
          }
          overlayTopLeft={
            state.overlayOpacity > 0 ? (
              <span className="pg-badge">Live</span>
            ) : undefined
          }
          header={<strong>Live studio card</strong>}
          content={
            <p className="pg-muted">
              Tweaking controls rebuilds config via CardBuilder and re-resolves
              at {state.simulatedWidth}px.
            </p>
          }
          actions={<button type="button">Action</button>}
        />
      </div>

      <div className="pg-studio__code">
        <div className="pg-code-head">
          <h2>Implementation</h2>
          <button
            type="button"
            onClick={() => navigator.clipboard.writeText(code)}
          >
            Copy
          </button>
        </div>
        <pre>
          <code>{code}</code>
        </pre>
      </div>
    </section>
  );
}

function Showcase({ setLast }: { setLast: (v: string) => void }) {
  const horizontal = CardBuilderFactory.horizontal()
    .setMaxWidth('640px')
    .enableClick()
    .build();

  return (
    <div className="pg-stack">
      <section className="pg-section">
        <h2>Experience preset</h2>
        <div className="pg-grid pg-grid--compact">
          <CardonCard
            config={EXPERIENCE_LOCATION_PRESET}
            onCardClick={() => setLast('Florianópolis')}
            image={
              <img
                src="https://images.unsplash.com/photo-1566552881560-0be862a7c445?w=400&h=500&fit=crop"
                alt="Florianópolis"
              />
            }
            overlayTopLeft={
              <span className="pg-badge">
                {BadgeFactory.featured().icon} Featured
              </span>
            }
            content={
              <div className="pg-overlay-copy">
                <strong>Florianópolis</strong>
                <span>12 experiences</span>
              </div>
            }
          />
        </div>
      </section>

      <section className="pg-section">
        <h2>Travel preset</h2>
        <div className="pg-grid">
          <CardonCard
            config={TRAVEL_PACKAGE_PRESET}
            onCardClick={() => setLast('Coast weekend')}
            image={
              <img
                src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&h=400&fit=crop"
                alt="Coast"
              />
            }
            overlayTopRight={<span className="pg-fav">♥</span>}
            header={<strong>Coast weekend</strong>}
            content={<p className="pg-muted">Florianópolis · ★ 4.8</p>}
            footer={<strong>R$ 1.290</strong>}
          />
        </div>
      </section>

      <section className="pg-section">
        <h2>Horizontal + cascade</h2>
        <CardonCard
          config={horizontal}
          onCardClick={() => setLast('horizontal')}
          image={
            <img
              src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&h=500&fit=crop"
              alt="Travel"
            />
          }
          header={<strong>Responsive horizontal card</strong>}
          content={
            <p className="pg-muted">
              Stacks on xs via preset breakpoints (mobile-first cascade).
            </p>
          }
          actions={<button type="button">Details</button>}
        />
      </section>
    </div>
  );
}

function Recipes() {
  const items: { title: string; code: string }[] = [
    { title: 'React live pattern', code: studioSnippet(initialStudio) },
    { title: 'Angular standalone', code: RECIPE_ANGULAR },
    { title: 'Travel preset', code: RECIPE_TRAVEL },
    { title: 'Cascade breakpoints', code: RECIPE_CASCADE },
  ];

  return (
    <div className="pg-stack">
      {items.map((item) => (
        <section key={item.title} className="pg-section">
          <div className="pg-code-head">
            <h2>{item.title}</h2>
            <button
              type="button"
              onClick={() => navigator.clipboard.writeText(item.code)}
            >
              Copy
            </button>
          </div>
          <pre>
            <code>{item.code}</code>
          </pre>
        </section>
      ))}
    </div>
  );
}

function App() {
  const [tab, setTab] = useState<Tab>('studio');
  const [studio, setStudio] = useState<StudioState>(initialStudio);
  const [last, setLast] = useState('');

  let body: ReactNode;
  if (tab === 'studio') {
    body = (
      <Studio
        state={studio}
        setState={setStudio}
        last={last}
        setLast={setLast}
      />
    );
  } else if (tab === 'showcase') {
    body = <Showcase setLast={setLast} />;
  } else {
    body = <Recipes />;
  }

  return (
    <CardonProvider
      options={{
        cascade: true,
        plugins: [travelPlugin(), experiencePlugin()],
      }}
    >
      <header className="pg-hero">
        <p className="pg-eyebrow">Cardon</p>
        <h1>React playground</h1>
        <p className="pg-lead">
          Interactive studio with live CardBuilder controls, generated
          implementation code, showcase presets, and copy-paste recipes.
        </p>
        <Nav tab={tab} onChange={setTab} />
      </header>
      <main className="pg-main">{body}</main>
    </CardonProvider>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
