/* eslint-disable no-restricted-imports -- base-background is this piece's declared registry dependency. */
import React from 'react';
import {
  BaseBackground,
  type BaseBackgroundProps,
} from '../base-background/BaseBackground';
import type { BackgroundRecipe } from '../base-background/recipe';

/** A slowly rotating, feathered radar sweep above a quiet paywall content area. */
export const radarSweepRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'top',
  calmZone: 0.5,
  motion: { periodMs: 54000, drift: 0.003 },
  layers: [
    {
      type: 'rings',
      x: 0.5,
      y: 0.24,
      spacing: 23,
      count: 5,
      lineWidth: 0.7,
      calmRadius: 0.13,
      opacity: { light: 0.28, dark: 0.38 },
    },
    {
      type: 'conic',
      x: 0.5,
      y: 0.24,
      sweep: 1.05,
      softness: 0.34,
      reach: 0.54,
      rotation: 0.24,
      calmRadius: 0.1,
      color: 'accent',
      opacity: { light: 0.62, dark: 0.7 },
    },
    {
      type: 'glow',
      x: 0.5,
      y: 0.24,
      radius: 0.34,
      color: 'accent-shift',
      hueShift: -18,
      opacity: { light: 0.38, dark: 0.48 },
    },
  ],
};

export type RadarSweepBackgroundProps = Omit<BaseBackgroundProps, 'recipe'>;

/** A premium, slowly sweeping technical accent for paywalls and analytics. */
export function RadarSweepBackground(props: RadarSweepBackgroundProps) {
  return <BaseBackground {...props} recipe={radarSweepRecipe} />;
}

export default RadarSweepBackground;
