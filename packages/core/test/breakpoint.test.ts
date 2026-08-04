import { describe, expect, it } from 'vitest';
import { BreakpointCalculator } from '../src/breakpoint';
import { BREAKPOINT_VALUES } from '../src/types';

describe('BreakpointCalculator', () => {
  it('maps width bands to names', () => {
    expect(BreakpointCalculator.fromWidth(0)).toBe('xs');
    expect(BreakpointCalculator.fromWidth(599)).toBe('xs');
    expect(BreakpointCalculator.fromWidth(600)).toBe('sm');
    expect(BreakpointCalculator.fromWidth(959)).toBe('sm');
    expect(BreakpointCalculator.fromWidth(960)).toBe('md');
    expect(BreakpointCalculator.fromWidth(1279)).toBe('md');
    expect(BreakpointCalculator.fromWidth(1280)).toBe('lg');
    expect(BreakpointCalculator.fromWidth(1919)).toBe('lg');
    expect(BreakpointCalculator.fromWidth(1920)).toBe('xl');
  });

  it('matches exact bands', () => {
    expect(BreakpointCalculator.matches('md', 1000)).toBe(true);
    expect(BreakpointCalculator.matches('md', 600)).toBe(false);
  });

  it('supports isUp / isDown against thresholds', () => {
    expect(BreakpointCalculator.isUp('md', BREAKPOINT_VALUES.md)).toBe(true);
    expect(BreakpointCalculator.isDown('md', BREAKPOINT_VALUES.md - 1)).toBe(
      true,
    );
  });

  it('builds mobile-first cascade keys', () => {
    expect(BreakpointCalculator.cascadeKeys('xs')).toEqual(['xs']);
    expect(BreakpointCalculator.cascadeKeys('md')).toEqual([
      'xs',
      'sm',
      'md',
    ]);
    expect(BreakpointCalculator.cascadeKeys('xl')).toEqual([
      'xs',
      'sm',
      'md',
      'lg',
      'xl',
    ]);
  });

  it('computes aspect ratio helpers', () => {
    expect(BreakpointCalculator.aspectRatioToNumber('16:9')).toBeCloseTo(
      16 / 9,
    );
    expect(BreakpointCalculator.calculateHeight(160, '16:9')).toBeCloseTo(90);
    expect(BreakpointCalculator.calculateWidth(90, '16:9')).toBeCloseTo(160);
  });
});
