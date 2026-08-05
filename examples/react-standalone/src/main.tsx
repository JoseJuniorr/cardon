import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { CardBuilder } from '@cardon/core';
import { CardonCard, CardonProvider } from '@cardon/react';
import '@cardon/theme-default';
import './styles.css';

const config = new CardBuilder()
  .setLayout('image-top')
  .setVariant('outlined')
  .setMaxWidth('320px')
  .setImageHeight('200px')
  .enableClick()
  .enableHover()
  .setHoverScale(1.03)
  .build();

function App() {
  return (
    <CardonProvider options={{ cascade: true }}>
      <main className="example">
        <h1>Cardon React example</h1>
        <p>Minimal standalone wiring — builder → headless card → theme tokens.</p>
        <CardonCard
          config={config}
          onCardClick={() => console.log('clicked')}
          image={
            <img
              src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop"
              alt="Mountains"
            />
          }
          header={<strong>Standalone card</strong>}
          content={<p>Copy this pattern into your app.</p>}
          actions={<button type="button">Open</button>}
        />
      </main>
    </CardonProvider>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
