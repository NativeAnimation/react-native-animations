/* eslint-disable no-restricted-imports -- base-background is this piece's declared registry dependency. */
import React from 'react';
import {
  BaseBackground,
  type BaseBackgroundProps,
} from '../base-background/BaseBackground';
import type { BackgroundRecipe } from '../base-background/recipe';

/** Fine, regular isobars sweep in from beyond the upper-right edge. */
export const isobarRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'top',
  calmZone: { height: 0.4, anchor: 'center' },
  layers: [
    {
      type: 'rings',
      x: 1.1,
      y: 0.1,
      spacing: 27,
      count: 11,
      lineWidth: 0.8,
      opacity: { light: 0.18, dark: 0.24 },
    },
    {
      type: 'dots',
      spacing: 18,
      radius: 0.65,
      opacity: { light: 0.1, dark: 0.14 },
    },
    {
      type: 'glow',
      x: 0.98,
      y: 0.12,
      radius: 0.42,
      color: 'accent',
      opacity: { light: 0.3, dark: 0.38 },
    },
  ],
};

export type IsobarBackgroundProps = Omit<
  BaseBackgroundProps,
  'recipe' | 'animated'
>;

/** A static, theme-aware map field for centered mobile empty states. */
export function IsobarBackground(props: IsobarBackgroundProps) {
  return <BaseBackground {...props} animated={false} recipe={isobarRecipe} />;
}

export default IsobarBackground;
