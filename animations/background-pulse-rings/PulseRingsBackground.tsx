/* eslint-disable no-restricted-imports -- base-background is this piece's declared registry dependency. */
import React from 'react';
import {
  BaseBackground,
  type BaseBackgroundProps,
} from '../base-background/BaseBackground';
import type { BackgroundRecipe } from '../base-background/recipe';

/** Slow concentric arcs and a breathing center glow for a focused splash. */
export const pulseRingsRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'center',
  calmZone: { height: 0.5, anchor: 'center' },
  motion: { periodMs: 44000, drift: 0.002 },
  layers: [
    {
      type: 'rings',
      x: 0.5,
      y: 0.5,
      spacing: 26,
      count: 6,
      lineWidth: 0.85,
      arcSweep: 318,
      fadeInCalmZone: true,
      calmRadius: 0.12,
      opacity: { light: 0.34, dark: 0.44 },
    },
    {
      type: 'glow',
      x: 0.5,
      y: 0.5,
      radius: 0.35,
      color: 'accent',
      pulse: 0.32,
      opacity: { light: 0.5, dark: 0.62 },
    },
  ],
};

export type PulseRingsBackgroundProps = Omit<BaseBackgroundProps, 'recipe'>;

/** Slow, theme-aware pulse rings for mobile health and fitness splash screens. */
export function PulseRingsBackground(props: PulseRingsBackgroundProps) {
  return <BaseBackground {...props} recipe={pulseRingsRecipe} />;
}

export default PulseRingsBackground;
