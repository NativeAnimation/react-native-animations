# Flightpath Background

Flightpath is a React Native and Expo splash background for travel, booking, shipping, and logistics apps; it recolors with the theme accent in light and dark mode.

## Install

```bash
npx nativeanimation add background-flightpath
```

## Usage

```tsx
import { BaseThemeProvider } from './base-theme';
import { FlightpathBackground } from './background-flightpath';

<BaseThemeProvider accent="tide" scheme="dark">
  <FlightpathBackground style={{ flex: 1 }}>
    <SplashScreen />
  </FlightpathBackground>
</BaseThemeProvider>
```

## Props

| Prop | Type | Default | Description |
|---|---|---|---|
| `animated` | `boolean` | `true` | Enables the very slow ambient movement; Reduce Motion disables it automatically. |
| `intensity` | `number` | `1` | Scales accent strength and drift from `0` to `1.5`. |
| `style` | `StyleProp<ViewStyle>` | — | Root view style, usually full screen. |
| `testID` | `string` | — | Root test identifier. |
| `children` | `ReactNode` | — | Splash content drawn above the background. |

## Made for mobile

Four broad route arcs rise diagonally from beyond the lower-left edge. Small accent lights mark destinations along the right edge, while a subdued dot map and soft lower glow add geographic context. The centered calm zone leaves room for a logo and one short line.

## Customization

Edit `flightpathRecipe` to change route radii, dot spacing, destination lights, or the centered calm zone. Keep the logo and short copy in the calm zone.

## Compatibility

Expo SDK 58 · React Native 0.88 · Skia 2.14 · Reanimated 4.7. Part of Native Animation Base and licensed under MIT.
