# Horizon Fade Background

Horizon Fade is a React Native and Expo onboarding background with a theme-recolored dawn glow that supports light and dark mode.

## Install

```bash
npx nativeanimation add background-horizon-fade
```

## Usage

```tsx
import { BaseThemeProvider } from './base-theme';
import { HorizonFadeBackground } from './background-horizon-fade';

<BaseThemeProvider accent="kiln" scheme="light">
  <HorizonFadeBackground style={{ flex: 1 }}>
    <OnboardingScreen />
  </HorizonFadeBackground>
</BaseThemeProvider>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `animated` | `boolean` | `true` | Enables barely perceptible ambient drift; Reduce Motion disables it automatically. |
| `intensity` | `number` | `1` | Scales glow strength and drift from `0` to `1.5`. |
| `style` | `StyleProp<ViewStyle>` | — | Full-screen root style. |
| `testID` | `string` | — | Root test identifier. |
| `children` | `ReactNode` | — | Onboarding content rendered above the background. |

## Made for mobile

A broad top glow fades toward the onboarding message instead of forming a hard horizon line. The quiet lower zone is checked for readable text, with colors resolved from the active accent and color scheme.

## Customization

Edit `horizonFadeRecipe` to tune the glow's height, spread, hue shift, or slow drift. The recipe contains no fixed palette values.
