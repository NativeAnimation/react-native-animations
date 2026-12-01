/* eslint-disable no-restricted-imports -- base-background is this piece's declared registry dependency. */
import React from 'react';
import {
  BaseBackground,
  type BaseBackgroundProps,
} from '../base-background/BaseBackground';
import type { BackgroundRecipe } from '../base-background/recipe';

/** Quiet concentric rings and fine grain for centered empty states. */
export const softRipplesRecipe: BackgroundRecipe = {
  version: 1,
  focus: 'center',
  calmZone: { height: 0.58, anchor: 'center' },
  layers: [
    {
      type: 'rings',
      x: 0.5,
      y: 0.5,
      spacing: 32,
      count: 7,
      lineWidth: 0.7,
      fadeInCalmZone: true,
      calmRadius: 0.14,
      opacity: { light: 0.2, dark: 0.28 },
    },
    {
      type: 'grain',
      scale: 2.4,
      opacity: { light: 0.13, dark: 0.19 },
    },
  ],
};

export type SoftRipplesBackgroundProps = Omit<BaseBackgroundProps, 'recipe'>;

/** A static, theme-aware ripple texture for centered empty states. */
export function SoftRipplesBackground(props: SoftRipplesBackgroundProps) {
  return (
    <BaseBackground {...props} recipe={softRipplesRecipe} animated={false} />
  );
}

export default SoftRipplesBackground;
