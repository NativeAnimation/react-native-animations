/* eslint-disable no-restricted-imports -- base-background is this piece's declared registry dependency. */
import React from 'react';
import {
  BaseBackground,
  type BaseBackgroundProps,
} from '../base-background/BaseBackground';
import type { BackgroundRecipe } from '../base-background/recipe';

/** A rising sequence of accent lights over a precise dot field for sign-in screens. */
export const upswingRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'top',
  calmZone: 0.48,
  motion: { periodMs: 48000, drift: 0.002 },
  layers: [
    {
      type: 'dots',
      spacing: 18,
      radius: 0.65,
      opacity: { light: 0.3, dark: 0.2 },
    },
    {
      type: 'glow',
      x: 0.07,
      y: 0.55,
      radius: 0.3,
      color: 'accent',
      opacity: { light: 0.46, dark: 0.38 },
    },
    {
      type: 'glow',
      x: 0.34,
      y: 0.39,
      radius: 0.34,
      color: 'accent',
      opacity: { light: 0.6, dark: 0.5 },
    },
    {
      type: 'glow',
      x: 0.63,
      y: 0.22,
      radius: 0.38,
      color: 'accent',
      opacity: { light: 0.74, dark: 0.62 },
    },
    {
      type: 'glow',
      x: 0.94,
      y: 0.04,
      radius: 0.4,
      color: 'accent',
      opacity: { light: 0.86, dark: 0.7 },
    },
  ],
};

export type UpswingBackgroundProps = Omit<BaseBackgroundProps, 'recipe'>;

/** A nearly still, theme-aware growth graph for mobile sign-in screens. */
export function UpswingBackground(props: UpswingBackgroundProps) {
  return <BaseBackground {...props} recipe={upswingRecipe} />;
}

export default UpswingBackground;
