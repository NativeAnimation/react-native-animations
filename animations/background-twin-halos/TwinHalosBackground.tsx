/* eslint-disable no-restricted-imports -- base-background is this piece's declared registry dependency. */
import React from 'react';
import {
  BaseBackground,
  type BaseBackgroundProps,
} from '../base-background/BaseBackground';
import type { BackgroundRecipe } from '../base-background/recipe';

/** Two offset theme halos with partial orbit arcs for paired paywall choices. */
export const twinHalosRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'top',
  calmZone: 0.56,
  motion: { periodMs: 48000, drift: 0.003 },
  layers: [
    {
      type: 'glow',
      x: 0.28,
      y: 0.29,
      radius: 0.39,
      color: 'accent',
      opacity: { light: 0.54, dark: 0.56 },
    },
    {
      type: 'glow',
      x: 0.72,
      y: 0.29,
      radius: 0.39,
      color: 'accent-shift',
      hueShift: 40,
      opacity: { light: 0.52, dark: 0.52 },
    },
    {
      type: 'rings',
      x: 0.28,
      y: 0.29,
      spacing: 22,
      count: 3,
      lineWidth: 0.8,
      arcSweep: 232,
      opacity: { light: 0.32, dark: 0.4 },
    },
    {
      type: 'rings',
      x: 0.72,
      y: 0.29,
      spacing: 22,
      count: 3,
      lineWidth: 0.8,
      arcSweep: 232,
      opacity: { light: 0.32, dark: 0.4 },
    },
  ],
};

export type TwinHalosBackgroundProps = Omit<BaseBackgroundProps, 'recipe'>;

/** A paired, theme-aware halo composition for mobile paywalls. */
export function TwinHalosBackground(props: TwinHalosBackgroundProps) {
  return <BaseBackground {...props} recipe={twinHalosRecipe} />;
}

export default TwinHalosBackground;
