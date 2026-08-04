import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { createPluginRegistry } from '@cardon/core';
import type { CardonContextValue, CardonOptions } from './types';

const CardonContext = createContext<CardonContextValue | null>(null);

function readWidth(fallback: number): number {
  if (typeof window === 'undefined') return fallback;
  return window.innerWidth;
}

export interface CardonProviderProps {
  children: ReactNode;
  options?: CardonOptions;
}

export function CardonProvider({
  children,
  options = {},
}: CardonProviderProps) {
  const initial = options.initialWidth ?? 1024;
  const [width, setWidth] = useState(() => readWidth(initial));

  const registry = useMemo(() => {
    if (!options.plugins?.length) return null;
    const created = createPluginRegistry(options.plugins);
    created.initialize();
    return created;
  }, [options.plugins]);

  useEffect(() => {
    return () => {
      registry?.destroy();
    };
  }, [registry]);

  useEffect(() => {
    if (options.trackViewport === false) return;
    if (typeof window === 'undefined') return;

    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', onResize, { passive: true });
    onResize();
    return () => window.removeEventListener('resize', onResize);
  }, [options.trackViewport]);

  const value = useMemo<CardonContextValue>(
    () => ({
      options,
      registry,
      width,
      setWidth,
    }),
    [options, registry, width],
  );

  return (
    <CardonContext.Provider value={value}>{children}</CardonContext.Provider>
  );
}

export function useCardonContext(): CardonContextValue | null {
  return useContext(CardonContext);
}

export function useCardonContextRequired(): CardonContextValue {
  const ctx = useContext(CardonContext);
  if (!ctx) {
    throw new Error('@cardon/react: useCardonContext must be used within <CardonProvider>');
  }
  return ctx;
}
