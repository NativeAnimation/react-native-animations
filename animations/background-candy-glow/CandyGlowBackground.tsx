/* eslint-disable no-restricted-imports -- base-background is this piece's declared registry dependency. */
import React from 'react';
import {
  BaseBackground,
  type BaseBackgroundProps,
} from '../base-background/BaseBackground';
import type { BackgroundRecipe } from '../base-background/recipe';

/** Saturated candy-like lights drift across the top above a quiet sign-in form. */
export const candyGlowRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'top',
  calmZone: 0.52,
  motion: { periodMs: 36000, drift: 0.055 },
  layers: [
    {
      type: 'glow',
      x: 0.5,
      y: 0.12,
      radius: 0.64,
      color: 'accent',
      pulse: 0.1,
      opacity: { light: 0.72, dark: 0.78 },
    },
    {
      type: 'glow',
      x: 0.13,
      y: 0.08,
      radius: 0.2,
      color: 'accent-shift',
      hueShift: 70,
      pulse: 0.18,
      opacity: { light: 0.72, dark: 0.8 },
    },
    {
      type: 'glow',
      x: 0.34,
      y: 0.31,
      radius: 0.24,
      color: 'accent-shift',
      hueShift: -70,
      pulse: 0.16,
      opacity: { light: 0.74, dark: 0.82 },
    },
    {
      type: 'glow',
      x: 0.57,
      y: 0.08,
      radius: 0.19,
      color: 'accent-shift',
      hueShift: 70,
      pulse: 0.14,
      opacity: { light: 0.7, dark: 0.78 },
    },
    {
      type: 'glow',
      x: 0.78,
      y: 0.3,
      radius: 0.23,
      color: 'accent-shift',
      hueShift: -70,
      pulse: 0.18,
      opacity: { light: 0.74, dark: 0.82 },
    },
    {
      type: 'glow',
      x: 0.96,
      y: 0.1,
      radius: 0.18,
      color: 'accent-shift',
      hueShift: 70,
      pulse: 0.12,
      opacity: { light: 0.68, dark: 0.76 },
    },
  ],
};

export type CandyGlowBackgroundProps = Omit<BaseBackgroundProps, 'recipe'>;

/** A colorful, theme-aware glow canopy for playful mobile sign-in screens. */
export function CandyGlowBackground(props: CandyGlowBackgroundProps) {
  return <BaseBackground {...props} recipe={candyGlowRecipe} />;
}

export default CandyGlowBackground;
