import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { CardBuilderFactory } from '@cardon/core';
import { CardonCard, CardonProvider } from '../src';

afterEach(() => {
  cleanup();
});

describe('CardonCard', () => {
  it('renders slots and resolves class hooks', () => {
    const config = CardBuilderFactory.travelPackage().build();

    render(
      <CardonProvider>
        <CardonCard
          config={config}
          width={1024}
          image={<img alt="cover" src="x.jpg" />}
          header={<strong>Title</strong>}
          content={<p>Body</p>}
        />
      </CardonProvider>,
    );

    const root = screen.getByRole('article');
    expect(root.className).toContain('cardon-card');
    expect(root.className).toContain('cardon-card--layout-image-top');
    expect(screen.getByAltText('cover')).toBeTruthy();
    expect(screen.getByText('Title')).toBeTruthy();
    expect(screen.getByText('Body')).toBeTruthy();
  });

  it('emits click when clickable', () => {
    const config = CardBuilderFactory.travelPackage().enableClick().build();
    let clicked = false;

    render(
      <CardonCard
        config={config}
        width={800}
        onCardClick={() => {
          clicked = true;
        }}
        content="Go"
      />,
    );

    fireEvent.click(screen.getByRole('article'));
    expect(clicked).toBe(true);
  });
});
