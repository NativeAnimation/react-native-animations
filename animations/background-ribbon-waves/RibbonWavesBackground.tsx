/* eslint-disable no-restricted-imports -- base-background is this piece's declared registry dependency. */
import React from 'react';
import {
  BaseBackground,
  type BaseBackgroundProps,
} from '../base-background/BaseBackground';
import type { BackgroundRecipe } from '../base-background/recipe';

/** Feathered accent ribbons drift across the upper half of onboarding screens. */
export const ribbonWavesRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'top',
  calmZone: 0.52,
  motion: { periodMs: 38000, drift: 0.012 },
  layers: [
    {
      type: 'waves',
      y: 0.22,
      amplitude: 0.07,
      thickness: 0.055,
      frequency: 1.65,
      count: 4,
      gap: 0.07,
      color: 'accent',
      drift: 0.035,
      opacity: { light: 0.42, dark: 0.55 },
    },
    {
      type: 'waves',
      y: 0.36,
      amplitude: 0.045,
      thickness: 0.04,
      frequency: 1.2,
      count: 3,
      gap: 0.058,
      color: 'accent-shift',
      hueShift: 32,
      drift: -0.024,
      opacity: { light: 0.24, dark: 0.36 },
    },
    { type: 'grain', scale: 5, opacity: { light: 0.018, dark: 0.026 } },
  ],
};

export type RibbonWavesBackgroundProps = Omit<BaseBackgroundProps, 'recipe'>;

/** A slow, theme-aware ribbon field for onboarding content. */
export function RibbonWavesBackground(props: RibbonWavesBackgroundProps) {
  return <BaseBackground {...props} recipe={ribbonWavesRecipe} />;
}

export default RibbonWavesBackground;
