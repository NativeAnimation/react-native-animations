# Canopy Background

Canopy is an animated dappled-light texture background for React Native and Expo onboarding screens that recolors with your theme accent and supports light and dark mode.

## When to use

Use Canopy for outdoor, hiking, travel, or gardening welcomes. Uneven sun patches gather in the upper third while the lower half stays calm for a headline, supporting copy, and action.

## Install

```bash
npx nativeanimation add background-canopy
```

## Usage

```tsx
import { BaseThemeProvider } from './base-theme';
import { CanopyBackground } from './background-canopy';

<BaseThemeProvider accent="grove" scheme="light">
  <CanopyBackground style={{ flex: 1 }}>
    <OnboardingScreen />
  </CanopyBackground>
</BaseThemeProvider>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `animated` | `boolean` | `true` | Enables very slow glow drift; Reduce Motion disables it automatically. |
| `intensity` | `number` | `1` | Scales glow opacity and drift from `0` to `2`. |
| `style` | `StyleProp<ViewStyle>` | — | Full-screen root style. |
| `testID` | `string` | — | Root test identifier. |
| `children` | `ReactNode` | — | Onboarding content rendered above the background. |

## Made for mobile

Six soft light pools and medium grain create a quiet, organic texture without literal foliage. The lower half is kept calm for readable onboarding content and safe-area edges. The contrast test checks foreground text for all six Base accents in both schemes. Reduce Motion and `animated={false}` leave the composition still.

## Customization

Edit the exported `canopyRecipe` to reposition its normalized light pools, change their size or hue shifts, and tune the grain. The theme supplies all colors at runtime.

## Use it in a Base block

Pass `<CanopyBackground />` as the onboarding block's `background` prop and set `sheetTop={0.56}` to show the canopy above the opaque content sheet.

## Compatibility

Expo SDK 58 · React Native 0.88 · Skia 2.14 · Reanimated 4.7. Part of Native Animation Base and licensed under MIT.
