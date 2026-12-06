/* eslint-disable no-restricted-imports -- base-background is this piece's declared registry dependency. */
import React from 'react';
import {
  BaseBackground,
  type BaseBackgroundProps,
} from '../base-background/BaseBackground';
import type { BackgroundRecipe } from '../base-background/recipe';

/** Broad studio window lights and a low wash frame a premium product hero. */
export const studioLightRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'top',
  calmZone: 0.48,
  motion: { periodMs: 36000, drift: 0.012 },
  layers: [
    {
      type: 'glow',
      x: 0.18,
      y: 0.13,
      radius: 0.78,
      color: 'accent',
      pulse: 0.08,
      opacity: { light: 0.82, dark: 0.84 },
    },
    {
      type: 'glow',
      x: 0.82,
      y: 0.13,
      radius: 0.76,
      color: 'accent-shift',
      hueShift: 35,
      pulse: 0.08,
      opacity: { light: 0.76, dark: 0.82 },
    },
    {
      type: 'glow',
      x: 0.5,
      y: 0.42,
      radius: 0.72,
      color: 'accent',
      opacity: { light: 0.58, dark: 0.64 },
    },
  ],
};

export type StudioLightBackgroundProps = Omit<BaseBackgroundProps, 'recipe'>;

/** Slow, theme-aware studio lighting for premium product and fashion paywalls. */
export function StudioLightBackground(props: StudioLightBackgroundProps) {
  return <BaseBackground {...props} recipe={studioLightRecipe} />;
}

export default StudioLightBackground;
