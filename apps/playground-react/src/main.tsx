import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  CardBuilder,
  CardBuilderFactory,
  type CardConfig,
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

const horizontal = CardBuilderFactory.horizontal()
  .setMaxWidth('640px')
  .enableClick()
  .build();

const interactive: Partial<CardConfig> = new CardBuilder()
  .setLayout('image-top')
  .setVariant('outlined')
  .setMaxWidth('320px')
  .setImageHeight('200px')
  .enableClick()
  .enableHover()
  .setHoverScale(1.03)
  .build();

function App() {
  const [last, setLast] = useState('');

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
          Headless <code>CardonCard</code> with the same core cascade and theme
          tokens as Angular.
        </p>
        {last ? <p className="pg-toast">Clicked: {last}</p> : null}
      </header>

      <main className="pg-main">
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
              content={
                <p className="pg-muted">Florianópolis · ★ 4.8</p>
              }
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

        <section className="pg-section">
          <h2>Interactive</h2>
          <CardonCard
            config={interactive}
            onCardClick={() => setLast('interactive')}
            onCardHover={(h) => setLast(h ? 'hover on' : 'hover off')}
            image={
              <img
                src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop"
                alt="Mountains"
              />
            }
            content={
              <>
                <strong>Outlined hover card</strong>
                <p className="pg-muted">Hover + click events</p>
              </>
            }
          />
        </section>
      </main>
    </CardonProvider>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
