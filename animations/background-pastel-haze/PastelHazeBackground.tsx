/* eslint-disable no-restricted-imports -- base-background is this piece's declared registry dependency. */
import React from 'react';
import {
  BaseBackground,
  type BaseBackgroundProps,
} from '../base-background/BaseBackground';
import type { BackgroundRecipe } from '../base-background/recipe';

/** A still pastel mist at the edges with a clear center for empty-state content. */
export const pastelHazeRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'center',
  calmZone: { height: 0.44, anchor: 'center' },
  layers: [
    {
      type: 'glow',
      x: 0.08,
      y: 0.1,
      radius: 0.56,
      color: 'accent',
      opacity: { light: 0.54, dark: 0.62 },
    },
    {
      type: 'glow',
      x: 0.92,
      y: 0.12,
      radius: 0.56,
      color: 'accent-shift',
      hueShift: 25,
      opacity: { light: 0.5, dark: 0.6 },
    },
    {
      type: 'glow',
      x: 0.08,
      y: 0.9,
      radius: 0.56,
      color: 'accent-shift',
      hueShift: -25,
      opacity: { light: 0.5, dark: 0.6 },
    },
    {
      type: 'glow',
      x: 0.92,
      y: 0.88,
      radius: 0.56,
      color: 'accent-shift',
      hueShift: 25,
      opacity: { light: 0.48, dark: 0.58 },
    },
    { type: 'grain', scale: 4.8, opacity: { light: 0.025, dark: 0.035 } },
  ],
};

export type PastelHazeBackgroundProps = Omit<BaseBackgroundProps, 'recipe'>;

/** A static, theme-aware pastel edge haze for centered empty states. */
export function PastelHazeBackground(props: PastelHazeBackgroundProps) {
  return (
    <BaseBackground {...props} recipe={pastelHazeRecipe} animated={false} />
  );
}

export default PastelHazeBackground;
