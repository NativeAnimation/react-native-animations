# Constellation Background

Constellation is a React Native and Expo onboarding background with sparse deterministic stars above a soft theme-accent gradient, plus light and dark modes.

## Install

```bash
npx nativeanimation add background-constellation
```

## Usage

```tsx
import { BaseThemeProvider } from './base-theme';
import { ConstellationBackground } from './background-constellation';

<BaseThemeProvider accent="cove" scheme="dark">
  <ConstellationBackground style={{ flex: 1 }}>
    <WelcomeScreen />
  </ConstellationBackground>
</BaseThemeProvider>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `animated` | `boolean` | `true` | Enables slow star twinkle; Reduce Motion disables it automatically. |
| `intensity` | `number` | `1` | Scales accent strength from `0` to `1.5`. |
| `style` | `StyleProp<ViewStyle>` | — | Full-screen root style. |
| `testID` | `string` | — | Root test identifier. |
| `children` | `ReactNode` | — | Onboarding content rendered above the background. |

## Made for mobile

The sparse star field stays in the upper half, without a central spotlight or connecting lines. The lower half remains calm for a welcome headline, supporting copy, and primary action. Star twinkle stops with Reduce Motion.

## Customization

Edit `constellationRecipe` to adjust the star density, radius, twinkle, vertical band, or the broad accent wash. The active Base theme supplies the colors.

## Use it in a Base block

Pass `<ConstellationBackground />` as the `background` prop to `BaseOnboardingBlock` and set `sheetTop={0.53}` to reveal the star canopy above the opaque content sheet.

## Compatibility

Expo SDK 58 · React Native 0.88 · Skia 2.14 · Reanimated 4.7. Part of Native Animation Base and licensed under MIT.
