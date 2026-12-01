# Topo Lines Background

Topo Lines is a slowly drifting contour-line background for React Native and Expo onboarding screens that recolors with your theme accent and supports light and dark mode.

## When to use

Use it for outdoor, travel, mapping or running apps when a welcome screen needs a calm topographic texture. The isolines and a soft accent glow stay above the lower copy area.

## Install

```bash
npx nativeanimation add background-topo-lines
```

## Usage

```tsx
import { BaseThemeProvider } from './base-theme';
import { TopoLinesBackground } from './background-topo-lines';

<BaseThemeProvider accent="grove" scheme="light">
  <TopoLinesBackground style={{ flex: 1 }}>
    <OnboardingScreen />
  </TopoLinesBackground>
</BaseThemeProvider>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `animated` | `boolean` | `true` | Enables the barely perceptible field drift; Reduce Motion disables it automatically. |
| `intensity` | `number` | `1` | Scales ambient layer strength and motion from `0` to `1.5`. |
| `style` | `StyleProp<ViewStyle>` | — | Full-screen root style. |
| `testID` | `string` | — | Root test identifier. |
| `children` | `ReactNode` | — | Onboarding content rendered above the background. |

## Made for mobile

Contours stay within the upper band and fade at the status-bar and home-indicator edges. The lower half is the calm zone; the contrast test checks all six Base accents in both color schemes.

## Use it in a Base block

Pass `<TopoLinesBackground />` to `BaseOnboardingBlock` through its `background` prop and set `sheetTop={0.5}` to keep the copy on the opaque sheet.

## Customization

Edit `topoLinesRecipe` to tune the contour band, terrain scale, line count, line width and slow drift. The theme supplies the accent colors at runtime.

## Compatibility

Expo SDK 58 · React Native 0.88 · Skia 2.14 · Reanimated 4.7. Part of Native Animation Base and licensed under MIT.
