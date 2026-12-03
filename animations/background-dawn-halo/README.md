# Dawn Halo Background

Dawn Halo is a React Native and Expo splash background with a slow, theme-accent sunrise glow around a centered mark in light and dark mode.

## When to use

Use Dawn Halo for meditation, sleep, wellness, or morning-routine apps that need a calm logo reveal. The two broad lights frame a narrow center calm zone for a logo and a short line of copy.

## Install

```bash
npx nativeanimation add background-dawn-halo
```

## Usage

```tsx
import { BaseThemeProvider } from './base-theme';
import { DawnHaloBackground } from './background-dawn-halo';

<BaseThemeProvider accent="grove" scheme="light">
  <DawnHaloBackground style={{ flex: 1 }}>
    <SplashScreen />
  </DawnHaloBackground>
</BaseThemeProvider>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `animated` | `boolean` | `true` | Enables very slow glow breathing; Reduce Motion disables it automatically. |
| `intensity` | `number` | `1` | Scales glow strength from `0` to `1.5`. |
| `style` | `StyleProp<ViewStyle>` | — | Full-screen root style. |
| `testID` | `string` | — | Root test identifier. |
| `children` | `ReactNode` | — | Splash content rendered above the background. |

## Made for mobile

The center from y = 0.40 to 0.60 stays calm for a logo and short copy, with accent light rising from below and a smaller light above it. The theme supplies colors in both schemes, and the contrast test checks foreground text across all Base accents.

## Customization

Edit `dawnHaloRecipe` to reposition the lights, tune their height-based radii, or change the lower glow's `−35°` hue shift. The exported recipe contains no fixed colors.

## Compatibility

Expo SDK 58 · React Native 0.88 · Skia 2.14 · Reanimated 4.7. Part of Native Animation Base and licensed under MIT.
