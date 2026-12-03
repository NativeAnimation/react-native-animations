# Pastel Haze Background

Pastel Haze is a static React Native and Expo empty-state background with soft, theme-recolored edge glows and a clear center for light and dark mode.

## Install

```bash
npx nativeanimation add background-pastel-haze
```

## Usage

```tsx
import { BaseThemeProvider } from './base-theme';
import { PastelHazeBackground } from './background-pastel-haze';

<BaseThemeProvider accent="grove" scheme="light">
  <PastelHazeBackground style={{ flex: 1 }}>
    <NothingHereScreen />
  </PastelHazeBackground>
</BaseThemeProvider>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `animated` | `boolean` | `false` | Keeps the background still for long-lived empty states. |
| `intensity` | `number` | `1` | Scales the edge glow and grain from `0` to `1.5`. |
| `style` | `StyleProp<ViewStyle>` | — | Full-screen root style. |
| `testID` | `string` | — | Root test identifier. |
| `children` | `ReactNode` | — | Empty-state content rendered above the background. |

## Made for mobile

Four broad pastel glows sit around the edges of the screen and leave the central area open for an icon, a short headline, and a couple of lines. Fine grain keeps the surface from feeling flat without competing with long-lived empty-state content.

## Customization

Edit `pastelHazeRecipe` to tune glow position, hue separation, and grain. The palette follows the active Base theme accent and scheme.

## Compatibility

Expo SDK 58 · React Native 0.88 · Skia 2.14 · Reanimated 4.7. Part of Native Animation Base and licensed under MIT.
