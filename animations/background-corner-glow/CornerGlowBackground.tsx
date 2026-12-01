/* eslint-disable no-restricted-imports -- base-background is this piece's declared registry dependency. */
import React from 'react';
import {
  BaseBackground,
  type BaseBackgroundProps,
} from '../base-background/BaseBackground';
import type { BackgroundRecipe } from '../base-background/recipe';

/** A restrained corner glow and fine grain for focused sign-in screens. */
export const cornerGlowRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'top',
  calmZone: 0.58,
  motion: { periodMs: 36000, drift: 0.004 },
  layers: [
    {
      type: 'glow',
      x: 0.02,
      y: 0.03,
      radius: 0.72,
      color: 'accent',
      opacity: { light: 0.62, dark: 0.66 },
    },
    {
      type: 'grain',
      scale: 1.8,
      opacity: { light: 0.026, dark: 0.038 },
    },
  ],
};

export type CornerGlowBackgroundProps = Omit<BaseBackgroundProps, 'recipe'>;

/** A soft, theme-aware corner glow for focused mobile sign-in screens. */
export function CornerGlowBackground(props: CornerGlowBackgroundProps) {
  return <BaseBackground {...props} recipe={cornerGlowRecipe} />;
}

export default CornerGlowBackground;
