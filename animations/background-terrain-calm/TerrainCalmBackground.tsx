/* eslint-disable no-restricted-imports -- base-background is this piece's declared registry dependency. */
import React from 'react';
import {
  BaseBackground,
  type BaseBackgroundProps,
} from '../base-background/BaseBackground';
import type { BackgroundRecipe } from '../base-background/recipe';

/** Static, low-contrast terrain lines leave a quiet center for empty states. */
export const terrainCalmRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'center',
  calmZone: { height: 0.42, anchor: 'center' },
  layers: [
    {
      type: 'contours',
      y0: 0.025,
      y1: 0.975,
      scale: 210,
      levels: 8,
      lineWidth: 0.75,
      color: 'accent',
      opacity: { light: 0.3, dark: 0.14 },
    },
  ],
};

export type TerrainCalmBackgroundProps = Omit<BaseBackgroundProps, 'recipe'>;

export function TerrainCalmBackground(props: TerrainCalmBackgroundProps) {
  return (
    <BaseBackground {...props} recipe={terrainCalmRecipe} animated={false} />
  );
}

export default TerrainCalmBackground;
