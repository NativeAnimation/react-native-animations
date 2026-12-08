# Tempo Background

Tempo is a static React Native and Expo empty-state background with localized speed stripes that recolor with your theme accent in light and dark mode.

## Install

```bash
npx nativeanimation add background-tempo
```

## Usage

```tsx
import { BaseThemeProvider } from './base-theme';
import { TempoBackground } from './background-tempo';

<BaseThemeProvider accent="tide" scheme="light">
  <TempoBackground style={{ flex: 1 }}>
    <WorkoutEmptyState />
  </TempoBackground>
</BaseThemeProvider>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `animated` | `boolean` | `false` | Kept static for screens users may leave open. |
| `intensity` | `number` | `1` | Scales ambient light strength from `0` to `1.5`. |
| `style` | `StyleProp<ViewStyle>` | — | Full-screen root style. |
| `testID` | `string` | — | Root test identifier. |
| `children` | `ReactNode` | — | Empty-state content rendered above the background. |

## Made for mobile

Fine diagonal marks stay in two opposite corners, framing a centered icon and short message while the center remains calm. The theme supplies the accent and its shifted counterpart, and the contrast test checks foreground text across all Base accents and both schemes.

## Customization

Edit `tempoRecipe` to tune stripe spacing, corner placement, glow size, or the `−40°` accent shift. The recipe uses theme colors at runtime and stays static for reduced visual activity.

## Compatibility

Expo SDK 58 · React Native 0.88 · Skia 2.14 · Reanimated 4.7. Part of Native Animation Base and licensed under MIT.
