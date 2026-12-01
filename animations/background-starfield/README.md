# Starfield Background

Starfield is a React Native and Expo splash background with deterministic, slowly twinkling stars, a centered focal glow, theme-accent recoloring, and light and dark modes.

## Install

```bash
npx nativeanimation add background-starfield
```

## Usage

```tsx
import { BaseThemeProvider } from './base-theme';
import { StarfieldBackground } from './background-starfield';

<BaseThemeProvider accent="tide" scheme="dark">
  <StarfieldBackground style={{ flex: 1 }}>
    <SplashScreen />
  </StarfieldBackground>
</BaseThemeProvider>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `animated` | `boolean` | `true` | Enables slow star twinkle; Reduce Motion disables it automatically. |
| `intensity` | `number` | `1` | Scales ambient light from `0` to `1.5`. |
| `style` | `StyleProp<ViewStyle>` | — | Full-screen root style. |
| `testID` | `string` | — | Root test identifier. |
| `children` | `ReactNode` | — | Centered splash mark and loading content. |

## Made for mobile

Hash-positioned stars need no texture assets and remain consistent across renders. The central calm zone protects a centered mark; light mode uses a pale dawn treatment, while dark mode mixes the accent toward white. Twinkle stops with Reduce Motion or `animated={false}`.

## Customization

Edit `starfieldRecipe` to tune star density, radii, vertical range, twinkle, and focal glow. The stars are generated from deterministic cell hashes; colors come from the active Base theme.

## Compatibility

Expo SDK 58 · React Native 0.88 · Skia 2.14 · Reanimated 4.7. Part of Native Animation Base and licensed under MIT.
