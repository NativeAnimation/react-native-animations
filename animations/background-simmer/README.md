# Simmer Background

Simmer is a theme-recolored React Native and Expo empty-state background for food and hospitality apps, with soft rising vapor bands and a quiet center in light and dark mode.

## Install

```bash
npx nativeanimation add background-simmer
```

## Usage

```tsx
import { BaseThemeProvider } from './base-theme';
import { SimmerBackground } from './background-simmer';

<BaseThemeProvider accent="grove" scheme="light">
  <SimmerBackground style={{ flex: 1 }}>
    <EmptyRecipeScreen />
  </SimmerBackground>
</BaseThemeProvider>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `animated` | `boolean` | `true` | Enables very slow vapor drift; Reduce Motion disables it automatically. |
| `intensity` | `number` | `1` | Scales ambient light and drift from `0` to `2`. |
| `style` | `StyleProp<ViewStyle>` | — | Full-screen root style. |
| `testID` | `string` | — | Root test identifier. |
| `children` | `ReactNode` | — | Empty-state content drawn above the background. |

## Made for mobile

The vapor gathers from the lower edge and softens around the center so an icon, short message and action stay readable. Fine grain adds a tactile surface without fixed brand colors; the theme accent and light/dark scheme set the palette.

## Customization

Edit `simmerRecipe` to tune the vapor spacing, hue shift and lower glow strength. The calm zone is centered at 40% of screen height for an icon and two short lines.

## Compatibility

Expo SDK 58 · React Native 0.88 · Skia 2.14 · Reanimated 4.7. Part of Native Animation Base and licensed under MIT.
