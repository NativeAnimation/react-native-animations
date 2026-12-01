# Terrain Calm Background

Terrain Calm is a static topographic texture for React Native and Expo empty-state screens that recolors with your theme accent and supports light and dark mode.

## When to use

Use it in notes, journal or map apps when a no-results screen should feel considered without drawing attention away from its message. The contour lines soften around the center.

## Install

```bash
npx nativeanimation add background-terrain-calm
```

## Usage

```tsx
import { BaseThemeProvider } from './base-theme';
import { TerrainCalmBackground } from './background-terrain-calm';

<BaseThemeProvider accent="grove" scheme="light">
  <TerrainCalmBackground style={{ flex: 1 }}>
    <EmptyState />
  </TerrainCalmBackground>
</BaseThemeProvider>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `animated` | `boolean` | `false` | The terrain texture stays still. |
| `intensity` | `number` | `1` | Scales the contour strength from `0` to `1.5`. |
| `style` | `StyleProp<ViewStyle>` | — | Full-screen root style. |
| `testID` | `string` | — | Root test identifier. |
| `children` | `ReactNode` | — | Empty-state content rendered above the background. |

## Made for mobile

The contour field avoids the safe-area edges and fades under the centered calm zone. It remains static for screens users may keep open, and contrast is checked in both schemes across all six Base accents.

## Customization

Edit `terrainCalmRecipe` to adjust the field scale, contour spacing and subtle opacity. The theme provides the accent color at runtime.

## Compatibility

Expo SDK 58 · React Native 0.88 · Skia 2.14 · Reanimated 4.7. Part of Native Animation Base and licensed under MIT.
