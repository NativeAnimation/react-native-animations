/* eslint-disable no-restricted-imports -- base-background is this piece's declared registry dependency. */
import React from 'react';
import {
  BaseBackground,
  type BaseBackgroundProps,
} from '../base-background/BaseBackground';
import type { BackgroundRecipe } from '../base-background/recipe';

/** A static editorial dot print with a warm upper-right hero glow. */
export const halftoneRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'top',
  calmZone: 0.5,
  layers: [
    {
      type: 'dots',
      spacing: 17,
      radius: 1.05,
      focus: { x: 0.78, y: 0.2, radius: 0.52 },
      opacity: { light: 0.4, dark: 0.44 },
    },
    {
      type: 'grain',
      scale: 3.2,
      opacity: { light: 0.14, dark: 0.18 },
    },
    {
      type: 'glow',
      x: 0.72,
      y: 0.24,
      radius: 0.42,
      color: 'accent-shift',
      hueShift: 28,
      opacity: { light: 0.58, dark: 0.66 },
    },
  ],
};

export type HalftoneBackgroundProps = Omit<BaseBackgroundProps, 'recipe'>;

/** A static, theme-aware print texture for editorial paywalls. */
export function HalftoneBackground(props: HalftoneBackgroundProps) {
  return <BaseBackground {...props} recipe={halftoneRecipe} animated={false} />;
}

export default HalftoneBackground;
