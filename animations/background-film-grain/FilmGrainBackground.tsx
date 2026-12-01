/* eslint-disable no-restricted-imports -- base-background is this piece's declared registry dependency. */
import React from 'react';
import {
  BaseBackground,
  type BaseBackgroundProps,
} from '../base-background/BaseBackground';
import type { BackgroundRecipe } from '../base-background/recipe';

/** A warm, still film texture for editorial onboarding screens. */
export const filmGrainRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'top',
  calmZone: 0.52,
  layers: [
    {
      type: 'glow',
      x: 0.12,
      y: 0.18,
      radius: 0.56,
      color: 'accent-shift',
      hueShift: -24,
      opacity: { light: 0.58, dark: 0.68 },
    },
    {
      type: 'glow',
      x: 0.92,
      y: 0.3,
      radius: 0.52,
      color: 'accent-shift',
      hueShift: 32,
      opacity: { light: 0.48, dark: 0.6 },
    },
    {
      type: 'grain',
      scale: 1.8,
      opacity: { light: 0.22, dark: 0.3 },
    },
  ],
};

export type FilmGrainBackgroundProps = Omit<BaseBackgroundProps, 'recipe'>;

/** A static, theme-aware film grain wash for mobile onboarding. */
export function FilmGrainBackground(props: FilmGrainBackgroundProps) {
  return (
    <BaseBackground {...props} recipe={filmGrainRecipe} animated={false} />
  );
}

export default FilmGrainBackground;
