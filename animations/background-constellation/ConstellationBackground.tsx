/* eslint-disable no-restricted-imports -- base-background is this piece's declared registry dependency. */
import React from 'react';
import {
  BaseBackground,
  type BaseBackgroundProps,
} from '../base-background/BaseBackground';
import type { BackgroundRecipe } from '../base-background/recipe';

/** Sparse upper-sky stars rise above a gentle accent wash for nighttime onboarding. */
export const constellationRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'top',
  calmZone: 0.5,
  motion: { periodMs: 42000, drift: 0 },
  layers: [
    {
      type: 'glow',
      x: 0.5,
      y: 0.04,
      radius: 0.8,
      color: 'accent',
      opacity: { light: 0.28, dark: 0.42 },
    },
    {
      type: 'stars',
      density: 5.4,
      minRadius: 1.2,
      maxRadius: 2.4,
      twinkle: 0.42,
      y0: 0.04,
      y1: 0.49,
      color: 'accent-shift',
      hueShift: 18,
      opacity: { light: 0.52, dark: 0.58 },
    },
    { type: 'grain', scale: 6, opacity: { light: 0.015, dark: 0.025 } },
  ],
};

export type ConstellationBackgroundProps = Omit<BaseBackgroundProps, 'recipe'>;

/** A quiet, theme-aware star canopy for onboarding screens. */
export function ConstellationBackground(props: ConstellationBackgroundProps) {
  return <BaseBackground {...props} recipe={constellationRecipe} />;
}

export default ConstellationBackground;
