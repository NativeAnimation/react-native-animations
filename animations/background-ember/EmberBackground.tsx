/* eslint-disable no-restricted-imports -- base-background is this piece's declared registry dependency. */
import React from 'react';
import {
  BaseBackground,
  type BaseBackgroundProps,
} from '../base-background/BaseBackground';
import type { BackgroundRecipe } from '../base-background/recipe';

/** A warm rising ember glow with a small, bright center light for splash screens. */
export const emberRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'center',
  calmZone: { height: 0.2, anchor: 'center' },
  motion: { periodMs: 36000, drift: 0.006 },
  layers: [
    {
      type: 'glow',
      x: 0.62,
      y: 0.78,
      radius: 0.74,
      color: 'accent-shift',
      hueShift: 30,
      pulse: 0.1,
      opacity: { light: 0.8, dark: 0.85 },
    },
    {
      type: 'rays',
      x: 0.5,
      y: 1.04,
      spread: 1.1,
      count: 11,
      reach: 1.05,
      width: 0.075,
      angle: 0,
      color: 'accent-shift',
      hueShift: 30,
      opacity: { light: 0.16, dark: 0.22 },
    },
    {
      type: 'glow',
      x: 0.5,
      y: 0.5,
      radius: 0.19,
      color: 'accent-shift',
      hueShift: 18,
      pulse: 0.07,
      opacity: { light: 0.76, dark: 0.82 },
    },
  ],
};

export type EmberBackgroundProps = Omit<BaseBackgroundProps, 'recipe'>;

/** A slow-breathing, theme-aware ember backdrop for energetic mobile splash screens. */
export function EmberBackground(props: EmberBackgroundProps) {
  return <BaseBackground {...props} recipe={emberRecipe} />;
}

export default EmberBackground;
