/* eslint-disable no-restricted-imports -- base-background is this piece's declared registry dependency. */
import React from 'react';
import {
  BaseBackground,
  type BaseBackgroundProps,
} from '../base-background/BaseBackground';
import type { BackgroundRecipe } from '../base-background/recipe';

/** Broad drifting accent bands cross the upper paywall while the lower copy stays calm. */
export const biasStripesRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'top',
  calmZone: 0.49,
  motion: { periodMs: 30000, drift: 0 },
  layers: [
    {
      type: 'stripes',
      angle: 0.68,
      spacing: 76,
      width: 31,
      softness: 28,
      x: 0.48,
      y: 0.24,
      radius: 0.92,
      color: 'accent',
      opacity: { light: 0.22, dark: 0.34 },
      drift: 10,
    },
    {
      type: 'stripes',
      angle: 0.68,
      spacing: 76,
      width: 23,
      softness: 24,
      x: 0.48,
      y: 0.24,
      radius: 0.85,
      color: 'accent-shift',
      hueShift: 42,
      opacity: { light: 0.15, dark: 0.25 },
      drift: -7,
    },
    { type: 'grain', scale: 5, opacity: { light: 0.02, dark: 0.028 } },
  ],
};

export type BiasStripesBackgroundProps = Omit<BaseBackgroundProps, 'recipe'>;

/** Broad, slow theme-aware bands for expressive paywall screens. */
export function BiasStripesBackground(props: BiasStripesBackgroundProps) {
  return <BaseBackground {...props} recipe={biasStripesRecipe} />;
}

export default BiasStripesBackground;
