# Bias Stripes Background

Bias Stripes is a React Native and Expo paywall background with broad, softly feathered accent bands that drift across the upper screen and support light and dark modes.

## Install

```bash
npx nativeanimation add background-bias-stripes
```

## Usage

```tsx
import { BaseThemeProvider } from './base-theme';
import { BiasStripesBackground } from './background-bias-stripes';

<BaseThemeProvider accent="bloom" scheme="dark">
  <BiasStripesBackground style={{ flex: 1 }}>
    <UpgradeScreen />
  </BiasStripesBackground>
</BaseThemeProvider>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `animated` | `boolean` | `true` | Enables slow stripe drift; Reduce Motion disables it automatically. |
| `intensity` | `number` | `1` | Scales accent strength from `0` to `1.5`. |
| `style` | `StyleProp<ViewStyle>` | — | Full-screen root style. |
| `testID` | `string` | — | Root test identifier. |
| `children` | `ReactNode` | — | Paywall content rendered above the background. |

## Made for mobile

Two broad accent hues create directional movement in the upper half while the lower paywall calm zone stays available for plan details and purchase actions. Drift is slow and stops with Reduce Motion.

## Customization

Edit `biasStripesRecipe` to tune stripe angle in radians, spacing, width, softness, radial region, hue shift, and drift. Both colors are derived from the current theme accent.

## Use it in a Base block

Pass `<BiasStripesBackground />` as the `background` prop to `BasePlansBlock` and use `sheetTop={0.52}`. The plans and purchase actions stay on the opaque sheet below the artwork.

## Compatibility

Expo SDK 58 · React Native 0.88 · Skia 2.14 · Reanimated 4.7. Part of Native Animation Base and licensed under MIT.
