/* eslint-disable no-restricted-imports -- base-background is this piece's declared registry dependency. */
import React from 'react';
import {
  BaseBackground,
  type BaseBackgroundProps,
} from '../base-background/BaseBackground';
import type { BackgroundRecipe } from '../base-background/recipe';

/** Two broad accent clouds meet above a calm, romantic paywall. */
export const blushRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'top',
  calmZone: 0.5,
  motion: { periodMs: 52000, drift: 0.012 },
  layers: [
    {
      type: 'glow',
      x: -0.02,
      y: 0.22,
      radius: 0.62,
      color: 'accent',
      opacity: { light: 0.72, dark: 0.78 },
    },
    {
      type: 'glow',
      x: 1.02,
      y: 0.22,
      radius: 0.62,
      color: 'accent-shift',
      hueShift: 30,
      opacity: { light: 0.72, dark: 0.78 },
    },
    {
      type: 'glow',
      x: 0.5,
      y: 1.08,
      radius: 0.82,
      color: 'accent-shift',
      hueShift: -24,
      opacity: { light: 0.68, dark: 0.72 },
    },
  ],
};

export type BlushBackgroundProps = Omit<BaseBackgroundProps, 'recipe'>;

/** A slow, theme-aware two-color bloom for romantic upgrades and celebrations. */
export function BlushBackground(props: BlushBackgroundProps) {
  return <BaseBackground {...props} recipe={blushRecipe} />;
}

export default BlushBackground;
