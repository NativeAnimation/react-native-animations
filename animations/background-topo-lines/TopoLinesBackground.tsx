/* eslint-disable no-restricted-imports -- base-background is this piece's declared registry dependency. */
import React from 'react';
import {
  BaseBackground,
  type BaseBackgroundProps,
} from '../base-background/BaseBackground';
import type { BackgroundRecipe } from '../base-background/recipe';

/** Slow topographic isolines bring an editorial terrain texture to onboarding. */
export const topoLinesRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'top',
  calmZone: 0.5,
  motion: { periodMs: 48000, drift: 0.012 },
  layers: [
    {
      type: 'glow',
      x: 0.5,
      y: 0.19,
      radius: 0.72,
      color: 'accent',
      opacity: { light: 0.5, dark: 0.54 },
    },
    {
      type: 'contours',
      y0: 0.055,
      y1: 0.48,
      scale: 185,
      levels: 10,
      lineWidth: 0.9,
      color: 'accent',
      drift: 0.006,
      opacity: { light: 0.56, dark: 0.38 },
    },
  ],
};

export type TopoLinesBackgroundProps = Omit<BaseBackgroundProps, 'recipe'>;

export function TopoLinesBackground(props: TopoLinesBackgroundProps) {
  return <BaseBackground {...props} recipe={topoLinesRecipe} />;
}

export default TopoLinesBackground;
