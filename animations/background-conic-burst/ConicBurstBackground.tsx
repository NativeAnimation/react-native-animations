/* eslint-disable no-restricted-imports -- base-background is this piece's declared registry dependency. */
import React from 'react';
import {
  BaseBackground,
  type BaseBackgroundProps,
} from '../base-background/BaseBackground';
import type { BackgroundRecipe } from '../base-background/recipe';

/** A two-tone rotating conic fan frames the paywall's hero object. */
export const conicBurstRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'top',
  calmZone: 0.48,
  motion: { periodMs: 40000, drift: 0.008 },
  layers: [
    {
      type: 'glow',
      x: 0.5,
      y: 0.24,
      radius: 0.56,
      color: 'accent',
      opacity: { light: 0.5, dark: 0.54 },
    },
    {
      type: 'conic',
      x: 0.5,
      y: 0.24,
      sweep: 4.8,
      softness: 1.15,
      reach: 0.96,
      rotation: 0.16,
      color: 'accent',
      opacity: { light: 0.48, dark: 0.62 },
    },
    {
      type: 'conic',
      x: 0.5,
      y: 0.24,
      sweep: 4.2,
      softness: 1.3,
      reach: 0.92,
      rotation: 0.16,
      color: 'accent-shift',
      hueShift: 35,
      opacity: { light: 0.34, dark: 0.4 },
    },
  ],
};

export type ConicBurstBackgroundProps = Omit<BaseBackgroundProps, 'recipe'>;

export function ConicBurstBackground(props: ConicBurstBackgroundProps) {
  return <BaseBackground {...props} recipe={conicBurstRecipe} />;
}

export default ConicBurstBackground;
