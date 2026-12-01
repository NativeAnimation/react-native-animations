# Aurora Veil Background

Aurora Veil is an animated mesh gradient background for React Native and Expo onboarding screens that recolors with your theme's accent and supports light and dark mode.

## When to use

Use Aurora Veil behind onboarding headlines, short supporting copy, and a primary action. Three broad accent lights stay in the upper half, leaving the lower copy area calm and the status and home-indicator edges visually quiet.

## Install

```bash
npx nativeanimation add background-aurora-veil
```

## Usage

```tsx
import { BaseThemeProvider } from './base-theme';
import { AuroraVeilBackground } from './background-aurora-veil';

<BaseThemeProvider accent="bloom" scheme="dark">
  <AuroraVeilBackground style={{ flex: 1 }}>
    <OnboardingScreen />
  </AuroraVeilBackground>
</BaseThemeProvider>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `animated` | `boolean` | `true` | Enables slow glow drift; Reduce Motion disables it automatically. |
| `intensity` | `number` | `1` | Scales glow opacity and drift from `0` to `2`. |
| `style` | `StyleProp<ViewStyle>` | — | Full-screen root style. |
| `testID` | `string` | — | Root test identifier. |
| `children` | `ReactNode` | — | Onboarding content rendered above the background. |

## Made for mobile

The recipe keeps its color near the top and fades patterns out before the status-bar and home-indicator edges. A theme-background scrim protects the lower calm zone; the AA contrast test checks the foreground text color for all six Base accents in both light and dark mode. Reduce Motion and `animated={false}` leave the glows still.

## Customization

Edit the exported `auroraVeilRecipe` to move each glow in normalized screen coordinates, change its height-based radius, or adjust the `+38°` and `−46°` accent hue shifts. The recipe is serializable; the theme supplies all colors at runtime.

## Compatibility

Expo SDK 58 · React Native 0.88 · Skia 2.14 · Reanimated 4.7. Part of Native Animation Base and licensed under MIT.
