/* eslint-disable no-restricted-imports -- base-background is this piece's declared registry dependency. */
import React from 'react';
import {
  BaseBackground,
  type BaseBackgroundProps,
} from '../base-background/BaseBackground';
import type { BackgroundRecipe } from '../base-background/recipe';

/** Broad, angled dusk glows and fine grain leave paywall details calm below. */
export const velvetDuskRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'top',
  calmZone: 0.5,
  motion: { periodMs: 52000, drift: 0.004 },
  layers: [
    {
      type: 'glow',
      x: 0.08,
      y: 0.04,
      radius: 0.96,
      color: 'accent',
      pulse: 0.08,
      opacity: { light: 0.6, dark: 0.68 },
    },
    {
      type: 'glow',
      x: 0.72,
      y: 0.38,
      radius: 0.9,
      color: 'accent-shift',
      hueShift: -30,
      pulse: 0.06,
      opacity: { light: 0.5, dark: 0.62 },
    },
    { type: 'grain', scale: 2.4, opacity: { light: 0.035, dark: 0.045 } },
  ],
};

export type VelvetDuskBackgroundProps = Omit<BaseBackgroundProps, 'recipe'>;

/** A softly breathing, theme-aware dusk gradient for premium mobile paywalls. */
export function VelvetDuskBackground({
  animated = true,
  ...props
}: VelvetDuskBackgroundProps) {
  return (
    <BaseBackground {...props} animated={animated} recipe={velvetDuskRecipe} />
  );
}

export default VelvetDuskBackground;
