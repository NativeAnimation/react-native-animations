/* eslint-disable no-restricted-imports -- base-background is this piece's declared registry dependency. */
import React from 'react';
import {
  BaseBackground,
  type BaseBackgroundProps,
} from '../base-background/BaseBackground';
import type { BackgroundRecipe } from '../base-background/recipe';

/** A dense, static technical dot matrix with a faint centered glow. */
export const dotMatrixRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'center',
  calmZone: { height: 0.46, anchor: 'center' },
  layers: [
    {
      type: 'dots',
      spacing: 13,
      radius: 0.9,
      focus: { x: 0.5, y: 0.5, radius: 0.72 },
      opacity: { light: 0.72, dark: 0.5 },
    },
    {
      type: 'glow',
      x: 0.5,
      y: 0.5,
      radius: 0.3,
      color: 'accent',
      opacity: { light: 0.35, dark: 0.45 },
    },
  ],
};

export type DotMatrixBackgroundProps = Omit<BaseBackgroundProps, 'recipe'>;

/** A static, theme-aware dot matrix for mobile empty states. */
export function DotMatrixBackground(props: DotMatrixBackgroundProps) {
  return (
    <BaseBackground {...props} recipe={dotMatrixRecipe} animated={false} />
  );
}

export default DotMatrixBackground;
