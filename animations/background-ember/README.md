# Ember Background

Ember is a warm, rising-light React Native and Expo splash background that recolors with the Base theme accent in light and dark mode.

## Install

```bash
npx nativeanimation add background-ember
```

## Usage

```tsx
import { BaseThemeProvider } from './base-theme';
import { EmberBackground } from './background-ember';

<BaseThemeProvider accent="bloom" scheme="dark">
  <EmberBackground style={{ flex: 1 }}>
    <SplashScreen />
  </EmberBackground>
</BaseThemeProvider>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `animated` | `boolean` | `true` | Enables slow breathing and drift; Reduce Motion disables movement automatically. |
| `intensity` | `number` | `1` | Scales the background effect from `0` to `1.5`. |
| `style` | `StyleProp<ViewStyle>` | — | Root container style, usually full screen. |
| `testID` | `string` | — | Root test identifier. |
| `children` | `ReactNode` | — | Splash content drawn above the background. |

## Made for mobile

A broad ember glow rises from the bottom while soft rays lift from the lower edge. A compact, brighter light sits behind a centered logo, and the narrow calm zone protects the mark and a short line of copy.

## Customization

Edit `emberRecipe` to tune the warm hue shift, glow positions, breathing, or per-scheme peak opacity. Every color follows the Base theme accent and light or dark scheme.

## Compatibility

Expo SDK 58 · React Native 0.88 · Skia 2.14 · Reanimated 4.7. Part of Native Animation Base and licensed under MIT.
