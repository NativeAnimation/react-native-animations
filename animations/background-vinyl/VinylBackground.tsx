/* eslint-disable no-restricted-imports -- base-background is this piece's declared registry dependency. */
import React from 'react';
import {
  BaseBackground,
  type BaseBackgroundProps,
} from '../base-background/BaseBackground';
import type { BackgroundRecipe } from '../base-background/recipe';

/** A close-cropped record surface with a slow, theme-colored highlight. */
export const vinylRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'top',
  calmZone: 0.52,
  motion: { periodMs: 48000, drift: 0.008 },
  layers: [
    {
      type: 'glow',
      x: 0.91,
      y: 0.1,
      radius: 0.82,
      color: 'accent',
      opacity: { light: 0.64, dark: 0.74 },
    },
    {
      type: 'rings',
      x: 0.95,
      y: 0.05,
      spacing: 7,
      count: 72,
      lineWidth: 0.65,
      opacity: { light: 0.12, dark: 0.2 },
    },
    {
      type: 'conic',
      x: 0.95,
      y: 0.05,
      sweep: Math.PI * 2,
      softness: 2.4,
      reach: 1.05,
      rotation: 0.16,
      color: 'accent',
      opacity: { light: 0.3, dark: 0.38 },
    },
    { type: 'grain', scale: 5, opacity: { light: 0.025, dark: 0.035 } },
  ],
};

export type VinylBackgroundProps = Omit<BaseBackgroundProps, 'recipe'>;

/** Theme-aware vinyl grooves for music, podcast, and audio paywalls. */
export function VinylBackground(props: VinylBackgroundProps) {
  return <BaseBackground {...props} recipe={vinylRecipe} />;
}

export default VinylBackground;
