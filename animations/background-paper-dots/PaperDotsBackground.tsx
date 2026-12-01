/* eslint-disable no-restricted-imports -- base-background is this piece's declared registry dependency. */
import React from 'react';
import {
  BaseBackground,
  type BaseBackgroundProps,
} from '../base-background/BaseBackground';
import type { BackgroundRecipe } from '../base-background/recipe';

/** A quiet, paper-like dot field designed for empty states. */
export const paperDotsRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'top',
  calmZone: 0.62,
  layers: [
    {
      type: 'dots',
      spacing: 22,
      radius: 0.85,
      opacity: { light: 0.3, dark: 0.34 },
    },
    {
      type: 'glow',
      x: 0.92,
      y: 0.08,
      radius: 0.42,
      color: 'accent',
      opacity: { light: 0.34, dark: 0.42 },
    },
  ],
};

export type PaperDotsBackgroundProps = Omit<BaseBackgroundProps, 'recipe'>;

/** A static, theme-aware paper dot field for mobile empty states. */
export function PaperDotsBackground(props: PaperDotsBackgroundProps) {
  return (
    <BaseBackground {...props} recipe={paperDotsRecipe} animated={false} />
  );
}

export default PaperDotsBackground;
