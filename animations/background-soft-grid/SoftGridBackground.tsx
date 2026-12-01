/* eslint-disable no-restricted-imports -- base-background is this piece's declared registry dependency. */
import React from 'react';
import {
  BaseBackground,
  type BaseBackgroundProps,
} from '../base-background/BaseBackground';
import type { BackgroundRecipe } from '../base-background/recipe';

/** A quiet, oversized grid with a restrained center glow for empty states. */
export const softGridRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'center',
  calmZone: { height: 0.55, anchor: 'center' },
  layers: [
    {
      type: 'grid',
      spacing: 56,
      lineWidth: 0.55,
      opacity: { light: 0.09, dark: 0.13 },
    },
    {
      type: 'glow',
      x: 0.5,
      y: 0.5,
      radius: 0.4,
      color: 'accent-shift',
      hueShift: 24,
      opacity: { light: 0.28, dark: 0.38 },
    },
  ],
};

export type SoftGridBackgroundProps = Omit<
  BaseBackgroundProps,
  'recipe' | 'animated'
>;

/** A static, theme-aware grid backdrop for mobile empty states. */
export function SoftGridBackground(props: SoftGridBackgroundProps) {
  return <BaseBackground {...props} animated={false} recipe={softGridRecipe} />;
}

export default SoftGridBackground;
