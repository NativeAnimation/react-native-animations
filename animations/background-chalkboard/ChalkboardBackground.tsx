/* eslint-disable no-restricted-imports -- base-background is this piece's declared registry dependency. */
import React from 'react';
import {
  BaseBackground,
  type BaseBackgroundProps,
} from '../base-background/BaseBackground';
import type { BackgroundRecipe } from '../base-background/recipe';

/** A still, dusted grid gives empty states the feel of a well-used chalkboard. */
export const chalkboardRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'center',
  calmZone: { anchor: 'center', height: 0.42 },
  layers: [
    {
      type: 'grain',
      scale: 2.8,
      opacity: { light: 0.17, dark: 0.2 },
    },
    {
      type: 'grid',
      spacing: 34,
      lineWidth: 0.65,
      opacity: { light: 0.09, dark: 0.12 },
    },
    {
      type: 'glow',
      x: 0.06,
      y: 0.08,
      radius: 0.82,
      color: 'accent',
      opacity: { light: 0.48, dark: 0.54 },
    },
    {
      type: 'glow',
      x: 0.96,
      y: 0.92,
      radius: 0.78,
      color: 'accent-shift',
      hueShift: -35,
      opacity: { light: 0.4, dark: 0.48 },
    },
  ],
};

export type ChalkboardBackgroundProps = Omit<
  BaseBackgroundProps,
  'recipe' | 'animated'
>;

/** A static, theme-aware chalkboard texture for education and learning empty states. */
export function ChalkboardBackground(props: ChalkboardBackgroundProps) {
  return (
    <BaseBackground {...props} recipe={chalkboardRecipe} animated={false} />
  );
}

export default ChalkboardBackground;
