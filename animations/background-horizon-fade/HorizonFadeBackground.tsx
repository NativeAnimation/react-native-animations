/* eslint-disable no-restricted-imports -- base-background is this piece's declared registry dependency. */
import React from 'react';
import {
  BaseBackground,
  type BaseBackgroundProps,
} from '../base-background/BaseBackground';
import type { BackgroundRecipe } from '../base-background/recipe';

/** A soft accent dawn that opens into a quiet onboarding copy area. */
export const horizonFadeRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'top',
  calmZone: 0.53,
  motion: { periodMs: 42000, drift: 0.006 },
  layers: [
    {
      type: 'glow',
      x: 0.5,
      y: -0.02,
      radius: 0.6,
      color: 'accent',
      opacity: { light: 0.54, dark: 0.66 },
    },
    {
      type: 'glow',
      x: 0.5,
      y: 0.17,
      radius: 0.36,
      color: 'accent-shift',
      hueShift: 24,
      opacity: { light: 0.3, dark: 0.42 },
    },
  ],
};

export type HorizonFadeBackgroundProps = Omit<BaseBackgroundProps, 'recipe'>;

/** A theme-aware dawn gradient background for onboarding screens. */
export function HorizonFadeBackground(props: HorizonFadeBackgroundProps) {
  return <BaseBackground {...props} recipe={horizonFadeRecipe} />;
}

export default HorizonFadeBackground;
