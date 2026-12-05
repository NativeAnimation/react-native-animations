/* eslint-disable no-restricted-imports -- base-background is this piece's declared registry dependency. */
import React from 'react';
import {
  BaseBackground,
  type BaseBackgroundProps,
} from '../base-background/BaseBackground';
import type { BackgroundRecipe } from '../base-background/recipe';

/** Fine embossed paper lines and an ink-like accent glow for sign-in screens. */
export const letterpressRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'top',
  calmZone: 0.42,
  layers: [
    {
      type: 'stripes',
      angle: 1.5708,
      spacing: 7,
      width: 0.45,
      softness: 1.4,
      x: 0.5,
      y: 0.19,
      radius: 0.32,
      color: 'accent',
      opacity: { light: 0.085, dark: 0.12 },
    },
    {
      type: 'glow',
      x: 0.5,
      y: 0.2,
      radius: 0.62,
      color: 'accent',
      opacity: { light: 0.84, dark: 0.72 },
    },
    { type: 'grain', scale: 3.2, opacity: { light: 0.085, dark: 0.11 } },
  ],
};

export type LetterpressBackgroundProps = Omit<BaseBackgroundProps, 'recipe'>;

/** A static, theme-aware letterpress paper texture for mobile sign-in screens. */
export function LetterpressBackground(props: LetterpressBackgroundProps) {
  return (
    <BaseBackground {...props} recipe={letterpressRecipe} animated={false} />
  );
}

export default LetterpressBackground;
