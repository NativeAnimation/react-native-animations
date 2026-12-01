# Sunburst Background

Sunburst is a slowly rotating full-circle conic light background for React Native and Expo splash screens that recolors with your theme accent and supports light and dark mode.

## When to use

Use it behind a centered logo or app mark for a bold brand reveal. Two related accent hues sweep around the mark while a centered calm zone protects a short tagline.

## Install

```bash
npx nativeanimation add background-sunburst
```

## Usage

```tsx
import { BaseThemeProvider } from './base-theme';
import { SunburstBackground } from './background-sunburst';

<BaseThemeProvider accent="tide" scheme="dark">
  <SunburstBackground style={{ flex: 1 }}>
    <SplashMark />
  </SunburstBackground>
</BaseThemeProvider>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `animated` | `boolean` | `true` | Enables slow rotation; Reduce Motion disables it automatically. |
| `intensity` | `number` | `1` | Scales light strength and motion from `0` to `1.5`. |
| `style` | `StyleProp<ViewStyle>` | — | Full-screen root style. |
| `testID` | `string` | — | Root test identifier. |
| `children` | `ReactNode` | — | Splash content rendered above the background. |

## Made for mobile

The 360-degree sweep has no angular seam, fades toward safe-area edges and softens behind the centered mark. Reduce Motion stops its rotation automatically; the contrast test covers all Base accents in light and dark mode.

## Customization

Edit `sunburstRecipe` to move the focal point, adjust radial reach or change the secondary hue and slow rotation.

## Compatibility

Expo SDK 58 · React Native 0.88 · Skia 2.14 · Reanimated 4.7. Part of Native Animation Base and licensed under MIT.
