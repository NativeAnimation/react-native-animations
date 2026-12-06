/* eslint-disable no-restricted-imports -- base-background is this piece's declared registry dependency. */
import React from 'react';
import {
  BaseBackground,
  type BaseBackgroundProps,
} from '../base-background/BaseBackground';
import type { BackgroundRecipe } from '../base-background/recipe';

/** Saturated arcade lights and fine CRT scan lines for a bold welcome screen. */
export const arcadeRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'top',
  calmZone: 0.5,
  motion: { periodMs: 7600, drift: 0.022 },
  layers: [
    {
      type: 'glow',
      x: 0.18,
      y: 0.18,
      radius: 0.48,
      color: 'accent',
      opacity: { light: 0.72, dark: 0.78 },
    },
    {
      type: 'glow',
      x: 0.82,
      y: 0.2,
      radius: 0.5,
      color: 'accent-shift',
      hueShift: 110,
      opacity: { light: 0.68, dark: 0.76 },
    },
    {
      type: 'glow',
      x: 0.5,
      y: 0.34,
      radius: 0.42,
      color: 'accent-shift',
      hueShift: 180,
      opacity: { light: 0.48, dark: 0.62 },
    },
    {
      type: 'glow',
      x: 0.98,
      y: 0.42,
      radius: 0.34,
      color: 'accent',
      opacity: { light: 0.36, dark: 0.48 },
    },
    {
      type: 'stripes',
      angle: Math.PI / 2,
      spacing: 8,
      width: 0.7,
      softness: 2,
      x: 0.5,
      y: 0.2,
      radius: 0.88,
      color: 'accent',
      drift: 4,
      opacity: { light: 0.14, dark: 0.18 },
    },
    { type: 'grain', scale: 4, opacity: { light: 0.025, dark: 0.035 } },
  ],
};

export type ArcadeBackgroundProps = Omit<BaseBackgroundProps, 'recipe'>;

/** Theme-aware neon scan lines for game, esports, and social onboarding. */
export function ArcadeBackground(props: ArcadeBackgroundProps) {
  return <BaseBackground {...props} recipe={arcadeRecipe} />;
}

export default ArcadeBackground;
