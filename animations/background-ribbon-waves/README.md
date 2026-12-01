# Ribbon Waves Background

Ribbon Waves is an animated wave background for React Native and Expo onboarding screens that recolors with your theme accent in light and dark mode.

## Install

```bash
npx nativeanimation add background-ribbon-waves
```

## Usage

```tsx
import { BaseThemeProvider } from './base-theme';
import { RibbonWavesBackground } from './background-ribbon-waves';

<BaseThemeProvider accent="bloom" scheme="dark">
  <RibbonWavesBackground style={{ flex: 1 }}>
    <OnboardingScreen />
  </RibbonWavesBackground>
</BaseThemeProvider>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `animated` | `boolean` | `true` | Enables slow horizontal wave drift; Reduce Motion disables it automatically. |
| `intensity` | `number` | `1` | Scales ribbon opacity and movement from `0` to `1.5`. |
| `style` | `StyleProp<ViewStyle>` | — | Full-screen root style. |
| `testID` | `string` | — | Root test identifier. |
| `children` | `ReactNode` | — | Onboarding content rendered above the background. |

## Made for mobile

Four broad feathered ribbons cross the upper screen with a slow horizontal drift. Their contribution fades into the lower calm zone and away from system edges, keeping headline and action areas readable.

## Customization

Edit `ribbonWavesRecipe` to change ribbon count, spacing, amplitude, frequency, hue, and light or dark opacity. All color values resolve from the active Base theme.
