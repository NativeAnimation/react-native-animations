/* eslint-disable no-restricted-imports -- base-background is this piece's declared registry dependency. */
import React from 'react';
import {
  BaseBackground,
  type BaseBackgroundProps,
} from '../base-background/BaseBackground';
import type { BackgroundRecipe } from '../base-background/recipe';

/** A centered ring composition for a quiet mobile splash screen. */
export const orbitRingsRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'center',
  calmZone: { height: 0.52, anchor: 'center' },
  motion: { periodMs: 36000, drift: 0.004 },
  layers: [
    {
      type: 'rings',
      x: 0.5,
      y: 0.5,
      spacing: 30,
      count: 6,
      lineWidth: 0.8,
      arcSweep: 302,
      opacity: { light: 0.4, dark: 0.48 },
    },
    {
      type: 'glow',
      x: 0.5,
      y: 0.5,
      radius: 0.23,
      color: 'accent',
      opacity: { light: 0.46, dark: 0.58 },
    },
  ],
};

export type OrbitRingsBackgroundProps = Omit<BaseBackgroundProps, 'recipe'>;

/** A slowly drifting, theme-aware orbit field for splash screens. */
export function OrbitRingsBackground(props: OrbitRingsBackgroundProps) {
  return <BaseBackground {...props} recipe={orbitRingsRecipe} />;
}

export default OrbitRingsBackground;
