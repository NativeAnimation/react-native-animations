/* eslint-disable no-restricted-imports -- base-background is this piece's declared registry dependency. */
import React from 'react';
import {
  BaseBackground,
  type BaseBackgroundProps,
} from '../base-background/BaseBackground';
import type { BackgroundRecipe } from '../base-background/recipe';

/** A diagonal accent beam and breathing halo keep a sign-in form area clear. */
export const pulseBeamRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'top',
  calmZone: 0.48,
  motion: { periodMs: 30000, drift: 0.003 },
  layers: [
    {
      type: 'glow',
      x: 0.74,
      y: 0.2,
      radius: 0.68,
      color: 'accent',
      pulse: 0.18,
      opacity: { light: 0.64, dark: 0.74 },
    },
    {
      type: 'glow',
      x: 0.95,
      y: 0.04,
      radius: 0.5,
      color: 'accent-shift',
      hueShift: 32,
      pulse: 0.1,
      opacity: { light: 0.34, dark: 0.48 },
    },
    {
      type: 'rays',
      x: 0.94,
      y: 0.035,
      spread: 0.24,
      count: 3,
      reach: 1.08,
      width: 0.045,
      angle: -2.35,
      color: 'accent',
      rotation: 0.015,
      pulse: 0.09,
      opacity: { light: 0.72, dark: 0.84 },
    },
  ],
};

export type PulseBeamBackgroundProps = Omit<BaseBackgroundProps, 'recipe'>;

/** A living, theme-aware diagonal beam for mobile sign-in screens. */
export function PulseBeamBackground({
  animated = true,
  ...props
}: PulseBeamBackgroundProps) {
  return (
    <BaseBackground {...props} animated={animated} recipe={pulseBeamRecipe} />
  );
}

export default PulseBeamBackground;
