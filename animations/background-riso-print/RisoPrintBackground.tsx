/* eslint-disable no-restricted-imports -- base-background is this piece's declared registry dependency. */
import React from 'react';
import {
  BaseBackground,
  type BaseBackgroundProps,
} from '../base-background/BaseBackground';
import type { BackgroundRecipe } from '../base-background/recipe';

/** A still, softly misregistered two-ink glow with coarse paper grain. */
export const risoPrintRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'top',
  calmZone: 0.5,
  layers: [
    {
      type: 'glow',
      x: 0.52,
      y: 0.2,
      radius: 0.62,
      color: 'accent',
      opacity: { light: 0.58, dark: 0.66 },
    },
    {
      type: 'glow',
      x: 0.55,
      y: 0.215,
      radius: 0.6,
      color: 'accent-shift',
      hueShift: 150,
      opacity: { light: 0.48, dark: 0.58 },
    },
    { type: 'grain', scale: 1.35, opacity: { light: 0.17, dark: 0.22 } },
  ],
};

export type RisoPrintBackgroundProps = Omit<BaseBackgroundProps, 'recipe'>;

/** A static, theme-aware risograph wash for editorial paywalls. */
export function RisoPrintBackground(props: RisoPrintBackgroundProps) {
  return (
    <BaseBackground {...props} recipe={risoPrintRecipe} animated={false} />
  );
}

export default RisoPrintBackground;
