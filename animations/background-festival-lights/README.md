# Festival Lights Background

Festival Lights is an animated React Native and Expo empty-state background with saturated, theme-recolored accent glows in light and dark mode.

## Install

```bash
npx nativeanimation add background-festival-lights
```

## Usage

```tsx
import { BaseThemeProvider } from './base-theme';
import { FestivalLightsBackground } from './background-festival-lights';

<BaseThemeProvider accent="bloom" scheme="dark">
  <FestivalLightsBackground style={{ flex: 1 }}>
    <NoEventsYet />
  </FestivalLightsBackground>
</BaseThemeProvider>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `animated` | `boolean` | `true` | Enables slow light drift and glint; Reduce Motion disables it automatically. |
| `intensity` | `number` | `1` | Scales glow strength from `0` to `2`. |
| `style` | `StyleProp<ViewStyle>` | — | Full-screen root style. |
| `testID` | `string` | — | Root test identifier. |
| `children` | `ReactNode` | — | Empty-state content drawn above the background. |

## Made for mobile

Six accent lights sit along the upper third and outer edges, leaving a calm center for an icon, a short message, and an action. Sparse stars are neutral glints; all saturated color comes from theme-aware glows.

## Customization

Edit `festivalLightsRecipe` to change the light positions, hue shifts, drift, or per-scheme peak opacity. The center calm zone keeps the main empty-state content clear, and all colors follow the Base theme.

## Compatibility

Expo SDK 58 · React Native 0.88 · Skia 2.14 · Reanimated 4.7. Part of Native Animation Base and licensed under MIT.
